# Create an API route

1. Confirm the resource, verb, authorization policy and response examples. Use GET only for safe reads.
2. Define a typed transformation in lib/ and write boundary tests. Use the slug endpoint as a small example.
3. Add a named handler in app/api/<resource>/route.ts. For mutations check origin and identity, bound the request size and handle malformed JSON. Authorize the requested object before changing it.
4. Return typed JSON with explicit status and cache headers. Keep internal errors private.
5. Exercise the handler with real Request objects. Include invalid input and denied access where applicable. Run npm run check and npm run build. Document a sample request.
