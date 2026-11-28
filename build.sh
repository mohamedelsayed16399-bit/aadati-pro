#!/usr/bin/env bash
# يدمج ملفات js في ملف واحد لتحميل أسرع. شغّله قبل كل نشر.
set -e
cd "$(dirname "$0")"
cat js/data.js js/store.js js/challenge.js js/sharecard.js js/render.js js/actions.js js/app.js > js/bundle.js
echo "js/bundle.js: $(wc -c < js/bundle.js) bytes"
