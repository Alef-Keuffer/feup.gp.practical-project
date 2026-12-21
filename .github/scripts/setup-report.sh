#!/usr/bin/env bash
# Install the justification toolchain on the Ubuntu runner: pandoc, LuaLaTeX and TeX Gyre Pagella.
# Run it from the repository root before build-site.sh. Node comes from setup-node.
set -euo pipefail

# report/figures.lua needs pandoc 3.1 or newer (pandoc.json, pandoc.path). Ubuntu's pandoc may be older.
pandoc_version=3.15
deb=$(mktemp --suffix .deb)
# apt reads a local .deb as its sandbox user, so the file must be world-readable.
curl -fsSL -o "$deb" "https://github.com/jgm/pandoc/releases/download/${pandoc_version}/pandoc-${pandoc_version}-1-amd64.deb"
chmod 644 "$deb"
sudo apt-get update -qq
# texlive-luatex alone lacks the LaTeX format and fontspec, which pandoc's template loads.
# fontspec needs the OpenType Pagella, which is in fonts-texgyre: tex-gyre holds only the Type 1 fonts.
sudo apt-get install -y --no-install-recommends "$deb" texlive-luatex texlive-latex-base texlive-latex-recommended fonts-texgyre
rm -f "$deb"

pandoc --version | head -n 1
lualatex --version | head -n 1
# A version line does not prove the template compiles. Build a page with the report's font.
smoke=$(mktemp -d)
printf 'Smoke test: \u2248 1.5%%.\n' > "$smoke/smoke.md"
pandoc "$smoke/smoke.md" --pdf-engine=lualatex -V mainfont="TeX Gyre Pagella" -o "$smoke/smoke.pdf"
rm -rf "$smoke"
echo "lualatex works"
