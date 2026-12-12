# [API Name] API Documentation

API Documentation Template · Version 2.0 (UK edition) · December 2026 · ClickMasters Artificial Intelligence Company

> **How to use this template**
>
> 1. Copy this file into your repository, for example as `docs/api.md`, so documentation changes are reviewed alongside code changes.
> 2. Replace everything in _italics_ and every `[placeholder]`. The example API (an orders API at `api.example.com`) shows the expected level of detail; replace it with your own resources.
> 3. Delete sections that do not apply, such as webhooks if you do not offer them.
> 4. If you maintain an OpenAPI description, generate the endpoint reference (section 9) from it and keep this document for the explanations a specification cannot hold well: getting started, authentication, conventions, errors, limits, workflows and change policy.
>
> Free to use: you may copy, adapt and use this template for any purpose, including commercial projects, without attribution. Provided as is, without warranty. It is general guidance, not legal, financial or professional advice.

## Document information

| Field | Value |
|---|---|
| API name | _[Name]_ |
| API version | _[e.g., v1]_ |
| Document owner | _[Team or person]_ |
| Last updated | _[DD/MM/YYYY]_ |
| OpenAPI description | _[Link, or "not available"]_ |
| Status | _Draft / Published / Deprecated_ |

## Contents

1. Overview
2. Environments and base URLs
3. Getting started
4. Authentication and authorisation
5. Request conventions
6. Response conventions
7. Errors and status codes
8. Rate limits
9. Endpoints
10. Webhooks
11. Example workflows
12. Security considerations
13. Versioning, deprecation and changelog
14. Glossary
15. Support

---

## 1. Overview

_One or two paragraphs: what the API does, who it is for and the main use cases._

**Example:** The Orders API lets approved trade partners create and track orders, check order status and receive notifications when orders ship. It is intended for partners' developers integrating ordering into their own systems.

| Item | Detail |
|---|---|
| Style | REST over HTTPS |
| Data format | JSON (`application/json`), UTF-8 |
| Dates and times | ISO 8601 in UTC, e.g. `2026-12-02T10:30:00Z` |
| Currency amounts | Integer minor units (pence) with an ISO 4217 code, e.g. `{ "amount": 1999, "currency": "GBP" }` |
| Main resources | _e.g., customers, orders, order lines, shipments_ |

## 2. Environments and base URLs

| Environment | Base URL | Purpose | Data |
|---|---|---|---|
| Sandbox | `https://sandbox.api.example.com/v1` | Development and testing | Test data, reset _[frequency]_ |
| Production | `https://api.example.com/v1` | Live use | Live data |

- All requests must use HTTPS. Plain HTTP requests are rejected.
- Credentials for sandbox and production are separate.
- _Note any IP allow-listing or network requirements._

## 3. Getting started

1. Request API credentials from _[who / where, e.g., the developer portal]_.
2. Obtain an access token (see section 4).
3. Make your first call to the sandbox:

```bash
curl https://sandbox.api.example.com/v1/orders?limit=10 \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Accept: application/json"
```

4. A successful response returns `200 OK` and a list of orders (see section 9.1).
5. When your integration works in the sandbox, request production credentials _[process]_.

> Never paste real credentials into documentation, tickets or chat. Store them in environment variables or a secrets manager.

## 4. Authentication and authorisation

### 4.1 Method

_Choose and describe one: OAuth 2.0 client credentials, OAuth 2.0 authorisation code (for user-delegated access), or API keys._

**Example (OAuth 2.0 client credentials):**

```bash
curl -X POST https://auth.example.com/oauth/token \
  -d "grant_type=client_credentials" \
  -d "client_id=$CLIENT_ID" \
  -d "client_secret=$CLIENT_SECRET" \
  -d "scope=orders:read orders:write"
```

```json
{
  "access_token": "<access-token>",
  "token_type": "Bearer",
  "expires_in": 3600,
  "scope": "orders:read orders:write"
}
```

Send the token in the `Authorization` header on every request:

```http
Authorization: Bearer <access-token>
```

### 4.2 Token lifetime and renewal

- Access tokens expire after _[e.g., 3600 seconds]_. Request a new token before expiry or when you receive `401`.
- _If refresh tokens are used, explain how and when to use them._

### 4.3 Scopes and permissions

| Scope | Allows |
|---|---|
| `orders:read` | List and retrieve orders |
| `orders:write` | Create, update and cancel orders |
| `webhooks:manage` | Create and delete webhook subscriptions |

Requests without the required scope return `403 Forbidden`. Clients can only access data belonging to their own account.

### 4.4 Handling credentials

- Never send credentials or tokens in URLs or query strings.
- Rotate client secrets _[frequency / process]_; revoke them immediately if exposed.
- _Describe how to rotate keys without downtime, e.g., two active secrets during rotation._

## 5. Request conventions

### 5.1 Headers

| Header | Required | Description |
|---|---|---|
| `Authorization` | Yes | `Bearer <access-token>` |
| `Accept` | Recommended | `application/json` |
| `Content-Type` | For requests with a body | `application/json` |
| `Idempotency-Key` | Recommended on `POST` | Unique value (e.g., a UUID) so retried requests are not processed twice |
| `If-Match` | Optional on `PATCH` | ETag from a previous response, to prevent overwriting newer changes |

### 5.2 Resource naming and HTTP methods

- Resources use plural nouns: `/orders`, `/orders/{order_id}`, `/orders/{order_id}/lines`.
- Field names use `snake_case`.

| Method | Use | Typical success status |
|---|---|---|
| `GET` | Retrieve a resource or list | `200 OK` |
| `POST` | Create a resource or trigger an action | `201 Created` (or `202 Accepted` if processed later) |
| `PUT` | Replace a resource completely | `200 OK` |
| `PATCH` | Update some fields of a resource | `200 OK` |
| `DELETE` | Delete or cancel a resource | `204 No Content` |

### 5.3 Parameters

- **Path parameters** identify a specific resource: `/orders/{order_id}`.
- **Query parameters** filter, sort or page a list: `/orders?status=open&sort=-created_at&limit=25`.
- **Body fields** carry the data for `POST`, `PUT` and `PATCH` requests.

### 5.4 Pagination

Lists use cursor-based pagination.

| Parameter | Default | Maximum | Description |
|---|---|---|---|
| `limit` | 25 | 100 | Number of items to return |
| `cursor` | — | — | Value of `next_cursor` from the previous page |

### 5.5 Filtering and sorting

- Filter with field names, e.g. `?status=open&created_after=2026-12-01T00:00:00Z`.
- Sort with `sort`; prefix `-` for descending, e.g. `?sort=-created_at`.

### 5.6 Idempotency

Send an `Idempotency-Key` header on `POST` requests that create resources. Repeating a request with the same key within _[24 hours]_ returns the original result instead of creating a duplicate.

## 6. Response conventions

- Single resources are returned as a JSON object.
- Lists are returned as:

```json
{
  "data": [],
  "next_cursor": null
}
```

- `next_cursor` is `null` on the last page.
- Responses that change a resource include an `ETag` header.
- Clients must ignore fields they do not recognise; new fields may be added without notice (see section 13).

## 7. Errors and status codes

### 7.1 Error format

Errors use the Problem Details format (RFC 9457) with content type `application/problem+json`:

```json
{
  "type": "https://api.example.com/problems/validation-error",
  "title": "Validation failed",
  "status": 422,
  "detail": "One or more fields are invalid.",
  "instance": "/v1/orders",
  "request_id": "req_7Hk2Lm9",
  "errors": [
    { "field": "delivery_date", "message": "Must be a future date" }
  ]
}
```

Quote the `request_id` when contacting support.

### 7.2 Status codes

| Status | Meaning | What the client should do |
|---|---|---|
| `200 OK` | Request succeeded | Use the response body |
| `201 Created` | Resource created | Read the `Location` header and body |
| `202 Accepted` | Accepted for later processing | Poll the status or wait for a webhook |
| `204 No Content` | Succeeded with no body | Nothing further |
| `400 Bad Request` | Malformed request, e.g. invalid JSON | Fix the request syntax |
| `401 Unauthorized` | Missing, invalid or expired credentials | Obtain a new token |
| `403 Forbidden` | Authenticated but not permitted | Check scopes and account access |
| `404 Not Found` | Resource does not exist or is not visible to you | Check the ID |
| `409 Conflict` | Conflicts with current state, e.g. duplicate or ETag mismatch | Fetch the latest state and retry |
| `422 Unprocessable Content` | Well-formed but fails validation | Correct the fields listed in `errors` |
| `429 Too Many Requests` | Rate limit exceeded | Wait for `Retry-After` seconds, then retry |
| `500 Internal Server Error` | Unexpected server error | Retry with exponential back-off; contact support if it persists |
| `503 Service Unavailable` | Temporarily unavailable, e.g. maintenance | Retry after `Retry-After` |

### 7.3 Error types

| `type` | Status | When it occurs |
|---|---|---|
| `/problems/validation-error` | 422 | Field validation failed |
| `/problems/insufficient-scope` | 403 | Token lacks a required scope |
| `/problems/order-not-cancellable` | 409 | Order has already shipped |
| _[your type]_ | | |

## 8. Rate limits

- _[e.g., 600 requests per minute per client]_. Bursts above the limit return `429`.
- Current limits are reported in response headers:

| Header | Meaning |
|---|---|
| `RateLimit-Limit` | Requests allowed in the current window |
| `RateLimit-Remaining` | Requests remaining |
| `RateLimit-Reset` | Seconds until the window resets |
| `Retry-After` | Seconds to wait (on `429` and `503`) |

> _Confirm the header names your gateway actually returns; some use `X-RateLimit-*`._

## 9. Endpoints

Repeat the block below for each endpoint. Keep the same order: summary, scope, parameters, request, responses, examples.

### 9.1 `GET /orders` – List orders

**Scope:** `orders:read`

**Query parameters**

| Parameter | Type | Required | Description |
|---|---|---|---|
| `status` | string | No | `pending`, `confirmed`, `shipped` or `cancelled` |
| `created_after` | string (date-time) | No | Only orders created after this time |
| `sort` | string | No | `created_at` or `-created_at` (default) |
| `limit` | integer | No | 1–100, default 25 |
| `cursor` | string | No | From `next_cursor` |

**Example request**

```bash
curl "https://api.example.com/v1/orders?status=confirmed&limit=2" \
  -H "Authorization: Bearer $ACCESS_TOKEN"
```

**Example response** – `200 OK`

```json
{
  "data": [
    {
      "id": "ord_456",
      "customer_id": "cus_123",
      "status": "confirmed",
      "total": { "amount": 4998, "currency": "GBP" },
      "created_at": "2026-12-02T10:30:00Z"
    }
  ],
  "next_cursor": "c_9f8e7d"
}
```

### 9.2 `GET /orders/{order_id}` – Retrieve an order

**Scope:** `orders:read`

**Path parameters**

| Parameter | Type | Description |
|---|---|---|
| `order_id` | string | ID of the order, e.g. `ord_456` |

**Responses:** `200 OK` with the order; `404` if it does not exist or belongs to another account.

### 9.3 `POST /orders` – Create an order

**Scope:** `orders:write` · **Idempotency:** `Idempotency-Key` recommended

**Request body**

| Field | Type | Required | Validation and description |
|---|---|---|---|
| `customer_id` | string | Yes | ID of an existing customer on your account |
| `lines` | array of objects | Yes | 1–200 lines |
| `lines[].sku` | string | Yes | Existing product SKU |
| `lines[].quantity` | integer | Yes | 1–999 |
| `delivery_date` | string (date) | No | Must be a future date, format `YYYY-MM-DD` |
| `reference` | string | No | Your own reference, up to 50 characters |

**Example request**

```bash
curl -X POST https://api.example.com/v1/orders \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: 5b0e7c1a-3f2d-4a8b-9c6e-1d2f3a4b5c6d" \
  -d @order.json
```

```json
{
  "customer_id": "cus_123",
  "lines": [
    { "sku": "ABC-1", "quantity": 2 }
  ],
  "delivery_date": "2026-12-15",
  "reference": "PO-10045"
}
```

**Example response** – `201 Created`, with header `Location: /v1/orders/ord_456`

```json
{
  "id": "ord_456",
  "customer_id": "cus_123",
  "status": "pending",
  "lines": [
    { "sku": "ABC-1", "quantity": 2, "unit_price": { "amount": 2499, "currency": "GBP" } }
  ],
  "total": { "amount": 4998, "currency": "GBP" },
  "delivery_date": "2026-12-15",
  "reference": "PO-10045",
  "created_at": "2026-12-02T10:30:00Z"
}
```

**Errors:** `422` if validation fails (see section 7.1); `409` if the same `Idempotency-Key` was used with a different body.

### 9.4 `PATCH /orders/{order_id}` – Update an order

**Scope:** `orders:write` · Only `pending` orders can be updated.

**Request body** (all fields optional; send only those to change)

```json
{
  "delivery_date": "2026-12-18",
  "reference": "PO-10045-A"
}
```

**Responses:** `200 OK` with the updated order; `409` if the order is no longer `pending` or the `If-Match` ETag does not match; `422` if validation fails.

### 9.5 `DELETE /orders/{order_id}` – Cancel an order

**Scope:** `orders:write`

**Responses:** `204 No Content`; `409` with type `/problems/order-not-cancellable` if the order has shipped.

### 9.6 _[Method] [path] – [Summary]_

**Scope:** _[scope]_

**Parameters / request body**

| Field | Type | Required | Description |
|---|---|---|---|
| | | | |

**Example request**

**Example response**

**Errors**

## 10. Webhooks

_Delete this section if you do not offer webhooks._

| Event | Sent when |
|---|---|
| `order.confirmed` | An order is confirmed |
| `order.shipped` | An order leaves the warehouse |
| `order.cancelled` | An order is cancelled |

**Example payload**

```json
{
  "id": "evt_31a",
  "type": "order.shipped",
  "created_at": "2026-12-03T08:15:00Z",
  "data": {
    "order_id": "ord_456",
    "tracking_number": "TRK123456789GB"
  }
}
```

- **Delivery:** HTTPS `POST` to your endpoint. Respond with a `2xx` status within _[10 seconds]_; otherwise the event is retried with back-off for _[period]_.
- **Duplicates and ordering:** events may arrive more than once or out of order. Use `id` to de-duplicate and `created_at` to order.
- **Verification:** each request includes a signature header _[name]_ calculated with _[method, e.g., HMAC-SHA256 of the raw body using your webhook secret]_. Verify it before processing.

## 11. Example workflows

### 11.1 Place and track an order

1. `POST /orders` with an `Idempotency-Key` → `201 Created`, status `pending`.
2. Receive `order.confirmed` (or poll `GET /orders/{order_id}`).
3. Receive `order.shipped` with a tracking number.

### 11.2 Sync new orders into your system

1. Store the time of your last successful sync.
2. Call `GET /orders?created_after={last_sync}&sort=created_at`.
3. Follow `next_cursor` until it is `null`.
4. Save the new sync time only after all pages are processed.

### 11.3 _[Your workflow]_

## 12. Security considerations

- HTTPS (TLS 1.2 or later) is required for all requests and webhooks.
- Store client secrets and webhook secrets in a secrets manager or environment variables, never in source code or front-end applications.
- Request only the scopes your integration needs.
- Validate webhook signatures and reject requests older than _[5 minutes]_ to prevent replay.
- _Describe how personal data is handled, where it is stored and any obligations on integrators, for example under UK GDPR._
- Report security issues to _[security contact]_.

## 13. Versioning, deprecation and changelog

### 13.1 Versioning policy

- The major version is in the path (`/v1`).
- **Non-breaking changes** (new endpoints, new optional fields, new enum values in responses, new error types) may be released at any time. Clients must ignore unknown fields.
- **Breaking changes** (removing or renaming fields, changing types, new required fields) are released only in a new major version.

### 13.2 Deprecation policy

- Deprecated endpoints and fields are marked in this document and announced _[how]_ at least _[period]_ before removal.
- Responses from deprecated endpoints include a `Deprecation` header and, where known, a `Sunset` header with the removal date.

### 13.3 Changelog

| Date | Version | Change | Breaking? |
|---|---|---|---|
| _[DD/MM/YYYY]_ | 1.0 | Initial release | — |
| | | | |

## 14. Glossary

| Term | Meaning |
|---|---|
| Resource | An object the API manages, such as an order |
| Endpoint | A method and path, such as `GET /orders` |
| Scope | A permission granted to an access token |
| Idempotency | Repeating a request has the same effect as sending it once |
| Cursor | An opaque value used to fetch the next page of results |
| _[Term]_ | _[Meaning]_ |

## 15. Support

- **Developer support:** _[email or portal]_, response within _[time]_.
- **Status page:** _[link]_
- **Include in support requests:** the `request_id`, endpoint, timestamp (UTC) and environment. Never include credentials.

---

_Documentation review checklist: every endpoint has a scope, parameters, an example request, an example response and its errors; examples are valid JSON and match the current API; the changelog is up to date._
