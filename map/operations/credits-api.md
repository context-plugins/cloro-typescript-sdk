<!-- Generated file — do not edit; regenerated with the SDK. -->

# CreditsApi — operations

Accessor: `client.creditsApi` · Source: `src/resources/credits-api.ts` · 1 operation · Request and error types: namespace `CreditsApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `cloro-dev`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getCredits

- **Signature**: `getCredits(options?: RequestOptions): ApiPromise<CreditsResponse, CreditsApi.GetCreditsError>`
- **Wire**: `GET /v1/credits`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CreditsResponse`
- **Error**: `CloroDevError` with `kind: "api"`, an instance of `CreditsApi.GetCreditsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalError"` [401] `InternalError` · `"rateLimitError1"` [429] `RateLimitError1` · `"idempotencyConflictError"` [500] `IdempotencyConflictError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `CreditsResponse` | `creditsResponseSchema` | `src/models/credits-response.ts` |
| `InternalError` | `internalErrorSchema` | `src/models/internal-error.ts` |
| `RateLimitError1` | `rateLimitError1Schema` | `src/models/rate-limit-error1.ts` |
| `IdempotencyConflictError` | `idempotencyConflictErrorSchema` | `src/models/idempotency-conflict-error.ts` |

