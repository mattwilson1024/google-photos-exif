#!/bin/bash

# Usage: ./unique_formats.sh /path/to/wsetup

if [ -z "$1" ]; then
  echo "Usage: $0 /Volumes/Chandru\ X6/Takeout\ 3/"
  exit 1
fi

find "$1" -type f | \
  sed -n 's/.*\.//p' | \
  awk '{print tolower($0)}' | \
  sort | \
  uniq