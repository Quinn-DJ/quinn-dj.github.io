-- Pandoc Lua filter: render GitHub callouts ([!NOTE], [!TIP], [!IMPORTANT], [!WARNING], [!CAUTION])
-- as styled, breakable tcolorbox environments matching the site's Oxford Indigo + Zensical modern palette.
-- Usage: pandoc input.md -o output.pdf -f markdown+alerts --lua-filter=tools/pandoc/alerts.lua --pdf-engine=xelatex -V documentclass=ctexart

local alert_styles = {
  note      = { label = "NOTE" },
  tip       = { label = "TIP" },
  important = { label = "IMPORTANT" },
  warning   = { label = "WARNING" },
  caution   = { label = "CAUTION" },
}

function Meta(meta)
  local header = [[
\usepackage[most]{tcolorbox}
\usepackage{xcolor}
% 网站主色：牛津靛蓝 (docs/stylesheets/extra.css)
\definecolor{site-oxford}{HTML}{284B8C}
\AtBeginDocument{\hypersetup{colorlinks=true,linkcolor=site-oxford,urlcolor=site-oxford,citecolor=site-oxford}}
% 提示框配色：对齐网站 Zensical modern 主题 + 牛津靛蓝
\definecolor{alert-note-fg}{HTML}{448AFF}
\definecolor{alert-note-bg}{HTML}{EDF3FF}
\definecolor{alert-tip-fg}{HTML}{00BFA5}
\definecolor{alert-tip-bg}{HTML}{E6F9F6}
\definecolor{alert-important-fg}{HTML}{284B8C}
\definecolor{alert-important-bg}{HTML}{EEF2F9}
\definecolor{alert-warning-fg}{HTML}{FF9100}
\definecolor{alert-warning-bg}{HTML}{FFF4E6}
\definecolor{alert-caution-fg}{HTML}{FF1744}
\definecolor{alert-caution-bg}{HTML}{FFE8EC}
\newtcolorbox{alertbox}[2]{%
  enhanced,
  breakable,
  boxrule=0pt,
  leftrule=3pt,
  arc=3pt,
  outer arc=3pt,
  colback=alert-#1-bg,
  colframe=alert-#1-fg,
  coltitle=alert-#1-fg,
  left=10pt,
  right=10pt,
  top=6pt,
  bottom=6pt,
  before skip=8pt,
  after skip=8pt,
  title={#2},
  attach title to upper={\par\medskip},
  fonttitle=\bfseries\small
}
]]
  local includes = meta["header-includes"]
  local raw = pandoc.RawBlock("latex", header)
  if includes == nil then
    meta["header-includes"] = pandoc.MetaBlocks({ raw })
  elseif includes.t == "MetaList" then
    table.insert(includes, pandoc.MetaBlocks({ raw }))
  else
    meta["header-includes"] = pandoc.MetaList({ includes, pandoc.MetaBlocks({ raw }) })
  end
  return meta
end

function Div(el)
  if not FORMAT:match("latex") then
    return nil
  end
  for kind, style in pairs(alert_styles) do
    if el.classes:includes(kind) then
      local content = {}
      local title = style.label
      local start_idx = 1
      -- Skip Pandoc's auto-generated title Div if present
      if #el.content >= 1 and el.content[1].t == "Div" and el.content[1].classes:includes("title") then
        start_idx = 2
      end
      -- If the first real block is a single bold paragraph (e.g. **Theorem 8.1**), use it as the box title
      if #el.content >= start_idx and el.content[start_idx].t == "Para"
         and #el.content[start_idx].content == 1
         and el.content[start_idx].content[1].t == "Strong" then
        title = pandoc.write(pandoc.Pandoc({ pandoc.Plain(el.content[start_idx].content[1].content) }), "latex"):gsub("%s+$", "")
        start_idx = start_idx + 1
      end
      for i = start_idx, #el.content do
        table.insert(content, el.content[i])
      end
      local result = { pandoc.RawBlock("latex", string.format("\\begin{alertbox}{%s}{%s}", kind, title)) }
      for _, blk in ipairs(content) do
        table.insert(result, blk)
      end
      table.insert(result, pandoc.RawBlock("latex", "\\end{alertbox}"))
      return result
    end
  end
  return nil
end
