-- Fills `{{name}}` placeholders from the figure model (ADR-0006, model/figures.mjs).
-- An unknown placeholder stops the build.
local dir = pandoc.path.directory(PANDOC_SCRIPT_FILE)
local script = pandoc.path.join({ dir, '..', 'model', 'print.mjs' })
local figures = pandoc.json.decode(pandoc.pipe('node', { script }, ''), false)

local function fill(text)
  return (text:gsub('{{%s*([%w_]+)%s*}}', function(name)
    local value = figures[name]
    if value == nil then
      error('Unknown figure placeholder {{' .. name .. '}}: add it to model/figures.mjs', 0)
    end
    return value
  end))
end

-- Str covers prose; Code and RawInline keep a placeholder from slipping through unfilled.
return {
  { Str = function(el) el.text = fill(el.text) return el end,
    Code = function(el) el.text = fill(el.text) return el end,
    RawInline = function(el) el.text = fill(el.text) return el end },
}
