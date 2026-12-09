<!-- Generated file — do not edit; regenerated with the SDK. -->

# Countries — operations

Accessor: `client.countries` · Source: `src/resources/countries.ts` · 1 operation · Request and error types: namespace `Countries`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `cloro-dev`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getCountries

- **Signature**: `getCountries(request?: Countries.GetCountriesRequest, options?: RequestOptions): ApiPromise<string[], Countries.GetCountriesError>`
- **Wire**: `GET /v1/countries`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `string[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `CloroDevError` with `kind: "api"`, an instance of `Countries.GetCountriesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"authenticationError"` [400] `AuthenticationError` · `"internalError"` [401] `InternalError` · `"notFoundError"` [404] `NotFoundError` · `"forbiddenError"` [429] `ForbiddenError` · `"idempotencyConflictError"` [500] `IdempotencyConflictError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Countries.GetCountriesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `model` | `query` | `ModelGetCountries` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ModelGetCountries` | `modelGetCountriesSchema` | `src/models/model-get-countries.ts` |
| `AuthenticationError` | `authenticationErrorSchema` | `src/models/authentication-error.ts` |
| `InternalError` | `internalErrorSchema` | `src/models/internal-error.ts` |
| `NotFoundError` | `notFoundErrorSchema` | `src/models/not-found-error.ts` |
| `ForbiddenError` | `forbiddenErrorSchema` | `src/models/forbidden-error.ts` |
| `IdempotencyConflictError` | `idempotencyConflictErrorSchema` | `src/models/idempotency-conflict-error.ts` |

