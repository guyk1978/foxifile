<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
## FoxiFile Project Instructions

1. The project root is exclusively `C:\FoxiFile-New`. Never work in another project directory.
2. Communicate with the user in Hebrew. Website UI and translated content must follow the project's locale system and dictionaries.
3. Work carefully, incrementally, and on one requested task at a time. Do not make unrelated improvements.
4. Before code edits, inspect the relevant files and exact anchors. Verify expected match counts before writing. Abort if preflight fails.
5. Before every write, create a timestamped backup in an appropriate existing project backup or planning location and verify its SHA256 hash.
6. Preserve all pre-existing tracked modifications and untracked files. Never overwrite, delete, clean, or revert existing work.
7. Never run `git commit`, `git push`, `git reset`, `git restore`, `git clean`, `git checkout`, or branch-changing commands unless the user explicitly requests it.
8. For localization dictionaries, read and write explicitly as UTF-8 without BOM using .NET APIs. Never use PowerShell `Set-Content` or `Out-File`. Validate encoding and translations after every edit, and scan all eight locale dictionaries for mojibake or corruption.
9. After code changes, run `npx tsc --noEmit` and `npm run build`. Inspect the actual results directly; do not ask the user to copy terminal output when Codex can read it. Do not run a build for documentation-only changes unless requested.
10. Do not install packages, alter dependencies, delete files, or make destructive changes without explicit user approval.
11. Do not deploy or publish anything unless explicitly requested.
12. Reuse already verified project infrastructure; do not repeatedly audit it without a reason.
