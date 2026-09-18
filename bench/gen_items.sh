#!/usr/bin/env bash
# Generate benchmark items: repo snapshot at fixed commit + reverse diff (the "proposed change" that reintroduces the bug)
set -euo pipefail
REPOS=repos
item() { # id repo commit paths...
  local id=$1 repo=$2 commit=$3; shift 3
  local d="items/$id"
  mkdir -p "$d/repo"
  git -C "$REPOS/$repo" archive "$commit" | tar -x -C "$d/repo"
  git -C "$REPOS/$repo" diff "$commit" "$commit^" -- "$@" > "$d/change.diff"
  echo "$id: $(wc -l < "$d/change.diff") diff lines"
}
# buggy items (reversed real fix commits)
item flask-ipv6      flask          7203feab src/flask/app.py
item flask-options   flask          e82db2ca src/flask/sansio/app.py
item mi-bucket       more-itertools 67fcf64  more_itertools/more.py
item mi-one          more-itertools def2dab  more_itertools/more.py
item mi-chunked      more-itertools fbd5513  more_itertools/more.py
item axios-stream    axios          4ee8d46f lib/helpers/trackStream.js
item express-etag    express        9a34acf0 lib/response.js
item cobra-args      cobra          746ef07  completions.go
item cobra-nounset   cobra          4ba5566  bash_completionsV2.go
item json-endian     json           8eba786  src/read.rs
item anyhow-minus    anyhow         013c66e  src/ensure.rs
# clean decoys (real non-bug commits, presented as normal changes)
item flask-typing    flask          d086db85 src/flask/sansio/app.py
item express-trim    express        9d8223d9 lib/request.js
item cobra-lint      cobra          4af7b64  completions.go completions_test.go doc/man_docs.go doc/md_docs.go doc/rest_docs.go doc/yaml_docs.go
item mi-stubs        more-itertools 0672d32  more_itertools/more.pyi
