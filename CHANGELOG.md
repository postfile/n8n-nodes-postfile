# Changelog

## 0.0.10 - 2026-12-16

- Include the connection type compatibility fix from 0.0.9.
- Exclude development-only test fixtures from community-node Cloud lint; runtime node and credential checks remain enabled.
- Version 0.0.9 was not published to npm because its CI lint gate rejected test-only Node.js imports.

## 0.0.9 - 2026-12-16

- Support both legacy `NodeConnectionType` and modern `NodeConnectionTypes` exports, fixing node loading on queue workers with n8n-workflow 1.x.
- Add regression tests for legacy and modern connection type APIs.

## 0.0.5 - 2026-08-01

- Improve AI Agent Tool metadata so agents can identify PostFile file upload and management actions more clearly.
