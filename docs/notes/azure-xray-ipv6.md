---
title: Azure IPv6 提速操作记录
comments: true
date: 2026-12-03
description: 记录 Azure 环境下 BBR、双栈 IPv6、vasma、Xray 与订阅服务的测速、配置和故障修复过程。
tags:
  - 研究记录
  - 网络
  - 运维
  - Azure
---

# Azure IPv6 提速操作记录

## 零、环境信息

Azure VM 信息：

```text
名称：VM_NAME
资源组：RESOURCE_GROUP
区域：East Asia，可用性区域 2
规格：Standard B2ats v2（2 vCPU，1 GiB）
IPv4：IPV4_ADDRESS
IPv6：IPV6_ADDRESS
VNet/Subnet：VNET_NAME/default
```

原有代理配置：

```text
VLESS + TCP + TLS Vision
Hysteria2
```

目标：

1. 排查代理速度低于 10Mbps 原因；
3. 通过 IPv6 绕过校园网 IPv4 的 50 Mbps 限制。

## 一、初始测速与问题定位

在 Azure 本机进行回环测试：

```bash
iperf3 -c 127.0.0.1 -p 5201 -t 10 -P 1
```

结果为

```text
21.0 Gbps，0 次重传
```

使用 Speedtest 对 Azure 进行公网测速：

```text
Ping：31.8 ms
下载：317 Mbps
上传：166 Mbps
```

说明 Azure VM 的 CPU、磁盘和外部出口正常。

关闭代理，使用 iperf3 进行电脑和 Azure 间的速度测试（IPv4）：

| 测试 | 接收速度 | 重传 |
|---|---:|---:|
| 单线程 | 0.38 Mbps | 52 |
| 8 线程 | 4.19 Mbps | 223 |

换成 443 端口后无明显改善：

| 测试 | 接收速度 | 重传 |
|---|---:|---:|
| 单线程 | 1.26 Mbps | 83 |
| 8 线程 | 5.24 Mbps | 204 |

手机热点测试也明显偏慢，因此可以排除校园网的各种可能的限制。

> [!NOTE]
>
> 手机热点测试并不严谨，宿舍的室内环境并非理想环境。

Traceroute 显示 CERNET 流量经过移动国际出口，约 269 ms 后才进入 Microsoft 位于新加坡的网络节点，再前往 Azure 香港。链路延迟高且伴随明显丢包。

> [!NOTE]
>
> CERNET is for *The China Education and Research Network*, aka 中国教育和科研计算机网

## 二、启用 BBR

### 为什么启用 BBR

初始测试表明，Azure 本机回环和公网出口都正常，但客户端到 Azure 的 TCP 下载速度很低，同时存在高延迟和大量重传。考虑到服务器带宽充足，有理由怀疑 CUBIC 在跨境丢包链路上会频繁缩小拥塞窗口，导致传输速度反复下降甚至长时间停顿。

BBR 不再单纯把丢包视为拥塞，而是持续估算路径的可用带宽和最小往返延迟，因此能在高延迟、有丢包的链路上维持更稳定的发送速度。配合 `fq` 队列进行数据包调度，可以进一步改善吞吐表现。

服务器最初状态：

```text
tcp_congestion_control = cubic
default_qdisc = fq_codel
```

加载 BBR 模块：

```bash
sudo modprobe tcp_bbr
sysctl net.ipv4.tcp_available_congestion_control
```

确认列表中包含 `bbr` 后启用：

```bash
sudo sysctl -w net.core.default_qdisc=fq
sudo sysctl -w net.ipv4.tcp_congestion_control=bbr
```

验证：

```bash
sysctl net.ipv4.tcp_congestion_control net.core.default_qdisc
```

结果：

```text
net.ipv4.tcp_congestion_control = bbr
net.core.default_qdisc = fq
```

### 持久化配置

```bash
printf 'tcp_bbr\n' | \
  sudo tee /etc/modules-load.d/tcp_bbr.conf

printf 'net.core.default_qdisc=fq\nnet.ipv4.tcp_congestion_control=bbr\n' | \
  sudo tee /etc/sysctl.d/99-bbr.conf

sudo sysctl --system
```

### BBR 效果

校园网 IPv4 + BBR：

| 测试 | CUBIC | BBR |
|---|---:|---:|
| 单线程下载 | 0.38 Mbps | 34.4 Mbps |
| 8 线程下载 | 4.19 Mbps | 49.0 Mbps |

由于校园网 IPv4 限制为 50 Mbps，因此 BBR 在高延迟、有丢包的环境下明显改善了吞吐，但重传次数有所增加，这是主动探测可用带宽的结果。

## 三、配置 Azure IPv6 双栈

### 1. 配置 VNet 和 Subnet

在 Azure 门户：

```text
VNET_NAME
→ 地址空间
→ 添加 IPv6 地址空间

VNET_NAME
→ 子网
→ default
→ 添加 IPv6 /64
```

我的 VM 实际位于 `default`，因此可以直接编辑 `default`。

配置完成后，VM 获得：

```text
私有 IPv6：PRIVATE_IPV6_ADDRESS
默认路由：via IPV6_GATEWAY
```

验证：

```bash
ip -6 addr show dev eth0
ip -6 route show default
curl -6 --max-time 10 https://ifconfig.me
```

### 2. 创建公网 IPv6

创建 Standard、Static IPv6 公网 IP：

```text
资源组：RESOURCE_GROUP
区域：East Asia
可用性区域：Zone 2			# 与 VM 所在可用性区域保持一致
IP 版本：IPv6
SKU：Standard
分配方式：Static
DNS 名称标签：DOMAIN_LABEL
```

获得最终地址和域名：

```text
IPV6_ADDRESS
IPV6_DOMAIN_NAME
```

### 3. 给网卡增加 IPv6 配置

在 VM 主网卡的 IP 配置中新增：

```text
名称：ipconfig-v6
IP 版本：IPv6
专用 IP：动态
公网 IP：IPv6 公网 IP
Primary：否
```

保留原有 IPv4 配置。

> [!NOTE]
>
> 注意：Azure 不允许同一个 DNS 名称标签在不同公网 IP 之间重复使用，因此需要为 IPv6 公网 IP 设置独立标签。

### 4. IPv6 原始速度

启用 BBR 后：

| 测试 | IPv4 | IPv6 |
|---|---:|---:|
| 单线程下载 | 34.4 Mbps | 138 Mbps |
| 8 线程下载 | 49.0 Mbps | 507 Mbps |

由于校园网 IPv6 上限约为 1000 Mbps，IPv6 已经明显突破 IPv4 的 50 Mbps 限制。

## 四、使用 IPv6 域名重新安装 vasma

因为需要让证书、SNI 和订阅地址都使用 IPv6 域名，选择重新安装。

进入菜单：

```bash
vasma
```

选择：

```text
2. 任意组合安装
1. Xray-core
0,6
```

其中：

```text
0：VLESS + TLS_Vision + TCP
6：Hysteria2
```

安装选项：

```text
读取到上次安装的配置，是否使用：n
读取到上次安装时的域名，是否使用：n
新域名：IPV6_DOMAIN_NAME
是否使用 DNS API：n
CA：Let's Encrypt
伪装站点是否重新安装：n
用户、端口、Salt 等需要保留的提示：y
```

证书通过 HTTP-01 验证，需要放行入站 TCP 80。

## 五、修复 TLS 证书误判

首次申请证书时，脚本错误检测到旧证书：

```text
The domain IPV6_DOMAIN_NAME is not a cert name
Cannot find path /root/.acme.sh/IPV6_DOMAIN_NAME_ecc
```

原因是脚本按域名后缀搜索 ACME 证书时，将旧证书目录：

```text
/root/.acme.sh/OLD_DOMAIN_NAME_ecc
```

误认为新域名已经拥有证书。

处理方法：将旧 ACME 目录移出，不删除：

```bash
mkdir -p /root/acme-backup
mv /root/.acme.sh/OLD_DOMAIN_NAME_ecc \
  /root/acme-backup/
```

重新执行安装后，成功为以下域名签发证书：

```text
IPV6_DOMAIN_NAME
```

验证证书：

```bash
openssl s_client \
  -connect '[IPV6_ADDRESS]:443' \
  -servername IPV6_DOMAIN_NAME \
  -brief < /dev/null
```

结果：

```text
TLS 1.3
Peer certificate: CN=IPV6_DOMAIN_NAME
Verification: OK
```

## 六、修复 Xray 与 sing-box 端口冲突

Xray 配置检查通过：

```bash
/etc/v2ray-agent/xray/xray -test \
  -confdir /etc/v2ray-agent/xray/conf
```

结果：

```text
Configuration OK
```

但 Xray 启动失败：

```text
failed to listen on [::]:15604
bind: address already in use
```

检查发现旧 `sing-box` 服务仍占用 UDP 15604：

```text
sing-box：udp server started at [::]:15604
```

新 Xray 配置也包含 Hysteria2 UDP 15604，因此产生冲突。

停止并禁用旧服务：

```bash
sudo systemctl stop sing-box
sudo systemctl disable sing-box

sudo systemctl reset-failed xray
sudo systemctl start xray
sudo systemctl status xray --no-pager
```

最终监听状态：

```text
TCP 443   → xray
UDP 15604 → xray
```

## 七、修复订阅更新

重新安装后，订阅服务端口**可能**发生变化。

增加入站规则：

```text
方向：入站
协议：TCP
目标端口：新的订阅端口
来源：Any
动作：允许
```

然后在 Shadowrocket 中使用 `vasma` 新生成的订阅 URL 更新。

查看订阅地址：

```text
vasma
→ 7. 用户管理
→ 2. 查看订阅
```

可以在 Mac 上验证：

```bash
curl -6 -v --connect-timeout 10 '订阅链接'
```

返回 Base64 文本说明订阅服务正常。

## 八、常用验证命令

```bash
# BBR 状态
sysctl net.ipv4.tcp_congestion_control net.core.default_qdisc

# Xray 状态
systemctl is-active xray

# Xray 监听端口
ss -lntup | grep -E ':(443|15604)'

# HTTPS 证书
openssl s_client \
  -connect '[IPV6_ADDRESS]:443' \
  -servername IPV6_DOMAIN_NAME \
  -brief < /dev/null

# IPv6 DNS
dig AAAA IPV6_DOMAIN_NAME +short

# 当前 VLESS IPv6 连接
ss -tnp state established '( sport = :443 )'

# 抓取 Hysteria2 UDP 流量
tcpdump -ni any 'udp port 15604'
```

## 九、保留 IPv4 回退节点

新的订阅和证书使用 IPv6 域名。在只有 IPv4 的网络中，可以手动保留一个 VLESS 回退节点：

```text
服务器：IPV4_ADDRESS
端口：443
SNI：IPV6_DOMAIN_NAME
其他参数：保持与 IPv6 节点一致
```

已验证 IPv4 和 IPv6 入口均能完成 TLS 握手。IPv4 回退线路仍受约 50 Mbps 限制，但可避免在没有 IPv6 的网络中完全无法连接。

---

## 相关研究记录

- [字节级 BPE](tokenizer_byte_level_bpe.md)同样记录了一个由工具版本兼容性引发的排查过程。
