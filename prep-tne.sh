#!/bin/zsh
# prep-tne.sh: cuts True North Electric's own Chamber of Commerce film + photos into web assets.
# Every asset is real (their video, their project photos). Nothing is AI-rendered.
# Output: work/tne/  (consumed by build-tne.sh)
set -e
cd "$(dirname "$0")"
SRC=source/True-North-Electric.mp4
W=work/tne
mkdir -p "$W/clips" "$W/frames" "$W/img"

enc() { # enc <start> <end> <out> <width> <crf>
  ffmpeg -v error -y -ss "$1" -to "$2" -i "$SRC" -an \
    -vf "scale=$4:-2:flags=lanczos,eq=contrast=1.04:saturation=0.92" \
    -c:v libx264 -preset slow -crf "$5" -pix_fmt yuv420p -movflags +faststart "$3"
}

# ---- hero montage (ambient loop): exterior, van in snow, lift, crew, meter, panel ----
T=$W/tmp; mkdir -p $T
enc 11.40 15.10 $T/h1.mp4 1920 22
enc 57.90 61.30 $T/h2.mp4 1920 22
enc 69.62 71.36 $T/h3.mp4 1920 22
enc 71.45 73.16 $T/h4.mp4 1920 22
enc 73.30 76.30 $T/h5.mp4 1920 22
enc 76.45 79.20 $T/h6.mp4 1920 22
printf "file 'h1.mp4'\nfile 'h2.mp4'\nfile 'h3.mp4'\nfile 'h4.mp4'\nfile 'h5.mp4'\nfile 'h6.mp4'\n" > $T/list.txt
ffmpeg -v error -y -f concat -safe 0 -i $T/list.txt -an -c:v libx264 -preset slow -crf 27 -pix_fmt yuv420p -movflags +faststart "$W/clips/hero.mp4"
ffmpeg -v error -y -i "$W/clips/hero.mp4" -an -vf "scale=960:-2" -c:v libx264 -preset slow -crf 28 -pix_fmt yuv420p -movflags +faststart "$W/clips/hero-sm.mp4"
ffmpeg -v error -y -ss 1.2 -i "$W/clips/hero.mp4" -frames:v 1 -vf "scale=1600:-2" -q:v 4 "$W/clips/hero.jpg"

# ---- objection clips (each shot used once) ----
enc 45.25 50.35 "$W/clips/phone.mp4"     1280 28   # Bryan on the phone
enc 64.85 69.50 "$W/clips/van.mp4"       1280 28   # the van, lettering + number
enc 50.50 55.70 "$W/clips/plans.mp4"     1280 28   # walking through the plans
enc 34.90 38.45 "$W/clips/parts.mp4"     1280 28   # pulling parts off their own shelf
enc 19.25 22.90 "$W/clips/desk.mp4"      1280 28   # the front desk
for c in phone van plans parts desk; do ffmpeg -v error -y -ss 0.6 -i "$W/clips/$c.mp4" -frames:v 1 -q:v 5 "$W/clips/$c.jpg"; done

# ---- scroll push-through: warehouse aisle, 120 frames ----
find "$W/frames" -name "*.jpg" -delete
ffmpeg -v error -y -ss 30.45 -to 34.75 -i "$SRC" -vf "fps=120/4.3,scale=1440:-2:flags=lanczos,eq=contrast=1.04:saturation=0.92" -q:v 7 -frames:v 120 "$W/frames/%04d.jpg"
n=$(ls "$W/frames"/*.jpg | wc -l | tr -d ' ')
printf '{"count":%s,"w":1440,"h":810}' "$n" > "$W/frames/manifest.json"

# ---- photos -> webp (each used once on the page) ----
img() { cwebp -quiet -q "${3:-80}" -resize "$2" 0 "source/$1" -o "$W/img/$4.webp"; }
img "1.-Brownstone-Estates-Suite-Six-Design.-Photo-by-Mosaik-Design.jpg" 1800 80 brownstone-living
img "2.-Brownstone-Estates-Suite-Six-Design.-Photo-by-Mosaik-Design.jpg" 1800 80 brownstone-kitchen
img "3.-Brownstone-Estates-Suite-Six-Design.-Photo-by-Mosaik-Design.jpg" 1600 80 brownstone-bath
img "2.-Commerical.-Morden-Airport-Trenching.jpg" 1000 80 airport
img "Commercial1.jpg" 1000 80 signage
img "Commercial3.jpg" 1000 80 panel-crew
img "Farm-Golden-Valley-Farms.jpg" 480 84 golden-valley
img "Farm-Westfall-Farm.jpg" 480 84 westfall
img "Industrial-3M-Canada.jpg" 768 82 3m
img "Industrial-Jordan-Mills.jpg" 768 82 jordan-mills
img "Residential2-e1653927860966.png" 359 88 neat-panel
img "IMG_0310-scaled.jpg" 1800 80 family
cwebp -quiet -q 90 -resize 260 0 "source/Morden-Champer-of-Commerce-2022-Business-of-the-Year-Award-img.png" -o "$W/img/boty.webp"
cwebp -quiet -q 88 -resize 240 0 "source/CORlogo.jpg" -o "$W/img/cor.webp"
cp source/leaf.svg "$W/img/leaf.svg"
rm -rf $T
echo "PREP DONE -> $W"; du -sh "$W"/*; ls -la "$W/clips"
