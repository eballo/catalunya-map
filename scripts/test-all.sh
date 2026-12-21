#!/bin/bash
#
# Everything the pipeline runs and the rest. Run by the git pre-push hook
# (catalunya-medieval-skills, docs/testing.md). The whole jest suite takes seconds, so the
# pipeline runs it whole too (SonarCloud needs the coverage of all of it).

set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."

[ -d node_modules ] || npm ci
echo "== jest"
npm test
