# MCP distribution

The npm registry returned 404 for dot-agents-mcp during assembly. This directory contains the MIT-licensed build of [v0.1.0](https://github.com/hidsp/dot-agents-mcp/tree/e444decfe72e05a468392b204b8f9d8df63e8407). The upstream lock referenced an unavailable CLI version, so the build used a fresh dependency resolution with dot-agents-cli 1.1.0, followed by `npm run build` and `npm pack`. No source changes were made.

The manifest requests ^0.1.0. The npm lock pins the archive with its SHA-512 integrity value. Keep both files together and use npm ci. Once npm serves the release, refresh the lock against the registry, verify its resolved URL, run the checks and remove the fallback.
