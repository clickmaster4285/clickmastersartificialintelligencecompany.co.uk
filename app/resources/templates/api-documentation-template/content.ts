/*
 * Copy for /resources/templates/api-documentation-template (Dec 2026 SEO task). British English.
 *
 * Accuracy rules:
 *   • "Where it is" must match the real file, version 2.0 (UK edition, 12 Dec 2026):
 *     public/resources/templates/files/api-documentation-template.md (Markdown, 15 sections).
 *     The PDF is the same Markdown rendered for reading and printing.
 *   • The file is NOT an OpenAPI specification; say so.
 *   • Example endpoints use the reserved example.com domain and a sample orders API; never
 *     present them as a ClickMasters API. No real credentials anywhere.
 *   • All JSON shown on the page must parse (checked 12 Dec 2026).
 *   • Links: published pages only (checked 12 Dec 2026).
 */

export const API_SEO = {
  /** The layout appends " | ClickMasters". */
  title: "API Documentation Template | REST API Guide",
  description:
    "Free REST API documentation template (Markdown and PDF) for endpoints, authentication, parameters, request and response examples, errors and rate limits.",
  ogTitle: "API Documentation Template for REST APIs (Markdown and PDF)",
};

export const PDF_FILE = "api-documentation-template.pdf";

export const TOC = [
  { id: "what-is", label: "What is API documentation?" },
  { id: "included", label: "What’s included" },
  { id: "how-to-write", label: "How to write it" },
  { id: "endpoints", label: "Endpoints & methods" },
  { id: "requests", label: "Requests & responses" },
  { id: "auth", label: "Authentication" },
  { id: "errors", label: "Errors & status codes" },
  { id: "docs-vs-spec", label: "Docs vs specification" },
  { id: "best-practices", label: "Best practices" },
  { id: "download", label: "Download" },
  { id: "faq-heading", label: "FAQ" },
];

export const COMPONENTS: { name: string; use: string; where: string }[] = [
  { name: "API overview", use: "What the API does, who it is for, data format, date, currency and main resources.", where: "1. Overview" },
  { name: "Base URLs and environments", use: "Sandbox and production base URLs, purpose, data and HTTPS requirement.", where: "2. Environments and base URLs" },
  { name: "Getting started", use: "Credentials, first call with curl and the move from sandbox to production.", where: "3. Getting started" },
  { name: "Authentication requirements", use: "Method (e.g., OAuth 2.0 client credentials), token request example, lifetime and renewal, scopes and credential handling.", where: "4. Authentication and authorisation" },
  { name: "Request headers", use: "Authorization, Accept, Content-Type, Idempotency-Key and If-Match, with when each is required.", where: "5.1 Headers" },
  { name: "HTTP methods", use: "GET, POST, PUT, PATCH and DELETE with their use and typical success status.", where: "5.2 Resource naming and HTTP methods" },
  { name: "Path and query parameters", use: "How parameters identify, filter, sort and page resources.", where: "5.3 Parameters; 5.5 Filtering and sorting" },
  { name: "Pagination", use: "Cursor-based pagination with default and maximum page sizes.", where: "5.4 Pagination; 6. Response conventions" },
  { name: "Endpoint descriptions", use: "Five worked endpoints (list, retrieve, create, update, cancel) plus a blank block to copy.", where: "9. Endpoints" },
  { name: "Request body examples", use: "Field tables with type, required flag and validation, plus valid JSON request examples.", where: "9.3 and 9.4" },
  { name: "Response body examples", use: "JSON responses for list and create, with status codes and headers such as Location.", where: "9.1 and 9.3" },
  { name: "HTTP status codes", use: "13 status codes with their meaning and what the client should do.", where: "7.2 Status codes" },
  { name: "Error response format", use: "Problem Details (RFC 9457) with a request ID, field errors and a table of error types.", where: "7.1 Error format; 7.3 Error types" },
  { name: "Rate limits", use: "Limits, rate limit headers and how to handle 429 responses.", where: "8. Rate limits" },
  { name: "Versioning and deprecation", use: "Breaking vs non-breaking changes, deprecation notice, Deprecation and Sunset headers, changelog.", where: "13. Versioning, deprecation and changelog" },
  { name: "Webhook documentation", use: "Events table, example payload, delivery and retries, duplicates and signature verification.", where: "10. Webhooks" },
  { name: "Security considerations", use: "TLS, secret storage, least-privilege scopes, replay protection, personal data and security contact.", where: "12. Security considerations" },
  { name: "Example API workflows", use: "Step-by-step flows for placing and tracking an order and syncing new orders.", where: "11. Example workflows" },
];

export const EXTRAS = [
  "Document information table and contents list",
  "14. Glossary of API terms and 15. support details, including what to send in a support request",
  "A documentation review checklist at the end of the file",
  "How-to-use notes, including how to combine the document with an OpenAPI description",
];

export const STEPS = [
  { title: "Explain the API’s purpose", text: "Say what the API does and which problems it solves before any technical detail." },
  { title: "Identify the intended developers", text: "Internal teams, partners or the public each need different depth, examples and support routes." },
  { title: "Document base URLs and environments", text: "List sandbox and production URLs, what data each holds and how to move between them." },
  { title: "Explain authentication and authorisation", text: "Show how to obtain and send credentials, how long tokens last and which scopes each endpoint needs." },
  { title: "List each endpoint and HTTP method", text: "One block per endpoint, always in the same order, so developers know where to look." },
  { title: "Describe path, query and header parameters", text: "Give each parameter a type, whether it is required, allowed values and defaults." },
  { title: "Provide request examples", text: "Show a complete, copy-ready request, such as a curl command with a valid JSON body." },
  { title: "Document successful responses", text: "Show the status code, important headers and a realistic response body." },
  { title: "Explain errors and status codes", text: "Use one error format everywhere and say what the client should do for each status." },
  { title: "Document rate limits and pagination", text: "State the limits, the headers that report them and how to page through results." },
  { title: "Include integration examples", text: "Walk through common workflows that use several endpoints together." },
  { title: "Review and maintain the documentation", text: "Update it in the same change as the code, and record every change in a changelog." },
];

export const METHODS: string[][] = [
  ["GET", "Retrieve a resource or a list", "GET /orders/ord_456", "Safe and idempotent"],
  ["POST", "Create a resource or trigger an action", "POST /orders", "Not idempotent unless an idempotency key is used"],
  ["PUT", "Replace a resource completely", "PUT /customers/cus_123", "Idempotent"],
  ["PATCH", "Change some fields of a resource", "PATCH /orders/ord_456", "Not guaranteed idempotent"],
  ["DELETE", "Delete or cancel a resource", "DELETE /orders/ord_456", "Idempotent"],
];

export const ENDPOINT_EXAMPLE = `GET https://api.example.com/v1/customers/cus_123/orders?status=open&limit=10
Authorization: Bearer <access-token>
Accept: application/json`;

export const REQUEST_EXAMPLE = `{
  "customer_id": "cus_123",
  "lines": [
    { "sku": "ABC-1", "quantity": 2 }
  ],
  "delivery_date": "2026-12-15"
}`;

export const RESPONSE_EXAMPLE = `{
  "id": "ord_456",
  "status": "pending",
  "total": { "amount": 4998, "currency": "GBP" },
  "created_at": "2026-12-02T10:30:00Z"
}`;

export const ERROR_EXAMPLE = `{
  "type": "https://api.example.com/problems/validation-error",
  "title": "Validation failed",
  "status": 422,
  "detail": "One or more fields are invalid.",
  "errors": [
    { "field": "delivery_date", "message": "Must be a future date" }
  ]
}`;

export const FIELD_ROWS: string[][] = [
  ["customer_id", "string", "Yes", "Must be an existing customer on your account"],
  ["lines", "array of objects", "Yes", "Between 1 and 200 lines"],
  ["lines[].quantity", "integer", "Yes", "1–999"],
  ["delivery_date", "string (date)", "No", "Future date, format YYYY-MM-DD"],
];

export const AUTH_METHODS = [
  { term: "API keys:", text: "a long secret sent in a header. Simple for server-to-server use; document how keys are issued, rotated and revoked, and never put them in URLs." },
  { term: "Bearer tokens:", text: "short-lived access tokens sent as Authorization: Bearer <token>. Document how to obtain them and how long they last." },
  { term: "OAuth 2.0:", text: "where applicable, the client credentials flow for system-to-system access, or the authorisation code flow when users grant access to their data." },
  { term: "Token expiry and refresh:", text: "state the lifetime, what happens on expiry (usually 401) and how to renew or refresh." },
  { term: "Scopes and permissions:", text: "list each scope, what it allows and which endpoints require it." },
  { term: "HTTPS:", text: "require TLS for every request and webhook, and reject plain HTTP." },
  { term: "Credential handling:", text: "tell integrators to keep secrets in environment variables or a secrets manager, never in code, front-end apps or support tickets." },
];

export const STATUS_ROWS: string[][] = [
  ["200 OK", "Success", "The request succeeded and the body contains the result"],
  ["201 Created", "Success", "A resource was created; the Location header points to it"],
  ["204 No Content", "Success", "Succeeded with no body, e.g. after a delete"],
  ["400 Bad Request", "Client error", "The request is malformed, e.g. invalid JSON"],
  ["401 Unauthorized", "Client error", "Credentials are missing, invalid or expired"],
  ["403 Forbidden", "Client error", "Authenticated, but not permitted (e.g. missing scope)"],
  ["404 Not Found", "Client error", "The resource does not exist or is not visible to this client"],
  ["409 Conflict", "Client error", "The request conflicts with the current state, e.g. a duplicate"],
  ["422 Unprocessable Content", "Client error", "Well-formed, but fails validation rules"],
  ["429 Too Many Requests", "Client error", "Rate limit exceeded; wait for Retry-After"],
  ["500 Internal Server Error", "Server error", "Unexpected failure; retry with back-off and contact support if it persists"],
];

export const DOCS_VS_SPEC: string[][] = [
  ["Purpose", "Help developers understand and successfully use the API", "Describe the API’s interface precisely so tools and people can rely on it"],
  ["Human-readable guidance", "Central: getting started, concepts, workflows, troubleshooting", "Limited to descriptions attached to operations and fields"],
  ["Machine-readable definitions", "No", "Yes, in YAML or JSON (e.g., OpenAPI)"],
  ["Endpoint descriptions", "Explained with context and examples", "Listed exhaustively with every parameter"],
  ["Request and response schemas", "Field tables and representative examples", "Complete, formal schemas"],
  ["Validation and tooling", "Reviewed by people", "Used to generate reference docs, client SDKs, mock servers and contract tests"],
  ["Typical use", "Onboarding, integration guides, policies such as versioning and limits", "Reference generation, automated testing and code generation"],
];

export const PRACTICES = [
  "Keep documentation in the same repository as the code and update it in the same change.",
  "Use consistent, plural resource names and one naming style for fields.",
  "Mark every field as required or optional, with its type and validation rules.",
  "Test examples against the real API so they stay accurate and valid.",
  "Explain authentication with a complete, working example.",
  "Record every change in a changelog and say whether it is breaking.",
  "Mark deprecated endpoints and fields, with the removal date.",
  "State rate limits and the headers that report them.",
  "Show error examples, not just status codes.",
  "Review the documentation whenever API behaviour changes.",
];

export const AUDIENCES = [
  { who: "Backend and API developers", text: "Document what you build in a consistent structure, endpoint by endpoint." },
  { who: "Full-stack teams", text: "Give front-end and mobile developers a reliable contract to build against." },
  { who: "Software architects and technical leads", text: "Set conventions for errors, pagination, versioning and security across all APIs." },
  { who: "Integration engineers", text: "Describe how partners connect, authenticate and handle failures." },
  { who: "SaaS businesses", text: "Offer partners and customers public documentation that reduces support requests." },
  { who: "Enterprise IT teams", text: "Document internal APIs so other departments and suppliers can reuse them." },
  { who: "Businesses connecting third-party platforms", text: "Record how your systems exchange data with CRMs, accounting tools or marketplaces." },
];

export const USE_STEPS = [
  "Download the Markdown file (or the PDF to read and share).",
  "Copy it into your repository, for example as docs/api.md.",
  "Review the 15 sections and delete those that do not apply, such as webhooks.",
  "Replace the sample orders API with your own overview, base URLs and resources.",
  "Document each endpoint using the block in section 9, with scope, parameters and errors.",
  "Add accurate request and response examples and check that the JSON is valid.",
  "Complete authentication, error types, rate limits and versioning policy.",
  "Review the document with the developers who built the API and with someone new to it.",
  "Update the document and changelog whenever the API changes.",
];

export const FAQS: { q: string; a: string[] }[] = [
  { q: "What is an API documentation template?", a: ["It is a ready-made structure for documenting an API: overview, environments, authentication, conventions, endpoints, examples, errors, limits and change policy. Using one keeps documentation complete and consistent across endpoints and across APIs."] },
  { q: "What should API documentation include?", a: ["At minimum: what the API does, base URLs, how to authenticate, each endpoint with its method, parameters, request and response examples, status codes and errors, rate limits, versioning and a changelog. Webhooks, workflows and security guidance are valuable where they apply."] },
  { q: "How do I document a REST API?", a: ["Start with purpose and getting started, explain authentication, set out shared conventions such as pagination and errors, then document each endpoint in the same format with valid examples. Keep the documentation next to the code and update it with every change."] },
  { q: "What is the difference between API documentation and an API specification?", a: ["A specification is a precise, often machine-readable description of the interface: every path, parameter and schema. Documentation is written for people and adds context: how to get started, concepts, workflows, error handling and policies. Most teams need both."] },
  { q: "Should API documentation include request and response examples?", a: ["Yes. Examples are usually the first thing developers look for. Show a complete request and a realistic response for each endpoint, plus at least one error example, and test them against the real API so they stay correct."] },
  { q: "How should API authentication be documented?", a: ["Name the method, show a working example of obtaining and sending credentials (using placeholders, never real secrets), state how long tokens last and how to renew them, list the scopes each endpoint needs and explain how to rotate or revoke credentials."] },
  { q: "What is the difference between OpenAPI and API documentation?", a: ["OpenAPI is a widely used format for describing HTTP APIs in YAML or JSON. Tools can turn an OpenAPI description into reference pages, client libraries and tests. Written documentation, like this Markdown template, explains what the description cannot hold well. This template is not an OpenAPI file, but it is designed to sit alongside one."] },
  { q: "How often should API documentation be updated?", a: ["Every time the API’s behaviour changes, ideally in the same pull request as the code change. Add a changelog entry for each release and announce deprecations in advance."] },
];

export const RELATED = [
  { label: "REST API design guide", href: "/resources/guides/rest-api-design-guide", kind: "Guide" },
  { label: "API integration complexity checker", href: "/resources/free-tools/api-integration-checker", kind: "Free tool" },
  { label: "Software architecture document template", href: "/resources/templates/software-architecture-document-template", kind: "Template" },
  { label: "Software project scope document template", href: "/resources/templates/software-project-scope-document-template", kind: "Template" },
  { label: "PostgreSQL database design guide", href: "/resources/guides/postgresql-database-design", kind: "Guide" },
];

export const SERVICES = [
  { title: "Custom software development", href: "/services/software-development/custom-software-development" },
  { title: "Web application development", href: "/services/software-development/web-application-development" },
  { title: "Microservices architecture", href: "/services/software-development/microservices-architecture" },
  { title: "Database design", href: "/services/enterprise-cloud/database-design" },
  { title: "Node.js development", href: "/technologies/nodejs" },
  { title: "ERP and CRM development", href: "/services/enterprise-cloud/erp-crm-development" },
];
