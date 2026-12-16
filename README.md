<div align="center">
    <picture>
        <source media="(prefers-color-scheme: dark)" srcset="./assets/paid_light.svg" width=600>
        <source media="(prefers-color-scheme: light)" srcset="./assets/paid_dark.svg" width=600>
        <img alt="Fallback image description" src="./assets/paid_light.svg" width=600>
    </picture>
</div>

#

<div align="center">
    <a href="https://buildwithfern.com?utm_source=github&utm_medium=github&utm_campaign=readme&utm_source=https%3A%2F%2Fgithub.com%2FAgentPaid%2Fpaid-node">
        <img src="https://img.shields.io/badge/%F0%9F%8C%BF-Built%20with%20Fern-brightgreen" alt="fern shield">
    </a>
    <a href="https://www.npmjs.com/package/@paid-ai/paid-node">
        <img src="https://img.shields.io/npm/v/@paid-ai/paid-node" alt="npm shield">
    </a>
</div>

Paid is the all-in-one, drop-in Business Engine for AI Agents that handles your pricing, subscriptions, margins, billing, and renewals with just 5 lines of code.
The Paid TypeScript library provides convenient access to the Paid API from TypeScript.

> **Preview.** Version 3 is a beta for the new API at `api.paid.ai/v1`. It replaces 2.x's methods, so
> code written for 2.x needs changes. To stay on 2.x, install `@paid-ai/paid-node@2`.

## Documentation

See the full documentation at [docs.paid.ai](https://docs.paid.ai), and the [API reference](https://docs.paid.ai/api-reference).
Every method this SDK exposes is listed in [reference.md](./reference.md).

## Installation

```sh
npm install -s @paid-ai/paid-node@beta
```

## Usage

The client needs to be configured with your account's API key, which is available in the [Paid dashboard](https://app.paid.ai/settings/api-keys).

```typescript
import { PaidClient } from "@paid-ai/paid-node";

const client = new PaidClient({ token: "API_KEY" });

await client.customers.create({
    name: "name",
});
```

## API Version And Betas

Both are optional, and can be set on the client or on one request. Without `version`, your account's
pinned API version applies; the SDK never picks one for you. Accounts pinned to a version before
`2026-12-16` need to name that version to call the generally available endpoints without a beta.
Separate several betas with commas.

```typescript
const client = new PaidClient({
    token: "API_KEY",
    version: "2026-12-16",
    beta: "meters=v1,metrics=v1",
});

await client.customers.create({ name: "name" }, { version: "2026-12-16" });
```

## Request And Response Types

The SDK exports all request and response types as TypeScript interfaces. Simply import them with the
following namespace:

```typescript
import { Paid } from "@paid-ai/paid-node";

const request: Paid.CreateCustomerRequest = {
    ...
};
```

## Exception Handling

When the API returns a non-success status code (4xx or 5xx response), a subclass of the following error
will be thrown.

```typescript
import { PaidError } from "@paid-ai/paid-node";

try {
    await client.customers.create(...);
} catch (err) {
    if (err instanceof PaidError) {
        console.log(err.statusCode);
        console.log(err.message);
        console.log(err.body);
        console.log(err.rawResponse);
    }
}
```

## Sending Events

An event is one thing your agent did for a customer, such as sending an email or running a workflow.
Meters and usage prices select events by `eventName`. `customer` and `product` each take a Paid ID or
your external ID. `dedupeKey` makes a resend safe: an event whose key was already used is not stored again.

```typescript
const event = await client.events.create({
    eventName: "email_sent",
    customer: "<your_external_customer_id>",
    product: "<your_external_product_id>",
    dedupeKey: "email_sent_msg_8f3a2c",
    payload: { recipients: 3 }, // optional
    timestamp: "2026-01-31T23:00:00Z", // optional, defaults to now
});

console.log(event.id, event.duplicate);
```

Send up to 500 at once with `client.events.createBatch({ events: [...] })`.

## Manual Cost Tracking

The new API does not take manually reported costs yet. Keep using `client.costs` in 2.x for those.

## Advanced

### Additional Headers

If you would like to send additional headers as part of the request, use the `headers` request option.

```typescript
const response = await client.customers.create(..., {
    headers: {
        'X-Custom-Header': 'custom value'
    }
});
```

### Retries

The SDK is instrumented with automatic retries with exponential backoff. A request will be retried as long
as the request is deemed retryable and the number of retry attempts has not grown larger than the configured
retry limit (default: 2).

A request is deemed retryable when any of the following HTTP status codes is returned:

- [408](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/408) (Timeout)
- [429](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/429) (Too Many Requests)
- [5XX](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/500) (Internal Server Errors)

Use the `maxRetries` request option to configure this behavior.

```typescript
const response = await client.customers.create(..., {
    maxRetries: 0 // override maxRetries at the request level
});
```

### Timeouts

The SDK defaults to a 60 second timeout. Use the `timeoutInSeconds` option to configure this behavior.

```typescript
const response = await client.customers.create(..., {
    timeoutInSeconds: 30 // override timeout to 30s
});
```

### Aborting Requests

The SDK allows users to abort requests at any point by passing in an abort signal.

```typescript
const controller = new AbortController();
const response = await client.customers.create(..., {
    abortSignal: controller.signal
});
controller.abort(); // aborts the request
```

### Access Raw Response Data

The SDK provides access to raw response data, including headers, through the `.withRawResponse()` method.
The `.withRawResponse()` method returns a promise that results to an object with a `data` and a `rawResponse` property.

```typescript
const { data, rawResponse } = await client.customers.create(...).withRawResponse();

console.log(data);
console.log(rawResponse.headers['X-My-Header']);
```

### Runtime Compatibility

The SDK uses the global `fetch` client and works in the following runtimes:

- Node.js 18+
- Vercel
- Cloudflare Workers
- Deno v1.25+
- Bun 1.0+
- React Native

## Contributing

While we value open-source contributions to this SDK, this library is generated programmatically.
Additions made directly to this library would have to be moved over to our generation code,
otherwise they would be overwritten upon the next generated release. Feel free to open a PR as
a proof of concept, but know that we will not be able to merge it as-is. We suggest opening
an issue first to discuss with us!

On the other hand, contributions to the README are always very welcome!
