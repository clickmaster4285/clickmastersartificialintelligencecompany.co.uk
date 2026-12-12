# API Documentation Template

Version 1.0 · December 2026 · ClickMasters Artificial Intelligence Company

> **How to use this template:** copy it into your repository (for example `docs/api.md`) and replace the examples. If you maintain an OpenAPI description, generate the endpoint reference from it and keep this document for the explanations that a specification cannot hold: getting started, authentication, errors, limits and change policy.
>
> Free to use: you may copy, adapt and use this template for any purpose, including commercial projects, without attribution. Provided as is, without warranty. It is general guidance, not legal, financial or professional advice.

## 1. Overview

- **What the API does:** _one paragraph describing the resources and main use cases._
- **Base URL:** `https://api.example.co.uk/v1`
- **Formats:** JSON over HTTPS. Dates use ISO 8601 with time zone (e.g. `2026-12-02T10:30:00Z`).
- **Status page / support contact:** _link or email._

## 2. Getting started

1. Request credentials from _who / where_.
2. Make your first call:

```bash
curl -H "Authorization: Bearer $TOKEN" https://api.example.co.uk/v1/orders?limit=10
```

3. Use the sandbox at `https://sandbox.api.example.co.uk/v1` for testing. Sandbox data is reset _frequency_.

## 3. Authentication

- **Method:** _OAuth 2.0 client credentials / API key in header / OpenID Connect._
- **How to obtain and rotate credentials:** _steps._
- **Scopes or permissions:**

| Scope | Allows |
|---|---|
| `orders:read` | Read orders |
| `orders:write` | Create and update orders |

Never send credentials in URLs. Tokens expire after _period_.

## 4. Conventions

- **Resource naming:** plural nouns, e.g. `/orders`, `/orders/{orderId}`.
- **Pagination:** cursor-based. Responses include `next_cursor`; pass it as `?cursor=`. Default page size _n_, maximum _n_.
- **Filtering and sorting:** `?status=open&sort=-created_at` (prefix `-` for descending).
- **Idempotency:** send an `Idempotency-Key` header on `POST` requests that create resources; repeated requests with the same key return the original result.
- **Versioning:** the major version is in the path (`/v1`). Additive changes (new fields, new endpoints) may be made without notice; clients must ignore unknown fields. Breaking changes are released as a new version with at least _period_ notice.

## 5. Errors

Errors use the Problem Details format (RFC 9457):

```json
{
  "type": "https://api.example.co.uk/problems/validation",
  "title": "Validation failed",
  "status": 422,
  "detail": "One or more fields are invalid.",
  "errors": [{ "field": "delivery_date", "message": "Must be a future date" }]
}
```

| Status | Meaning | What to do |
|---|---|---|
| 400 | Malformed request | Fix the request syntax |
| 401 | Missing or invalid credentials | Re-authenticate |
| 403 | Not permitted | Check scopes and access |
| 404 | Resource not found | Check the ID |
| 409 | Conflict (e.g. duplicate or version mismatch) | Fetch the latest state and retry |
| 422 | Validation failed | Correct the fields listed |
| 429 | Rate limit exceeded | Wait for `Retry-After` seconds |
| 5xx | Server error | Retry with exponential back-off |

## 6. Rate limits

_n requests per minute per client._ Limits are reported in response headers _(names)_. Exceeding them returns `429` with `Retry-After`.

## 7. Endpoints

Repeat this block for each endpoint.

### `POST /orders` – Create an order

**Scope:** `orders:write`

**Request body**

| Field | Type | Required | Description |
|---|---|---|---|
| `customer_id` | string | Yes | ID of an existing customer |
| `lines` | array | Yes | At least one order line |
| `delivery_date` | string (date) | No | Must be in the future |

**Example request**

```json
{ "customer_id": "cus_123", "lines": [{ "sku": "ABC-1", "quantity": 2 }] }
```

**Responses:** `201 Created` with the order and a `Location` header; `422` if validation fails.

**Example response**

```json
{ "id": "ord_456", "status": "pending", "created_at": "2026-12-02T10:30:00Z" }
```

## 8. Webhooks (if offered)

- **Events:** `order.created`, `order.shipped`, …
- **Delivery:** HTTPS `POST`, retried with back-off for _period_. Events may arrive more than once or out of order; use the event `id` to de-duplicate.
- **Verification:** each request is signed; verify the signature header _(name and method)_ before processing.

## 9. Changelog

| Date | Version | Change |
|---|---|---|
| | 1.0 | Initial release |

## 10. Support

_How to report issues, expected response times and where to find status updates._
