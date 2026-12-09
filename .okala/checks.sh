#!/usr/bin/env bash
set -eu
if [ -f FAIL ]; then echo "FAIL marker present" >&2; exit 1; fi
echo "checks ok"
