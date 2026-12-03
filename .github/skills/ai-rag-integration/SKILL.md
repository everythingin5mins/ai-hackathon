---
name: ai-rag-integration
description: Design and implement a practical AI or RAG feature for this app, with server-side API keys, grounded responses, and a demo-friendly architecture.
---

# AI and RAG Integration

Use this skill when adding a model API, embeddings, retrieval, or RAG (retrieval-augmented generation) to this app.

## Inspect first

1. Identify the available provider SDK or HTTP API, model, embedding model, API endpoint, authentication method, context limits, latency limits, and usage limits.
2. Trace the existing React UI, Express server, API patterns, and data types. Keep provider calls on the server.
3. Confirm the task the AI should perform and the data it may use. Prefer fictional HR data unless the user explicitly permits and the provider terms allow other data.
4. Determine whether RAG is warranted. Use direct prompt context for small, fixed demo data. Use retrieval only when the answer depends on information that is too large or changes too often to keep in one prompt.

## Propose before implementing

Use the repository's existing architecture and show at least:

- A Mermaid architecture diagram.
- Request and response flow from React to Express to retrieval/provider.
- Which data is embedded or retrieved and how it is identified.
- API and environment-variable names.
- Provider, retrieval, timeout, and model failures.
- Privacy and secret-handling boundaries.
- A small validation or demo plan.

Prefer a simple server-side retrieval implementation for the hackathon. Do not add a vector database, queue, database migration, or generic framework unless the prototype's scale or requirements make them necessary.

Example architecture:

```mermaid
flowchart LR
  U[React UI] -->|POST /api/assistant| S[Express API]
  S --> R[Document retrieval]
  R --> C[Relevant demo context]
  C --> M[AI model API]
  M --> S
  S --> U
```

## Security and data handling

- Store provider credentials in server environment variables, never in `VITE_*` variables or browser code.
- Never commit `.env` files or expose API keys in responses, logs, source maps, screenshots, or client-side state.
- Validate request size and content on the Express boundary.
- Add a provider timeout and a bounded, useful fallback response.
- Send only the minimum data required and avoid real employee personal data.
- Do not claim authorization, legal, or policy compliance solely from generated text.

## RAG design

For a RAG feature:

1. Inventory source documents or records and their ownership and update frequency.
2. Add stable source identifiers, titles, and snippet metadata.
3. Split text into small, meaningful chunks without separating headings and relevant context unnecessarily.
4. Generate embeddings with the agreed provider and store them in the simplest viable local or hosted store.
5. Retrieve a small set of relevant chunks, then place them in a prompt with clear instructions to answer only from supplied context.
6. Include source identifiers in the model response or UI when citations are useful.
7. Return a clear fallback when retrieval finds no relevant context.

Do not retrieve based only on a user's role or trust retrieved content as authorization. Keep AI-generated answers advisory; verify actions or policy decisions using normal application logic.

## Implementation

- Put provider setup and server routes in `server/`.
- Keep browser code limited to loading, submit, empty/error, and response states.
- Define request and response types, and keep API contracts aligned.
- Add a small health/configuration check that never returns the API key.
- Use a seeded fictional dataset for demos, and make reset behavior explicit if state changes.
- Handle rate limits and provider errors as distinct or user-readable states where practical.
- Cache or reuse embeddings when supported and stable.
- Never rely on prompt instructions for security boundaries or authorization.

## Validation

Test at least:

- Successful grounded response.
- Empty or unrelated question.
- Missing or invalid provider configuration without leaking secrets.
- Provider timeout or 429/rate-limit response.
- Oversized or malformed request.
- Relevant source metadata or citations, if the feature provides them.

Report the provider/model, architecture choice, RAG limitations, and remaining manual checks. A demo is not production-ready merely because it is connected to an AI API.
