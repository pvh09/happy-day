#!/usr/bin/env bash
# Regenerate the checked-in website variants with ImageMagick 6 or 7.
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p public/photos
encoder=convert
if command -v magick >/dev/null; then encoder=magick; fi
for file in public/images/gallery-*.jpg; do
  name=$(basename "$file" .jpg)
  "$encoder" -define jpeg:size=2400x3200 "$file" -auto-orient -colorspace sRGB -strip \
    -resize '1440x1680>' -quality 87 -write "public/photos/$name.webp" \
    \( +clone -resize '1100x1200>' -quality 80 -write "public/photos/$name-card.webp" +delete \) \
    -resize '240x240>' -quality 78 "public/photos/$name-thumb.webp"
done
