<!-- Generated file — do not edit; regenerated with the SDK. -->

# States — operations

Accessor: `client.states` · Source: `src/resources/states.ts` · 1 operation · Request and error types: namespace `States`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `cloro-dev`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getStates

- **Signature**: `getStates(request: States.GetStatesRequest, options?: RequestOptions): ApiPromise<V1StatesResponse[], States.GetStatesError>`
- **Wire**: `GET /v1/states`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V1StatesResponse[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `CloroDevError` with `kind: "api"`, an instance of `States.GetStatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"validationError"` [400] `ValidationError` · `"internalError"` [401] `InternalError` · `"authenticationError"` [429] `AuthenticationError` · `"idempotencyConflictError"` [500] `IdempotencyConflictError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `States.GetStatesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `country` | `query` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1StatesResponse` | `v1StatesResponseSchema` | `src/models/v1-states-response.ts` |
| `ValidationError` | `validationErrorSchema` | `src/models/validation-error.ts` |
| `InternalError` | `internalErrorSchema` | `src/models/internal-error.ts` |
| `AuthenticationError` | `authenticationErrorSchema` | `src/models/authentication-error.ts` |
| `IdempotencyConflictError` | `idempotencyConflictErrorSchema` | `src/models/idempotency-conflict-error.ts` |

