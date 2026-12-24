# Agent Instructions

## Repository state

- This repository is currently a minimal Markdown project.
- [README.md](README.md) contains the project title only.
- There is no source directory, package manifest, build configuration, test suite, or documented development command.
- Do not invent a framework, dependency manager, build step, or test command.

## Working conventions

- Make the smallest complete change that satisfies the request.
- Preserve existing file content unless the request requires a change.
- Before editing, inspect the relevant file and the repository status so unrelated work is not overwritten.
- Keep Markdown readable and use relative paths in repository documentation.
- When adding implementation files or tooling, follow the repository's newly established patterns and update these instructions if project conventions materially change.

## Validation

- For documentation-only changes, verify that Markdown renders correctly and review `git diff --check`.
- For code or configuration changes, first identify the nearest existing test, lint, or build command from repository manifests or documentation.
- If no project-specific validation command exists, use a focused syntax or behavior check appropriate to the added file type and report that no repository test suite is configured.
- Do not claim a build or test passed unless it was actually run.
