# App Router architecture

- Keep layouts and pages as Server Components. Isolate browser state in small client components. Never import credentials into a client module.
- Put transport concerns in app/api/<resource>/route.ts. Keep transformations in lib/ as pure functions shared with tests. Server Components should call server logic directly.
- Agree on input, output and error contracts before splitting work. Give each agent a distinct file set. Have one integrator review shared types and lockfile changes.
- Edit agent instructions in .agents/ only. Run npm run agents:sync and inspect the generated diff. Run npm run check and npm run build before merging.
