#!/bin/sh
# Builds the site's WOFF2 fonts from the variable TTF sources in fonts/.
# Needs fonttools and brotli: pip install fonttools brotli
# Keeps Latin-1, general punctuation, arrows and the euro sign, the weight
# axis and every OpenType feature (the pages use tabular numbers).
set -eu
cd "$(dirname "$0")/.."
unicodes='U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+FEFF,U+FFFD'
for name in Inter-Variable SpaceGrotesk-Variable; do
  pyftsubset "fonts/$name.ttf" --unicodes="$unicodes" --layout-features='*' \
    --flavor=woff2 --output-file="src/fonts/$name.woff2"
done
ls -l src/fonts
