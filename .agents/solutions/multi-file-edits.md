# Multi-file Edits & JS Safety

## Problem
Need to edit both `script.js` and `styles.css` in the same session.

## Root Cause (fuckup 2026-08-15)
`multi_replace_file_content` only takes ONE `TargetFile`. Providing chunks
for two files in one call causes the tool to force all chunks into the single
named file, corrupting it.

## Solution
**One tool call per file. Always.**

```
# correct
replace_file_content(TargetFile="src/script.js", ...)
replace_file_content(TargetFile="src/styles.css", ...)

# wrong — never do this
multi_replace_file_content(TargetFile="src/script.js", chunks=[js_chunk, css_chunk])
```

## Gotcha: function header slicing (fuckup 2026-08-25)
When specifying `TargetContent` in a replacement chunk, always include the
FULL function header line (`function foo(...)`) in `ReplacementContent` if
your target range borders a function definition. A slice that drops the
header leaves orphan statements outside any function body, causing
`ReferenceError` on script parse.

## Mandatory post-edit check
```bash
node -c src/script.js
```
Run this immediately after every JS edit. Never report completion without it.
