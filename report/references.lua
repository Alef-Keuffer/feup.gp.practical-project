-- Links every repository file path, ADR number and issue or PR number to GitHub.
-- A file path or ADR number with no matching file stops the build.
local repo = 'https://github.com/Alef-Keuffer/feup.gp.practical-project/'
local root = pandoc.path.join({ pandoc.path.directory(PANDOC_SCRIPT_FILE), '..' })

-- Tracked files, not the disk: `main` holds only these, and macOS ignores case in names.
local files, adrs = {}, {}
for path in pandoc.pipe('git', { '-C', root, 'ls-files' }, ''):gmatch('[^\n]+') do
  files[path] = true
  local number = path:match('^docs/adr/(%d+)%-[^/]+%.md$')
  if number then adrs['ADR-' .. number] = path end
end

local function link(content, path)
  return pandoc.Link(content, repo .. path)
end

local function linkPath(el)
  local path = el.text
  if files[path] then return link(el, 'blob/main/' .. path), false end
  -- Any other code, such as `citation-check` or a formula, is not a path.
  if path:find('^[%w._/-]+%.%a%w*$') and (path:find('/', 1, true) or path:find('%.md$')) then
    error('Cited file `' .. path .. '` is not in the repository: write its full path from the root, and `git add` a new file', 0)
  end
end

local function linkNumbers(el)
  local out, rest = pandoc.Inlines({}), el.text
  while true do
    local from, to = rest:find('ADR%-%d+')
    local issueFrom, issueTo = rest:find('#%d+')
    if issueFrom and (not from or issueFrom < from) then from, to = issueFrom, issueTo end
    if not from then break end
    local ref, target = rest:sub(from, to), nil
    if ref:sub(1, 1) == '#' then
      target = 'issues/' .. ref:sub(2)  -- GitHub redirects to the pull request when the number is one.
    elseif adrs[ref] then
      target = 'blob/main/' .. adrs[ref]
    else
      error('Cited ' .. ref .. ' has no file in docs/adr/', 0)
    end
    if from > 1 then out:insert(pandoc.Str(rest:sub(1, from - 1))) end
    out:insert(link(ref, target))
    rest = rest:sub(to + 1)
  end
  if #out == 0 then return nil end
  if rest ~= '' then out:insert(pandoc.Str(rest)) end
  return out, false  -- `false`: do not walk into the new links.
end

return {
  { traverse = 'topdown',
    Link = function(el) return el, false end,  -- A link cannot hold another link.
    Code = linkPath,
    Str = linkNumbers },
}
