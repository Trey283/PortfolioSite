#!/bin/sh
# Regenerate phone-sized media (macOS: sips; videos: ffmpeg). Run from storyboard/
# after adding a cover photo or demo video, then commit the outputs.
#   Photos: public/images/*.jpg and public/images/projects/*.jpg wider than
#   1100px get a 960px-wide "-960.jpg" sibling, listed in mobile-images.json
#   (read by mobileSrcSet in lib/utils.ts). Detail galleries stay full size.
#   Videos: each public/media/nablanotes/*.mp4 gets a 720p "-720.mp4".
set -e
cd public
list=""
for f in images/*.jpg images/projects/*.jpg; do
  case "$f" in *-960.jpg) continue;; esac
  w=$(sips -g pixelWidth "$f" | awk '/pixelWidth/{print $2}')
  [ "$w" -gt 1100 ] || continue
  sips --resampleWidth 960 -s formatOptions 72 "$f" --out "${f%.jpg}-960.jpg" >/dev/null
  list="$list\"./$f\","
done
printf '[%s]\n' "${list%,}" > ../mobile-images.json
for f in media/nablanotes/*.mp4; do
  case "$f" in *-720.mp4) continue;; esac
  audio="-c:a aac -b:a 96k"
  ffprobe -v error -select_streams a -show_entries stream=index -of csv=p=0 "$f" | grep -q . || audio="-an"
  ffmpeg -v error -y -i "$f" -vf scale=-2:720 -c:v libx264 -preset slow -crf 25 \
    -pix_fmt yuv420p $audio -movflags +faststart "${f%.mp4}-720.mp4"
done
