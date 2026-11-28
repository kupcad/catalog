#!/usr/bin/env sh
# The catalog's checks, as CI runs them: formatted, lint-clean, its tests passing, and every
# example building. `KUPCAD` names the binary, else `kupcad` on the PATH.
set -eu
cd "$(dirname "$0")/.."
KUPCAD="${KUPCAD:-kupcad}"
"$KUPCAD" --version
"$KUPCAD" fmt --check .
"$KUPCAD" check --max-warnings 0 .
"$KUPCAD" test
mkdir -p build
for example in examples/*.kup; do
  "$KUPCAD" build "$example" -o "build/$(basename "$example" .kup).3mf"
done
echo "catalog: all checks passed"
