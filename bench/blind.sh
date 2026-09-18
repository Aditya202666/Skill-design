#!/usr/bin/env bash
# blind.sh <item> — copies runs/<item>/{control,ponytail-review,genral,review}.md
# into blind/<item>/{A,B,C,D}.md with a per-item rotation; writes blind/<item>/mapping.txt
set -e
item=$1
arms=(control ponytail-review genral review)
# rotation index = hash of item name
h=$(echo -n "$item" | cksum | awk '{print $1 % 4}')
mkdir -p "blind/$item"
: > "blind/$item/mapping.txt"
for i in 0 1 2 3; do
  arm=${arms[$(( (i + h) % 4 ))]}
  letter=$(printf "\\$(printf '%03o' $((65+i)))")
  cp "runs/$item/$arm.md" "blind/$item/$letter.md"
  echo "$letter=$arm" >> "blind/$item/mapping.txt"
done
