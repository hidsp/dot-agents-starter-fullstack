# Strict TypeScript

- Treat external JSON as unknown. Narrow shape, length and allowed values before use. Reject duplicate query parameters when only one value is valid.
- Use discriminated unions for recoverable errors. Check indexed lookups for undefined. Avoid any, non-null assertions and unchecked casts.
- Check authorization per resource on the server. Keep tokens out of URLs, logs and errors. Set cache policy explicitly for sensitive responses.
- Cover the happy path, malformed input and a boundary case in tests/. Verify the public HTTP response as well as pure logic.
