#!/usr/bin/env bash
# PostToolUse hook: auto-format files written or edited by Claude
# Hook input arrives as JSON on stdin

FILE=$(jq -r '.tool_input.file_path // empty' 2>/dev/null)

if [ -z "$FILE" ]; then
  exit 0
fi

# Only format JS/TS files
if [[ "$FILE" != *.ts && "$FILE" != *.tsx && "$FILE" != *.js && "$FILE" != *.jsx ]]; then
  exit 0
fi

cd "$CLAUDE_PROJECT_DIR" && npx prettier --write "$FILE" --log-level warn
