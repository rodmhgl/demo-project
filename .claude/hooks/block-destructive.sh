#!/usr/bin/env bash
# PreToolUse hook: block destructive bash commands
# Exit code 2 blocks the tool call and feeds stderr back to Claude

COMMAND=$(jq -r '.tool_input.command // empty' 2>/dev/null)

if [ -z "$COMMAND" ]; then
  exit 0
fi

if echo "$COMMAND" | grep -iqE '(rm\s+-rf|git\s+push\s+--force\b|DROP\s+TABLE)'; then
  echo "BLOCKED: Destructive command detected." >&2
  echo "Command: $COMMAND" >&2
  echo "Blocked patterns: rm -rf | git push --force | DROP TABLE" >&2
  exit 2
fi

exit 0
