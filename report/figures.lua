-- Fills `{{name}}` placeholders from the figure model (ADR-0006, model/figures.mjs).
-- An unknown placeholder stops the build.
local dir = pandoc.path.directory(PANDOC_SCRIPT_FILE)
local script = pandoc.path.join({ dir, '..', 'model', 'print.mjs' })
local figures = pandoc.json.decode(pandoc.pipe('node', { script }, ''), false)

local function fill(text)
  local filled = text:gsub('{{([%w_]+)}}', function(name)
    local value = figures[name]
    if value == nil then
      error('Unknown figure placeholder {{' .. name .. '}}: add it to model/figures.mjs', 0)
    end
    return value
  end)
  -- The report has no Vue, so any other `{{` is a typo, such as `{{ name }}`, which pandoc splits into words.
  if filled:find('{{', 1, true) or filled:find('}}', 1, true) then
    error('Malformed figure placeholder in "' .. text .. '": write {{name}}, no spaces', 0)
  end
  return filled
end

-- Str covers prose; Code and RawInline keep a placeholder from slipping through unfilled.
-- shortcut: link targets are not filled (pandoc percent-encodes the braces); add a Link handler if a figure ever goes in a URL.
return {
  { Str = function(el) el.text = fill(el.text) return el end,
    Code = function(el) el.text = fill(el.text) return el end,
    RawInline = function(el) el.text = fill(el.text) return el end },
}
