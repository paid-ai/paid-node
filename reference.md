# Reference
## betas
<details><summary><code>client.betas.<a href="/src/api/resources/betas/client/Client.ts">list</a>() -> Paid.BetaList</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Lists the betas this account can use: private betas it is enrolled in, every public beta, and any beta that became GA in a later version than the one this request uses, which still needs its header on this version. Enrollment is set separately for sandbox and live accounts. Opt a request in by sending the `header` value in `Paid-Beta`.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.betas.list();

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**requestOptions:** `Betas.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## ApiVersion
<details><summary><code>client.apiVersion.<a href="/src/api/resources/apiVersion/client/Client.ts">get</a>() -> Paid.ApiVersionState</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns the version this account is pinned to, the latest version, and whether the last upgrade can still be rolled back.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.apiVersion.get();

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**requestOptions:** `ApiVersion.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.apiVersion.<a href="/src/api/resources/apiVersion/client/Client.ts">update</a>({ ...params }) -> Paid.ApiVersionState</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Upgrades the account's pinned version, or rolls it back to the version it replaced within 72 hours of the upgrade. Test a version on a single request with the `Paid-Version` header before changing the pin. Requires a full-access key.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.apiVersion.update({
    version: "2026-11-01"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.UpdateApiVersionRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ApiVersion.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## customers
<details><summary><code>client.customers.<a href="/src/api/resources/customers/client/Client.ts">list</a>({ ...params }) -> core.Page<Paid.Customer></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Lists customers newest first. Archived customers are left out unless `includeArchived` is `true`.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const response = await client.customers.list();
for await (const item of response) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.customers.list();
while (page.hasNextPage()) {
    page = page.getNextPage();
}

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.ListCustomersRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Customers.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.customers.<a href="/src/api/resources/customers/client/Client.ts">create</a>({ ...params }) -> Paid.Customer</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Creates a customer to bill. An `externalId` that a customer already holds, whatever created it, or that is an alias or unit ID, is `resource_exists`; the error's `existingId` is the `cus_` ID of the customer that holds it, as its own ID, an alias, a unit ID or an ID its usage named, so you can update or use it instead.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.customers.create({
    name: "Northwind Traders"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.CreateCustomerRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Customers.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.customers.<a href="/src/api/resources/customers/client/Client.ts">search</a>({ ...params }) -> core.Page<Paid.Customer></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Finds customers by conditions on their fields, such as part of a `name`, `email` or `externalId`, with `or` groups, and returns them as the list does: a page, newest first. Every entry of `filters` must hold. Archived customers are left out unless `includeArchived` is `true`. A read, sent as a POST because the conditions are a structured body: it creates nothing and is safe to retry. Use `customers.list` when a list filter is all you need.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const response = await client.customers.search({
    filters: [{
            field: "createdAt",
            op: "gte",
            values: ["2026-01-01T00:00:00Z"]
        }, {
            or: [{
                    field: "name",
                    op: "contains",
                    values: ["northwind"]
                }, {
                    field: "email",
                    op: "contains",
                    values: ["northwind"]
                }, {
                    field: "externalId",
                    op: "eq",
                    values: ["northwind"]
                }]
        }],
    limit: 20
});
for await (const item of response) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.customers.search({
    filters: [{
            field: "createdAt",
            op: "gte",
            values: ["2026-01-01T00:00:00Z"]
        }, {
            or: [{
                    field: "name",
                    op: "contains",
                    values: ["northwind"]
                }, {
                    field: "email",
                    op: "contains",
                    values: ["northwind"]
                }, {
                    field: "externalId",
                    op: "eq",
                    values: ["northwind"]
                }]
        }],
    limit: 20
});
while (page.hasNextPage()) {
    page = page.getNextPage();
}

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.SearchCustomersRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Customers.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.customers.<a href="/src/api/resources/customers/client/Client.ts">retrieve</a>({ ...params }) -> Paid.Customer</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns one customer, archived or not. `{customer}` takes the customer's `cus_` ID, your `externalId`, or one of its aliases. A value starting `cus_` is tried as a Paid ID first.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.customers.retrieve({
    customer: "cus_8HqL2xT"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.RetrieveCustomersRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Customers.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.customers.<a href="/src/api/resources/customers/client/Client.ts">update</a>({ ...params }) -> Paid.Customer</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Changes only the fields sent. Send null to clear an optional field. `{customer}` takes the customer's `cus_` ID, your `externalId`, or one of its aliases. A value starting `cus_` is tried as a Paid ID first.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.customers.update({
    customer: "cus_8HqL2xT"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.UpdateCustomerRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Customers.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.customers.<a href="/src/api/resources/customers/client/Client.ts">archive</a>({ ...params }) -> Paid.Customer</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Archives the customer. It stays readable and on its invoices, cannot be put on new orders, and keeps its `externalId` reserved. Fails while the customer has an activating, active or paused order. Archiving an archived customer changes nothing. `{customer}` takes the customer's `cus_` ID, your `externalId`, or one of its aliases. A value starting `cus_` is tried as a Paid ID first.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.customers.archive({
    customer: "cus_8HqL2xT"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.ArchiveCustomersRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Customers.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## CustomerUnits
<details><summary><code>client.customerUnits.<a href="/src/api/resources/customerUnits/client/Client.ts">list</a>({ ...params }) -> core.Page<Paid.CustomerUnit></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Lists the customer's units, newest first, the root included. Archived units are left out unless `includeArchived` is `true`. `parent` limits the list to that unit's direct children and `kind` to one level label. `{customer}` takes the customer's `cus_` ID, your `externalId`, or one of its aliases. `{unit}` takes the unit's `cu_` ID or your unit `externalId`, resolved within that customer; a value starting `cu_` is tried as a Paid ID first.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const response = await client.customerUnits.list({
    customer: "cus_4Lp9Hd",
    kind: "environment",
    parent: "litigation"
});
for await (const item of response) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.customerUnits.list({
    customer: "cus_4Lp9Hd",
    kind: "environment",
    parent: "litigation"
});
while (page.hasNextPage()) {
    page = page.getNextPage();
}

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.ListCustomerUnitsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `CustomerUnits.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.customerUnits.<a href="/src/api/resources/customerUnits/client/Client.ts">create</a>({ ...params }) -> Paid.CustomerUnit</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Creates a unit (a team, department, workspace or environment) under an active unit of the same customer, named in `parent`. A customer created with an `externalId` already has its root; creating a root while the customer has an active one is `root_unit_exists`, so use the root as the `parent`. The `externalId` must be unique across the account, ignoring case, among unit IDs, customer external IDs and aliases; only the root may share its customer's `externalId`. Units nest at most 16 levels deep, the root included. `billable: false` makes the unit and everything under it non-billable, and needs non-billable units enabled on your account. A customer billed per seat can't have units. `{customer}` takes the customer's `cus_` ID, your `externalId`, or one of its aliases. `{unit}` takes the unit's `cu_` ID or your unit `externalId`, resolved within that customer; a value starting `cu_` is tried as a Paid ID first.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.customerUnits.create({
    customer: "cus_4Lp9Hd",
    externalId: "halberd-sandbox",
    name: "Sandbox"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.CreateCustomerUnitRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `CustomerUnits.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.customerUnits.<a href="/src/api/resources/customerUnits/client/Client.ts">retrieve</a>({ ...params }) -> Paid.CustomerUnit</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns one unit, archived or not. `effectiveBillable` is `false` when the unit or any unit above it has `billable: false`. `{customer}` takes the customer's `cus_` ID, your `externalId`, or one of its aliases. `{unit}` takes the unit's `cu_` ID or your unit `externalId`, resolved within that customer; a value starting `cu_` is tried as a Paid ID first.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.customerUnits.retrieve({
    customer: "cus_4Lp9Hd",
    unit: "litigation"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.RetrieveCustomerUnitsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `CustomerUnits.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.customerUnits.<a href="/src/api/resources/customerUnits/client/Client.ts">update</a>({ ...params }) -> Paid.CustomerUnit</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Changes only the fields sent; `externalId` can't be changed, and an archived unit can't be changed. Changing `parent` moves the unit with everything under it, and fails for the root or a move under the unit's own subtree; the unit's spend in the running period moves with it toward its new ancestors' spending limits. A change to `billable` applies to usage received afterwards, the root is always billable, and `billable: false` needs non-billable units enabled on your account. `metadata` replaces the whole map, so send every key to keep; it is refused for a unit whose saved metadata holds values other than strings, which a replace would lose. An update that changes nothing returns the unit as it is. `{customer}` takes the customer's `cus_` ID, your `externalId`, or one of its aliases. `{unit}` takes the unit's `cu_` ID or your unit `externalId`, resolved within that customer; a value starting `cu_` is tried as a Paid ID first.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.customerUnits.update({
    customer: "cus_4Lp9Hd",
    unit: "litigation"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.UpdateCustomerUnitRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `CustomerUnits.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.customerUnits.<a href="/src/api/resources/customerUnits/client/Client.ts">archive</a>({ ...params }) -> Paid.CustomerUnit</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Archives the unit. It stays readable and in reports, usage sent to it still lands on it, and its `externalId` stays reserved. Fails while the unit has active units under it (`has_active_children`) or an active spend cap (`has_active_cap`). Archiving an archived unit is `status_conflict`; a retry with the same `Idempotency-Key` replays the first archive's response instead. The root can't be archived (`root_unit_not_archivable`). `{customer}` takes the customer's `cus_` ID, your `externalId`, or one of its aliases. `{unit}` takes the unit's `cu_` ID or your unit `externalId`, resolved within that customer; a value starting `cu_` is tried as a Paid ID first.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.customerUnits.archive({
    customer: "cus_4Lp9Hd",
    unit: "litigation"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.ArchiveCustomerUnitsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `CustomerUnits.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## CustomerAliases
<details><summary><code>client.customerAliases.<a href="/src/api/resources/customerAliases/client/Client.ts">list</a>({ ...params }) -> core.Page<Paid.CustomerAlias></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Lists the customer's aliases, newest first, including those for its units and those Paid made. Archived aliases are left out unless `includeArchived` is `true`. `customerUnit` limits the list to one unit's aliases (the root's include the whole customer's), and `source` to one label. `{customer}` takes the customer's `cus_` ID, your `externalId`, or one of its aliases. `{alias}` takes the alias's `als_` ID or its `value`, URL-encoded and matched ignoring letter case, within that customer; a value starting `als_` is tried as a Paid ID first.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const response = await client.customerAliases.list({
    customer: "cus_Ac3mE9",
    customerUnit: "qa",
    source: "platform"
});
for await (const item of response) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.customerAliases.list({
    customer: "cus_Ac3mE9",
    customerUnit: "qa",
    source: "platform"
});
while (page.hasNextPage()) {
    page = page.getNextPage();
}

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.ListCustomerAliasesRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `CustomerAliases.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.customerAliases.<a href="/src/api/resources/customerAliases/client/Client.ts">create</a>({ ...params }) -> Paid.CustomerAlias</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Adds another of your IDs for the customer, or for one of its active units when `customerUnit` is set; usage sent under the `value` then lands on it, and the `value` names the customer anywhere the Date Versioned API accepts one. The `value` must be unique across the account, ignoring case, among aliases, customer external IDs and unit IDs (`resource_exists`). It can't contain `/`, `\`, `?`, `#`, `%` or a control character, start or end with a space, or start with `als_`. Signals already held under the value are released to the customer. `{customer}` takes the customer's `cus_` ID, your `externalId`, or one of its aliases. `{alias}` takes the alias's `als_` ID or its `value`, URL-encoded and matched ignoring letter case, within that customer; a value starting `als_` is tried as a Paid ID first.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.customerAliases.create({
    customer: "cus_Ac3mE9",
    value: "ws_acme_prod"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.CreateCustomerAliasRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `CustomerAliases.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.customerAliases.<a href="/src/api/resources/customerAliases/client/Client.ts">retrieve</a>({ ...params }) -> Paid.CustomerAlias</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns one alias, archived or not. `{customer}` takes the customer's `cus_` ID, your `externalId`, or one of its aliases. `{alias}` takes the alias's `als_` ID or its `value`, URL-encoded and matched ignoring letter case, within that customer; a value starting `als_` is tried as a Paid ID first.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.customerAliases.retrieve({
    customer: "cus_Ac3mE9",
    alias: "ws_acme_prod"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.RetrieveCustomerAliasesRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `CustomerAliases.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.customerAliases.<a href="/src/api/resources/customerAliases/client/Client.ts">delete</a>({ ...params }) -> Paid.DeletedResource</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Permanently deletes an alias no usage was ever sent under, and frees its `value`. Paid checks the usage it recorded and the signals it holds at the moment of the call, so it doesn't wait for `used`, which can be behind: once usage has been sent under the alias it can't be deleted (`resource_in_use`), and `firstUsedAt` is recorded; archive it instead. An alias with `systemManaged: true` can't be changed (`alias_system_managed`). `{customer}` takes the customer's `cus_` ID, your `externalId`, or one of its aliases. `{alias}` takes the alias's `als_` ID or its `value`, URL-encoded and matched ignoring letter case, within that customer; a value starting `als_` is tried as a Paid ID first.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.customerAliases.delete({
    customer: "cus_Ac3mE9",
    alias: "ws_acme_prod"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.DeleteCustomerAliasesRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `CustomerAliases.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.customerAliases.<a href="/src/api/resources/customerAliases/client/Client.ts">update</a>({ ...params }) -> Paid.CustomerAlias</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Changes only the fields sent, `source` and `metadata`; `value`, `customer` and `customerUnit` never change. `metadata` replaces the whole map. An update that changes nothing returns the alias as it is. An alias with `systemManaged: true` can't be changed (`alias_system_managed`). `{customer}` takes the customer's `cus_` ID, your `externalId`, or one of its aliases. `{alias}` takes the alias's `als_` ID or its `value`, URL-encoded and matched ignoring letter case, within that customer; a value starting `als_` is tried as a Paid ID first.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.customerAliases.update({
    customer: "cus_Ac3mE9",
    alias: "ws_acme_prod"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.UpdateCustomerAliasRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `CustomerAliases.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.customerAliases.<a href="/src/api/resources/customerAliases/client/Client.ts">archive</a>({ ...params }) -> Paid.CustomerAlias</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Labels the alias archived and leaves it out of the default list. Archiving doesn't stop the alias: it still names the customer, and usage sent under it still lands there, so usage sent late or backfilled is never lost. Use it for an alias you've stopped sending under; a used alias can't be deleted. Archiving an archived alias is `status_conflict`. An alias with `systemManaged: true` can't be changed (`alias_system_managed`). `{customer}` takes the customer's `cus_` ID, your `externalId`, or one of its aliases. `{alias}` takes the alias's `als_` ID or its `value`, URL-encoded and matched ignoring letter case, within that customer; a value starting `als_` is tried as a Paid ID first.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.customerAliases.archive({
    customer: "cus_Ac3mE9",
    alias: "ws_acme_prod"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.ArchiveCustomerAliasesRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `CustomerAliases.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.customerAliases.<a href="/src/api/resources/customerAliases/client/Client.ts">unarchive</a>({ ...params }) -> Paid.CustomerAlias</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Removes the archived label, so the alias is in the default list again. Unarchiving an alias that isn't archived is `status_conflict`. An alias with `systemManaged: true` can't be changed (`alias_system_managed`). `{customer}` takes the customer's `cus_` ID, your `externalId`, or one of its aliases. `{alias}` takes the alias's `als_` ID or its `value`, URL-encoded and matched ignoring letter case, within that customer; a value starting `als_` is tried as a Paid ID first.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.customerAliases.unarchive({
    customer: "cus_Ac3mE9",
    alias: "ws_acme_prod"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.UnarchiveCustomerAliasesRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `CustomerAliases.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## contacts
<details><summary><code>client.contacts.<a href="/src/api/resources/contacts/client/Client.ts">list</a>({ ...params }) -> core.Page<Paid.Contact></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Lists contacts, newest first. Filter by `customer`, `roles` or `email`; archived contacts are left out unless `includeArchived=true`.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const response = await client.contacts.list();
for await (const item of response) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.contacts.list();
while (page.hasNextPage()) {
    page = page.getNextPage();
}

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.ListContactsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Contacts.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.contacts.<a href="/src/api/resources/contacts/client/Client.ts">create</a>({ ...params }) -> Paid.Contact</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Adds a person who receives a customer's invoices or billing alerts. `customer` takes the `cus_` ID, your `externalId` or an alias; an archived customer is refused with `resource_archived`. An `externalId` already held by another contact, archived ones included, returns 409 `resource_exists`.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.contacts.create({
    customer: "cus_8HqL2xT",
    email: "ap@northwind.example"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.CreateContactRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Contacts.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.contacts.<a href="/src/api/resources/contacts/client/Client.ts">retrieve</a>({ ...params }) -> Paid.Contact</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Retrieves a contact. `{contact}` takes the contact's `con_` ID or your `externalId`. A value starting `con_` is tried as a Paid ID first.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.contacts.retrieve({
    contact: "con_4Ld8Qe"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.RetrieveContactsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Contacts.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.contacts.<a href="/src/api/resources/contacts/client/Client.ts">update</a>({ ...params }) -> Paid.Contact</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Changes only the fields sent. `customer` can change only while no order or invoice names the contact (400 `resource_in_use`). An archived contact can't be changed (400 `resource_archived`). `{contact}` takes the contact's `con_` ID or your `externalId`. A value starting `con_` is tried as a Paid ID first.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.contacts.update({
    contact: "con_4Ld8Qe"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.UpdateContactRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Contacts.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.contacts.<a href="/src/api/resources/contacts/client/Client.ts">archive</a>({ ...params }) -> Paid.Contact</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Archives a contact. It stays on the orders and invoices that name it but receives nothing more, and can't be added to new ones (`resource_archived`). An order or invoice whose named contacts are all archived sends to its customer's default recipients instead. Archiving an archived contact returns it unchanged. `{contact}` takes the contact's `con_` ID or your `externalId`. A value starting `con_` is tried as a Paid ID first.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.contacts.archive({
    contact: "con_4Ld8Qe"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.ArchiveContactsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Contacts.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## invoices
<details><summary><code>client.invoices.<a href="/src/api/resources/invoices/client/Client.ts">list</a>({ ...params }) -> core.Page<Paid.Invoice></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Lists invoices, newest first.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const response = await client.invoices.list({
    currency: "usd",
    customer: "cus_W4bT3c"
});
for await (const item of response) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.invoices.list({
    currency: "usd",
    customer: "cus_W4bT3c"
});
while (page.hasNextPage()) {
    page = page.getNextPage();
}

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.ListInvoicesRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Invoices.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.invoices.<a href="/src/api/resources/invoices/client/Client.ts">create</a>({ ...params }) -> Paid.Invoice</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Creates a manual invoice as a `draft`, for a charge outside any order. Order invoices come from their order and can't be created.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.invoices.create({
    currency: "usd",
    customer: "cus_W4bT3c",
    lines: [{
            description: "Onboarding workshop (2 days)",
            quantity: "2",
            unitAmount: "225000"
        }]
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.CreateInvoiceRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Invoices.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.invoices.<a href="/src/api/resources/invoices/client/Client.ts">search</a>({ ...params }) -> core.Page<Paid.Invoice></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Finds invoices by conditions on their fields, including the billed customer's current `name` and `email`, a comparison on `amounts.total` or `amounts.remaining`, and `or` groups, and returns them as the list does: a page, newest first. Every entry of `filters` must hold. A customer-scoped key finds only its own customer's invoices, whatever the filters say. A read, sent as a POST because the conditions are a structured body: it creates nothing and is safe to retry. Use `invoices.list` when a list filter is all you need.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const response = await client.invoices.search({
    filters: [{
            field: "status",
            op: "eq",
            values: ["finalized"]
        }, {
            field: "amounts.total",
            op: "gte",
            values: ["100000"]
        }, {
            or: [{
                    field: "customer.name",
                    op: "contains",
                    values: ["northwind"]
                }, {
                    field: "customer.email",
                    op: "contains",
                    values: ["northwind"]
                }]
        }],
    limit: 20
});
for await (const item of response) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.invoices.search({
    filters: [{
            field: "status",
            op: "eq",
            values: ["finalized"]
        }, {
            field: "amounts.total",
            op: "gte",
            values: ["100000"]
        }, {
            or: [{
                    field: "customer.name",
                    op: "contains",
                    values: ["northwind"]
                }, {
                    field: "customer.email",
                    op: "contains",
                    values: ["northwind"]
                }]
        }],
    limit: 20
});
while (page.hasNextPage()) {
    page = page.getNextPage();
}

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.SearchInvoicesRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Invoices.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.invoices.<a href="/src/api/resources/invoices/client/Client.ts">preview</a>({ ...params }) -> Paid.InvoicePreview</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns what the order's next invoice would be right now, with its lines inline. Nothing is stored. The order must be active or paused. Rate card fees are previewed when rate card billing is enabled for the seller account. A rate card fee priced in a credit currency is billed only as money overage for usage past the customer's credit grants, so its preview shows only that overage line, or no line when the grants cover the usage; credit balances are not invoice lines. Money calculation, usageLine, asOf and usageNotIncluded fields also require the seller org’s completed usage line identity backfill in addition to Paid-Beta: invoices=v1 and enrollment; they are omitted until then.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.invoices.preview({
    order: "ord_5Kp2Wz"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.PreviewInvoicesRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Invoices.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.invoices.<a href="/src/api/resources/invoices/client/Client.ts">previewFromUsage</a>({ ...params }) -> Paid.InvoicePreviewList</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Prices the usage you send on a draft order, with the draft's negotiated pricing, and returns every invoice the order would issue from its activation until its first billing period's usage is billed, in issue order. They are the invoices billing would build if the order were activated and the same usage recorded: a fee billed in advance is on the invoice issued when it starts, and usage is on the one issued when its period closes, beside any fee due that day. Usage lines carry the same rate card details and discount rows as an issued invoice's. Nothing is stored and no usage is recorded: a read sent as a POST, safe to retry. The order must be a draft; for an active or paused order, `invoices.preview` previews the next invoice from recorded usage. A reading on a rate card priced in credits is refused.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.invoices.previewFromUsage({
    order: "ord_5Kp2Wz",
    usage: [{
            at: "2024-01-15T09:30:00Z",
            quantity: "1200000",
            rate: "lite",
            rateCard: "search"
        }]
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.PreviewInvoiceFromUsageRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Invoices.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.invoices.<a href="/src/api/resources/invoices/client/Client.ts">listLineages</a>({ ...params }) -> core.Page<Paid.InvoiceLineageLine></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Lists invoice lines across issued and draft invoices, oldest first, each the invoice line `GET /v1/invoices/{invoice}/lines` returns with its `invoice`, `customer` and `order`. Each line says what it is made of: `calculation` how it was priced, `usageLine` the usage it bills, and `adjusts` when it is late or voided usage for an earlier, already invoiced period. Filter by `invoice`, `customer` or `order` (one is required), and by the days a line pays for: `startsAt` and `endsAt`, midnights in the account's billing timezone (else 400 `misaligned_range`), select lines whose `servicePeriod.startsAt` is in the window, and are required unless `invoice` is set. A 403 `beta_not_enabled` means the account's usage line identities or service days are still being backfilled.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const response = await client.invoices.listLineages({
    customer: "cus_W4bT3c"
});
for await (const item of response) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.invoices.listLineages({
    customer: "cus_W4bT3c"
});
while (page.hasNextPage()) {
    page = page.getNextPage();
}

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.ListLineagesInvoicesRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Invoices.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.invoices.<a href="/src/api/resources/invoices/client/Client.ts">retrieve</a>({ ...params }) -> Paid.Invoice</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns one invoice. `{invoice}` takes the invoice's `inv_` ID.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.invoices.retrieve({
    invoice: "invoice"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.RetrieveInvoicesRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Invoices.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.invoices.<a href="/src/api/resources/invoices/client/Client.ts">update</a>({ ...params }) -> Paid.Invoice</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Changes `metadata` and `billingContacts` in any status; `dueAt` and `purchaseOrderNumber` on drafts; `paymentTerms` and `lines` on manual drafts. Order drafts' lines change only through `regenerate`. `{invoice}` takes the invoice's `inv_` ID.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.invoices.update({
    invoice: "invoice"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.UpdateInvoiceRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Invoices.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.invoices.<a href="/src/api/resources/invoices/client/Client.ts">listLines</a>({ ...params }) -> core.Page<Paid.InvoiceLine></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Lists an invoice's lines in the order it prints them. Calculation and usageLine fields and the usageLine filter also require the seller org’s completed usage line identity backfill in addition to Paid-Beta: invoices=v1 and enrollment. Until then, the fields are omitted and the usageLine filter returns 400 invalid_request. When rate card details are enabled for the account, those lines show the rate, version, unit price and discounts recorded when they were billed. `{invoice}` takes the invoice's `inv_` ID.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const response = await client.invoices.listLines({
    invoice: "invoice"
});
for await (const item of response) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.invoices.listLines({
    invoice: "invoice"
});
while (page.hasNextPage()) {
    page = page.getNextPage();
}

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.ListLinesInvoicesRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Invoices.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.invoices.<a href="/src/api/resources/invoices/client/Client.ts">finalize</a>({ ...params }) -> Paid.Invoice</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Issues a draft: assigns its legal `number`, stamps `issuedAt`, re-stamps `dueAt` and commits tax. Irreversible. If the customer has a default card and the account charges through Paid, the card is charged. `{invoice}` takes the invoice's `inv_` ID.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.invoices.finalize({
    invoice: "invoice"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.FinalizeInvoiceRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Invoices.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.invoices.<a href="/src/api/resources/invoices/client/Client.ts">send</a>({ ...params }) -> Paid.Invoice</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Emails a finalized invoice to `to` when given, otherwise to its active `billingContacts`, or the customer's billing contacts when it names none, and sets `sentAt`. With no one to send to, it's 400 `no_recipients`. Can be repeated. `{invoice}` takes the invoice's `inv_` ID.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.invoices.send({
    invoice: "invoice"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.SendInvoiceRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Invoices.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.invoices.<a href="/src/api/resources/invoices/client/Client.ts">pay</a>({ ...params }) -> Paid.Invoice</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Charges what a finalized or uncollectible invoice still owes to a saved card through the account's payment processor. Returns the invoice once the charge succeeds or while it's processing; a declined charge or one needing the buyer's 3-D Secure step is a 402. `{invoice}` takes the invoice's `inv_` ID.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.invoices.pay({
    invoice: "invoice"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.PayInvoiceRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Invoices.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.invoices.<a href="/src/api/resources/invoices/client/Client.ts">void</a>({ ...params }) -> Paid.Invoice</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Voids an invoice and undoes what it caused: the order's billing rewinds so the next run rebuilds the period. Final. Refused once anything was paid: issue a credit note instead. `{invoice}` takes the invoice's `inv_` ID.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.invoices.void({
    invoice: "invoice"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.VoidInvoicesRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Invoices.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.invoices.<a href="/src/api/resources/invoices/client/Client.ts">markUncollectible</a>({ ...params }) -> Paid.Invoice</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Writes off a finalized invoice that still owes something: it stops counting as overdue and dunning stops. A payment recorded later still applies. `{invoice}` takes the invoice's `inv_` ID.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.invoices.markUncollectible({
    invoice: "invoice"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.MarkUncollectibleInvoicesRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Invoices.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.invoices.<a href="/src/api/resources/invoices/client/Client.ts">regenerate</a>({ ...params }) -> Paid.Invoice</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Rebuilds an order draft's lines from the order as it is now and recalculates tax, keeping the `inv_` ID. `{invoice}` takes the invoice's `inv_` ID.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.invoices.regenerate({
    invoice: "invoice"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.RegenerateInvoicesRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Invoices.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## orders
<details><summary><code>client.orders.<a href="/src/api/resources/orders/client/Client.ts">list</a>({ ...params }) -> core.Page<Paid.Order></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Lists orders newest first, each with all its lines, ended ones included. Filter by `customer`, `status`, `externalId`, `startsAt[gte]` or `endsAt[lt]`. Ended orders are included unless `includeEnded` is `false`.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const response = await client.orders.list();
for await (const item of response) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.orders.list();
while (page.hasNextPage()) {
    page = page.getNextPage();
}

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.ListOrdersRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Orders.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.orders.<a href="/src/api/resources/orders/client/Client.ts">create</a>({ ...params }) -> Paid.Order</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Creates a draft order and attaches the version in effect at each line's start. An `invoiceSettings` setting left out takes the account's; `includeVirtualBankAccount` needs virtual bank accounts enabled for the account (403 `feature_not_enabled` otherwise, 500 `api_error` when Paid can't check), and the order returned shows it only when they are. The order is returned as a `draft`, with `activatedAt` null, and bills nothing until `activate` is called. The customer who pays (the customer's `parent`, else the customer) needs a complete billing address, which its `addressComplete` tells; without one the order is refused with `billing_address_missing`. Send an Idempotency-Key to create the order and retry if billing cannot confirm the result.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.orders.create({
    currency: "usd",
    customer: "customer",
    lines: [{
            type: "price",
            price: {
                price: "price"
            }
        }],
    startsAt: "2024-01-15T09:30:00Z"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.CreateRateCardOrderRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Orders.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.orders.<a href="/src/api/resources/orders/client/Client.ts">search</a>({ ...params }) -> core.Page<Paid.Order></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Finds orders by conditions on their fields, such as `status`, part of the customer's name or email, a date range or a metadata value, with `or` groups, and returns them as the list does: a page, newest first, each with all its lines. Every entry of `filters` must hold. A read, sent as a POST because the conditions are a structured body: it creates nothing and is safe to retry. Use `orders.list` when a list filter is all you need.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const response = await client.orders.search({
    filters: [{
            field: "status",
            op: "eq",
            values: ["active"]
        }, {
            field: "currency",
            op: "eq",
            values: ["usd"]
        }, {
            or: [{
                    field: "customer.name",
                    op: "contains",
                    values: ["northwind"]
                }, {
                    field: "customer.email",
                    op: "contains",
                    values: ["northwind"]
                }]
        }],
    limit: 20
});
for await (const item of response) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.orders.search({
    filters: [{
            field: "status",
            op: "eq",
            values: ["active"]
        }, {
            field: "currency",
            op: "eq",
            values: ["usd"]
        }, {
            or: [{
                    field: "customer.name",
                    op: "contains",
                    values: ["northwind"]
                }, {
                    field: "customer.email",
                    op: "contains",
                    values: ["northwind"]
                }]
        }],
    limit: 20
});
while (page.hasNextPage()) {
    page = page.getNextPage();
}

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.SearchOrdersRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Orders.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.orders.<a href="/src/api/resources/orders/client/Client.ts">retrieve</a>({ ...params }) -> Paid.Order</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns one order in any status, with all its lines, ended ones included. `{order}` takes the order's `ord_` ID.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.orders.retrieve({
    order: "order"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.RetrieveOrdersRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Orders.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.orders.<a href="/src/api/resources/orders/client/Client.ts">delete</a>({ ...params }) -> Paid.DeletedResource</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Permanently deletes a draft order and its lines, with or without a rate card line. A rate card line's link to its card's version is removed; the rate card and its versions are kept. Deleting an order that isn't a `draft` is `status_conflict`, and a draft that an invoice of any status names, or an invoice line names through one of its lines, is `resource_in_use`, so an invoice never loses its order. So is a draft with a rate card line whose version changes after its first, which a failed delete couldn't restore. A rate card draft on an account without rate cards is `invalid_request`. When billing doesn't confirm it released the draft's credits and rate card lines, nothing is deleted and the answer is `billing_unavailable`; retry the delete. While another change to the order is in progress it is `order_locked`. `{order}` takes the order's `ord_` ID.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.orders.delete({
    order: "order"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.DeleteOrdersRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Orders.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.orders.<a href="/src/api/resources/orders/client/Client.ts">update</a>({ ...params }) -> Paid.Order</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Changes an order's `name`, `externalId`, `metadata`, `purchaseOrderNumber`, `paymentTerms`, `billTo`, `billingContacts` or `invoiceSettings`, in any status; a field left out keeps its value, and `null` clears a nullable one; for `invoiceSettings.autoFinalize` and `autoSend` it follows the account's setting again, and `invoiceSettings.includePaymentInstructions`, `includePaymentLink` and `includeVirtualBankAccount` take no `null`; `includeVirtualBankAccount` needs virtual bank accounts enabled for the account (403 `feature_not_enabled` otherwise, 500 `api_error` when Paid can't check, before anything is written), and an order shows it only when they are. `metadata` and `billingContacts` replace the whole map or list. Any other field is `invalid_request` naming it: change lines, dates, currency or the billing cycle with an amendment; for a fee priced by a rate card, delete and recreate a draft order, or move an active order to another version with a migration. An `externalId` another order of the account holds for overlapping dates is `resource_exists`. An update that changes nothing writes nothing. While another change to the order is in progress it is `order_locked`, retried with the same Idempotency-Key. Returns the order. `{order}` takes the order's `ord_` ID.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.orders.update({
    order: "order"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.UpdateOrderRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Orders.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.orders.<a href="/src/api/resources/orders/client/Client.ts">pause</a>({ ...params }) -> Paid.Order</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Stops invoicing an active order without ending it. Usage is still recorded while it is paused. Pausing an order that isn't `active` is `status_conflict`; pausing one with a fee priced by a rate card is `beta_not_enabled` unless the account is in the `rate_cards` beta; while another change to it is in progress it is `order_locked`, retried with the same Idempotency-Key. Returns the order, now `paused`; if it is paused but can't be read back, it is `order_read_back_failed`, which the same key replays: retrieve the order rather than retry. If billing's answer doesn't arrive (it times out, or the connection fails after the request may have been sent), it is `order_change_unconfirmed`, also replayed: retrieve the order to see whether the change was made, and use a new key to try again. `{order}` takes the order's `ord_` ID.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.orders.pause({
    order: "order"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.PauseOrderRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Orders.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.orders.<a href="/src/api/resources/orders/client/Client.ts">resume</a>({ ...params }) -> Paid.Order</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Restarts invoicing a paused order, including one still `activating`. Resuming an order whose invoicing isn't paused is `status_conflict`; while another change to it is in progress it is `order_locked`, retried with the same Idempotency-Key. Returns the order as it now stands; if it is resumed but can't be read back, it is `order_read_back_failed`, which the same key replays: retrieve the order rather than retry. If billing's answer doesn't arrive (it times out, or the connection fails after the request may have been sent), it is `order_change_unconfirmed`, also replayed: retrieve the order to see whether the change was made, and use a new key to try again. `{order}` takes the order's `ord_` ID.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.orders.resume({
    order: "order"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.ResumeOrdersRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Orders.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.orders.<a href="/src/api/resources/orders/client/Client.ts">activate</a>({ ...params }) -> Paid.Order</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Starts billing a draft order. Returns `200` with the order `active`, or `202` with it `activating` while billing finishes setting up a rate card order. A rate card order billing set up but whose credits due at activation it hasn't confirmed (a `503` `rate_card_order_unconfirmed`) gets them when activate is retried. Activating any other order that isn't a `draft` is `status_conflict`; while another change to it is in progress it is `order_locked`, retried with the same Idempotency-Key. A churned, archived or missing customer, or an order with no lines, is `invalid_request`; a `draft` customer's order can be activated. An order whose payer (`billTo`, else its customer) has no complete billing address is `billing_address_missing`. When billing refuses, the order stays a draft and the refusal is returned. If billing can't be reached, the order stays a draft and it is `billing_unavailable`, retried with the same key. If billing fails, or its answer doesn't arrive, while setting up an order without rate card lines, the order stays `active` and it is `order_change_unconfirmed`, which the same key replays: retrieve the order rather than activate it again. Gated with create, by `rate_cards=v1`. `{order}` takes the order's `ord_` ID.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.orders.activate({
    order: "order"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.ActivateOrdersRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Orders.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.orders.<a href="/src/api/resources/orders/client/Client.ts">deactivate</a>({ ...params }) -> Paid.Order</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns an active order to `draft` and voids its credit grants. An order with a fee priced by a rate card can't return to draft and returns `order_has_rate_card_fee` — use pre-start amendments, End, or Cancel instead. For other orders, deactivate is only allowed before anything is billed: an order that has started, or has an invoice of any status, is `order_already_billed`; change it with an amendment instead. Deactivating an order that isn't `active` is `status_conflict`; while another change to it is in progress it is `order_locked`, retried with the same Idempotency-Key. Returns the order, now a `draft` with `activatedAt` null. If billing's answer doesn't arrive (it times out, or the connection fails after the request may have been sent), it is `order_change_unconfirmed`, which the same key replays: retrieve the order to see whether the change was made, and use a new key to try again. `{order}` takes the order's `ord_` ID.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.orders.deactivate({
    order: "order"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.DeactivateOrdersRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Orders.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## amendments
<details><summary><code>client.amendments.<a href="/src/api/resources/amendments/client/Client.ts">list</a>({ ...params }) -> core.Page<Paid.Amendment></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Lists the order's amendments, newest first, scheduled and canceled ones included. A canceled amendment is listed once, with `status: "canceled"` and its `canceledAt`. An amendment made outside the Date Versioned API is listed with `source.type: "other"` and no `changes`. `{order}` takes the order's `ord_` ID or your `externalId`.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const response = await client.amendments.list({
    order: "ord_5Kp2Wz"
});
for await (const item of response) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.amendments.list({
    order: "ord_5Kp2Wz"
});
while (page.hasNextPage()) {
    page = page.getNextPage();
}

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.ListAmendmentsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Amendments.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.amendments.<a href="/src/api/resources/amendments/client/Client.ts">create</a>({ ...params }) -> Paid.Amendment</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Applies exactly the changes previewed with `previewToken`: send the same `changes`, `effectiveAt` and `proration` as the preview. Increments the order's `version`. Without `effectiveAt` they take effect now and the amendment is `completed`; with a later day it is `scheduled` until then, and can be canceled. A scheduled amendment dated later than this one that changes the same lines fails it with 409 `scheduled_amendment_conflict`. Fails with `preview_stale` if the order changed since the preview, or `order_version_mismatch` since `expectedVersion`; preview again and retry. Returns `503` `billing_unavailable`, with nothing changed, if billing can't be reached; `order_change_unconfirmed` if billing didn't answer and may still apply it; and `order_read_back_failed` if the amendment was made but couldn't be read back. The same Idempotency-Key replays either of the last two, so list the order's amendments rather than retry. `{order}` takes the order's `ord_` ID or your `externalId`.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.amendments.create({
    order: "ord_5Kp2Wz",
    changes: [{
            type: "addLine",
            addLine: {
                type: "price",
                price: {
                    price: "price"
                }
            }
        }],
    previewToken: "previewToken"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.CreateAmendmentRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Amendments.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.amendments.<a href="/src/api/resources/amendments/client/Client.ts">retrieve</a>({ ...params }) -> Paid.Amendment</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns one amendment: the changes it applied, when it takes or took effect (`effectiveAt`), its `status`, the order version after it (`versionAfter`) and its `source`. `{order}` takes the order's `ord_` ID or your `externalId`, and `{amendment}` the amendment's `amd_` ID.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.amendments.retrieve({
    order: "ord_5Kp2Wz",
    amendment: "amd_6Tg2Np"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.RetrieveAmendmentsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Amendments.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.amendments.<a href="/src/api/resources/amendments/client/Client.ts">preview</a>({ ...params }) -> Paid.AmendmentPreview</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Calculates the effect of `changes` on the order without applying anything. Billing calculates every amount: the proration credits and charges in `moneyEffects`, and a `previewToken` for creating the amendment. A read sent as a POST: it needs `orders:read` and is safe to retry. Returns `503` if billing can't be reached. `{order}` takes the order's `ord_` ID or your `externalId`.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.amendments.preview({
    order: "ord_5Kp2Wz",
    changes: [{
            type: "addLine",
            addLine: {
                type: "price",
                price: {
                    price: "price"
                }
            }
        }]
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.PreviewAmendmentRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Amendments.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.amendments.<a href="/src/api/resources/amendments/client/Client.ts">cancel</a>({ ...params }) -> Paid.Amendment</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Withdraws a `scheduled` amendment before its `effectiveAt`: the order goes back to what it was before it, and the amendment is `canceled`, with `canceledAt` set. An amendment that has taken effect, or was canceled, can't be canceled (409 `status_conflict`). When a later scheduled amendment changes the same lines, cancel that one first (409 `newer_scheduled_amendment_exists`). `{order}` takes the order's `ord_` ID or your `externalId`, and `{amendment}` the amendment's `amd_` ID.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.amendments.cancel({
    order: "ord_5Kp2Wz",
    amendment: "amd_6Tg2Np"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.CancelAmendmentRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Amendments.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## products
<details><summary><code>client.products.<a href="/src/api/resources/products/client/Client.ts">list</a>({ ...params }) -> core.Page<Paid.Product></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Lists products newest first. Filter by `active` or `externalId`. Archived products are left out unless `includeArchived` is `true`.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const response = await client.products.list();
for await (const item of response) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.products.list();
while (page.hasNextPage()) {
    page = page.getNextPage();
}

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.ListProductsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Products.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.products.<a href="/src/api/resources/products/client/Client.ts">create</a>({ ...params }) -> Paid.Product</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Creates a product: the catalog entry that prices, rate cards, orders and events point at. A product has no pricing of its own; price it with prices or rate cards. `active` defaults to `true`. `externalId` is optional, and must be unique across your products, archived ones included, compared exactly, case included: a taken one is `resource_exists`.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.products.create({
    name: "name"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.CreateProductRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Products.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.products.<a href="/src/api/resources/products/client/Client.ts">search</a>({ ...params }) -> core.Page<Paid.Product></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Finds products by conditions on their fields, such as part of a `name`, `productCode` or `description`, with `or` groups, and returns them as the list does: a page, newest first. Every entry of `filters` must hold. Archived products are left out unless `includeArchived` is `true`. A read, sent as a POST because the conditions are a structured body: it creates nothing and is safe to retry. Use `products.list` when a list filter is all you need.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const response = await client.products.search({
    filters: [{
            field: "active",
            op: "eq",
            values: ["true"]
        }, {
            or: [{
                    field: "name",
                    op: "contains",
                    values: ["agent"]
                }, {
                    field: "productCode",
                    op: "startsWith",
                    values: ["agt"]
                }]
        }],
    limit: 20
});
for await (const item of response) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.products.search({
    filters: [{
            field: "active",
            op: "eq",
            values: ["true"]
        }, {
            or: [{
                    field: "name",
                    op: "contains",
                    values: ["agent"]
                }, {
                    field: "productCode",
                    op: "startsWith",
                    values: ["agt"]
                }]
        }],
    limit: 20
});
while (page.hasNextPage()) {
    page = page.getNextPage();
}

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.SearchProductsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Products.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.products.<a href="/src/api/resources/products/client/Client.ts">retrieve</a>({ ...params }) -> Paid.Product</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns one product, archived or not. Its prices and rate cards aren't embedded; list them with the `product` filter. `{product}` takes the product's `prod_` ID or your `externalId`. A value starting `prod_` is tried as a Paid ID first.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.products.retrieve({
    product: "product"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.RetrieveProductsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Products.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.products.<a href="/src/api/resources/products/client/Client.ts">update</a>({ ...params }) -> Paid.Product</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Changes only the fields sent; an update that changes nothing returns the product as it is and writes nothing. An archived product can't be changed: `resource_archived`. `metadata` replaces the whole map, and is refused (`invalid_request`) for a product whose saved metadata holds values other than strings. `externalId` can change but can't be cleared. A taken one is `resource_exists`, archived products included, and a change is refused with `external_id_scopes_meter` while an emitting warehouse meter is scoped to the product. After a change, a signal sent under the old ID is stored with no product: it is not refused, and it no longer counts for this product. The old ID is free at once for another product, and signals sent under it then count for that product. Past signals, orders and invoices stay with the product. `{product}` takes the product's `prod_` ID or your `externalId`. A value starting `prod_` is tried as a Paid ID first.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.products.update({
    product: "product"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.UpdateProductRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Products.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.products.<a href="/src/api/resources/products/client/Client.ts">archive</a>({ ...params }) -> Paid.Product</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Archives the product, which can't be undone through the API. Nothing blocks it. The product stays readable and on its invoices, running orders keep billing it, and its `externalId` stays reserved. Archiving an archived product is `status_conflict`; a retry with the same `Idempotency-Key` replays the first archive's response instead. `{product}` takes the product's `prod_` ID or your `externalId`. A value starting `prod_` is tried as a Paid ID first.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.products.archive({
    product: "product"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.ArchiveProductsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Products.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## segments
<details><summary><code>client.segments.<a href="/src/api/resources/segments/client/Client.ts">list</a>({ ...params }) -> core.Page<Paid.Segment></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Lists segments, newest first. Archived segments are left out unless `includeArchived` is `true`.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const response = await client.segments.list();
for await (const item of response) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.segments.list();
while (page.hasNextPage()) {
    page = page.getNextPage();
}

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.ListSegmentsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Segments.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.segments.<a href="/src/api/resources/segments/client/Client.ts">create</a>({ ...params }) -> Paid.Segment</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Creates a named set of customers, such as key accounts or EMEA. `key` must be unique in the account, archived segments included, and cannot change. An account has at most 500 segments, archived ones included. Put a customer in it with `segments` when creating the customer, or `addSegments` when updating one.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.segments.create({
    key: "key_accounts",
    name: "Key accounts"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.CreateSegmentRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Segments.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.segments.<a href="/src/api/resources/segments/client/Client.ts">retrieve</a>({ ...params }) -> Paid.Segment</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns one segment, archived or not. `{segment}` takes the segment's `seg_` ID or its `key`. A value starting `seg_` is tried as a Paid ID first.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.segments.retrieve({
    segment: "key_accounts"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.RetrieveSegmentsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Segments.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.segments.<a href="/src/api/resources/segments/client/Client.ts">update</a>({ ...params }) -> Paid.Segment</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Changes only the fields sent: `name`, `description` or `metadata`. `key` cannot change. An archived segment cannot be changed. `{segment}` takes the segment's `seg_` ID or its `key`. A value starting `seg_` is tried as a Paid ID first.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.segments.update({
    segment: "key_accounts"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.UpdateSegmentRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Segments.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.segments.<a href="/src/api/resources/segments/client/Client.ts">archive</a>({ ...params }) -> Paid.Segment</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Archives the segment and removes it from every customer. It stays readable and its `key` stays reserved, and it can't be added to a customer again. Archiving an archived segment is `status_conflict`. `{segment}` takes the segment's `seg_` ID or its `key`. A value starting `seg_` is tried as a Paid ID first.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.segments.archive({
    segment: "key_accounts"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.ArchiveSegmentsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Segments.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## alerts
<details><summary><code>client.alerts.<a href="/src/api/resources/alerts/client/Client.ts">list</a>({ ...params }) -> core.Page<Paid.Alert></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Lists alerts, newest first, filtered by type, customer, `appliesToType` or credit currency. Archived alerts are left out unless `includeArchived` is set. To see which balances are below a threshold now, list credit balances with `available[lte]` or `percentAvailable[lte]`.

Needs `Paid-Beta: alerts=v1`.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const response = await client.alerts.list();
for await (const item of response) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.alerts.list();
while (page.hasNextPage()) {
    page = page.getNextPage();
}

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.ListAlertsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Alerts.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.alerts.<a href="/src/api/resources/alerts/client/Client.ts">create</a>({ ...params }) -> Paid.Alert</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Creates a threshold on a figure Paid keeps for one customer, or for every customer. `type: creditBalance`, the only type today, watches a balance in one credit currency: when a change takes it from above the threshold to at or below it, Paid sends a `creditBalance.alertTriggered` webhook event, usually within seconds; when it rises back above, `creditBalance.alertCleared`. An alert fires only on a crossing, never for a balance already below its threshold when the alert is created, and it only notifies: it never stops spending.

Needs `Paid-Beta: alerts=v1`.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.alerts.create({
    type: "creditBalance",
    appliesTo: {
        type: "customer",
        customer: {
            customer: "cus_8HqL2xT"
        }
    },
    creditBalance: {
        creditCurrency: "framewise_credits",
        threshold: {
            type: "available",
            available: {
                value: "1500"
            }
        }
    },
    name: "30 seconds of runway"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.CreateAlertRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Alerts.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.alerts.<a href="/src/api/resources/alerts/client/Client.ts">retrieve</a>({ ...params }) -> Paid.Alert</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Retrieves an alert by its `alrt_` ID, archived ones included.

Needs `Paid-Beta: alerts=v1`.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.alerts.retrieve({
    alert: "alert"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.RetrieveAlertsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Alerts.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.alerts.<a href="/src/api/resources/alerts/client/Client.ts">update</a>({ ...params }) -> Paid.Alert</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Changes an alert's name, threshold or metadata. A balance already at or below a new threshold fires nothing until it rises above it and falls again; one the alert has triggered on that is above the new threshold is cleared. `type`, `appliesTo` and `creditCurrency` can't change.

Needs `Paid-Beta: alerts=v1`.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.alerts.update({
    alert: "alert"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.UpdateAlertRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Alerts.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.alerts.<a href="/src/api/resources/alerts/client/Client.ts">archive</a>({ ...params }) -> Paid.Alert</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Archives an alert. It never fires again, and stays readable, since webhook events name it in `context.alert`.

Needs `Paid-Beta: alerts=v1`.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.alerts.archive({
    alert: "alert"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.ArchiveAlertsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Alerts.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## CreditCurrencies
<details><summary><code>client.creditCurrencies.<a href="/src/api/resources/creditCurrencies/client/Client.ts">list</a>({ ...params }) -> core.Page<Paid.CreditCurrency></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Lists credit currencies, newest first. Archived credit currencies are left out unless `includeArchived` is `true`.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const response = await client.creditCurrencies.list();
for await (const item of response) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.creditCurrencies.list();
while (page.hasNextPage()) {
    page = page.getNextPage();
}

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.ListCreditCurrenciesRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `CreditCurrencies.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.creditCurrencies.<a href="/src/api/resources/creditCurrencies/client/Client.ts">create</a>({ ...params }) -> Paid.CreditCurrency</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Creates your own unit that credits are granted and spent in, such as Framewise credits. `key` is 1 to 64 lowercase letters, digits, `_` and `-`. It must be unique in the account, archived credit currencies included (`resource_exists`), and can't be an ISO 4217 currency code (`credit_currency_key_reserved`). `key` never changes.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.creditCurrencies.create({
    key: "framewise_credits",
    name: "Framewise credits"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.CreateCreditCurrencyRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `CreditCurrencies.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.creditCurrencies.<a href="/src/api/resources/creditCurrencies/client/Client.ts">retrieve</a>({ ...params }) -> Paid.CreditCurrency</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns one credit currency, archived or not. `{creditCurrency}` takes the credit currency's `cc_` ID or its `key`. A value starting `cc_` is tried as a Paid ID first.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.creditCurrencies.retrieve({
    creditCurrency: "framewise_credits"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.RetrieveCreditCurrenciesRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `CreditCurrencies.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.creditCurrencies.<a href="/src/api/resources/creditCurrencies/client/Client.ts">update</a>({ ...params }) -> Paid.CreditCurrency</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Changes only the fields sent: `name`, `displayName`, `description` and `metadata`. `metadata` replaces the whole map, and `displayName: null` clears it. `key` can't be changed. An archived credit currency can't be updated (`resource_archived`). An update that changes nothing returns the credit currency as it is. `{creditCurrency}` takes the credit currency's `cc_` ID or its `key`. A value starting `cc_` is tried as a Paid ID first.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.creditCurrencies.update({
    creditCurrency: "framewise_credits"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.UpdateCreditCurrencyRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `CreditCurrencies.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.creditCurrencies.<a href="/src/api/resources/creditCurrencies/client/Client.ts">archive</a>({ ...params }) -> Paid.CreditCurrency</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Archives the credit currency. From then on it is refused for new use: new manual grants, new prices, products and plans that don't already use it, and new negotiated overage entries. Grants already made in it keep spending. Archiving an archived credit currency is `status_conflict`. `{creditCurrency}` takes the credit currency's `cc_` ID or its `key`. A value starting `cc_` is tried as a Paid ID first.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.creditCurrencies.archive({
    creditCurrency: "framewise_credits"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.ArchiveCreditCurrenciesRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `CreditCurrencies.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.creditCurrencies.<a href="/src/api/resources/creditCurrencies/client/Client.ts">unarchive</a>({ ...params }) -> Paid.CreditCurrency</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Makes the credit currency usable again for new grants, prices, products, plans and overage entries. Unarchiving a credit currency that isn't archived is `status_conflict`. `{creditCurrency}` takes the credit currency's `cc_` ID or its `key`. A value starting `cc_` is tried as a Paid ID first.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.creditCurrencies.unarchive({
    creditCurrency: "framewise_credits"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.UnarchiveCreditCurrenciesRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `CreditCurrencies.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## CreditBalances
<details><summary><code>client.creditBalances.<a href="/src/api/resources/creditBalances/client/Client.ts">list</a>({ ...params }) -> core.Page<Paid.CreditBalance></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Lists what each customer can spend now, one balance per customer and credit currency with a grant that can be spent now. Filter by `customer` and `creditCurrency` for a single balance. `available[lte]` and `percentAvailable[lte]` find customers nearing their limit; unlimited balances never match them. They only filter: the list is in one order, by customer, newest first, then by credit currency key, with or without them. Which grants count is fixed at the list's `asOf` for every page; amounts are read when each page is read, and the order never depends on them, so paging never skips or repeats a balance. A balance whose amounts cross an `[lte]` filter between pages can be in or out of a later page. Credits granted to a seat are not in this version. `billing_unavailable` when the balances can't be read; retry.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const response = await client.creditBalances.list({
    "available[lte]": "1000",
    creditCurrency: "framewise_credits",
    customer: "cus_W4bT3c",
    "percentAvailable[lte]": "20"
});
for await (const item of response) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.creditBalances.list({
    "available[lte]": "1000",
    creditCurrency: "framewise_credits",
    customer: "cus_W4bT3c",
    "percentAvailable[lte]": "20"
});
while (page.hasNextPage()) {
    page = page.getNextPage();
}

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.ListCreditBalancesRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `CreditBalances.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## CreditGrants
<details><summary><code>client.creditGrants.<a href="/src/api/resources/creditGrants/client/Client.ts">list</a>({ ...params }) -> core.Page<Paid.CreditGrant></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Lists credit grants across the account, newest first. Filter by `customer`, `creditCurrency`, `status`, `source` or `order`. Each grant reports its granted amount, usage excluding overage, spendable `available` (respecting any active rollover cap), `overage`, `voided` and `expired` totals, and lifecycle `status`. Credits granted to a seat are not in this version. A page that takes longer than its 5-second time limit to read is refused with `query_too_large`, never cut short; add filters such as `customer`, `order` or `creditCurrency` and retry. When too many long reads run at once the answer is 429 `rate_limited`, with a `Retry-After`. `billing_unavailable` when spendable amounts can't be read from billing; retry.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const response = await client.creditGrants.list();
for await (const item of response) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.creditGrants.list();
while (page.hasNextPage()) {
    page = page.getNextPage();
}

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.ListCreditGrantsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `CreditGrants.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.creditGrants.<a href="/src/api/resources/creditGrants/client/Client.ts">create</a>({ ...params }) -> Paid.CreditGrant</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Creates a manual credit grant for an active customer in an active credit currency. Requires an `Idempotency-Key` header so retries never grant twice. `startsAt` defaults to now. A future `startsAt` creates a `scheduled` grant: its credits can't be spent before then, and it never pays for overage from before `startsAt`. A scheduled grant can be voided before it starts. `endsAt`, when set, must be UTC midnight (`T00:00:00Z`); leave it out or send `null` for credits that never expire. `billing_unavailable` when billing couldn't be reached and nothing changed (key released; retry); `credit_grant_change_unconfirmed` when billing may have acted (stored against the key); `credit_grant_read_back_failed` when billing committed the grant but it couldn't be read back, or its balance wasn't recorded so the credit grant endpoints can't show it (stored against the key; don't retry with a new key).
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.creditGrants.create({
    amount: "5000",
    creditCurrency: "squint_credits",
    customer: "cus_W4bT3c"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.CreateCreditGrantRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `CreditGrants.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.creditGrants.<a href="/src/api/resources/creditGrants/client/Client.ts">retrieve</a>({ ...params }) -> Paid.CreditGrant</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns one credit grant with its figures, terms and lifecycle status. `{creditGrant}` takes the grant's `cgr_` ID.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.creditGrants.retrieve({
    creditGrant: "cgr_9xT1aB"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.RetrieveCreditGrantsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `CreditGrants.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.creditGrants.<a href="/src/api/resources/creditGrants/client/Client.ts">void</a>({ ...params }) -> Paid.CreditGrant</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Voids a manual credit grant early and forfeits any remaining balance. Credits already spent stay spent. `forfeitRemaining: true` is always required on void, whether or not credits remain. Only single-customer manual grants can be voided. `{creditGrant}` takes the grant's `cgr_` ID.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.creditGrants.void({
    creditGrant: "cgr_9xT1aB"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.VoidCreditGrantRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `CreditGrants.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## CreditTransactions
<details><summary><code>client.creditTransactions.<a href="/src/api/resources/creditTransactions/client/Client.ts">list</a>({ ...params }) -> core.Page<Paid.CreditTransaction></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Lists the entries of the credit ledger: every grant, spend, expiry and void of one, each with its `type` and a `reason` that is never null. Newest first by `createdAt`, the date an entry is listed at, then by the order the entries were written. Filter by `customer`, `creditCurrency`, `type`, `creditGrant` (requires `Paid-Beta: credit_grants=v1`) or a `createdAt` range, on the date each entry is listed at, the same value as its `createdAt`. Credits that belong to a seat, and entries in no credit currency, are not listed. A page that takes longer than its 5-second time limit to read is refused with `query_too_large`, never cut short. A `createdAt` range, `customer` and `type` keep a page fast. A `creditCurrency` that no recent entry is in, or a `creditGrant` with few entries among many of its customer's, can answer `query_too_large`: add `customer` or a `createdAt` range (around the grant's life, for `creditGrant`) and retry. When too many long reads run at once the answer is 429 `rate_limited`, with a `Retry-After`.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const response = await client.creditTransactions.list();
for await (const item of response) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.creditTransactions.list();
while (page.hasNextPage()) {
    page = page.getNextPage();
}

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.ListCreditTransactionsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `CreditTransactions.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.creditTransactions.<a href="/src/api/resources/creditTransactions/client/Client.ts">retrieve</a>({ ...params }) -> Paid.CreditTransaction</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns one credit ledger entry. Entries are read-only; credits change through grants and usage. Credits that belong to a seat, and entries in no credit currency, are not listed. `{creditTransaction}` takes the entry's `ctxn_` ID.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.creditTransactions.retrieve({
    creditTransaction: "creditTransaction"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.RetrieveCreditTransactionsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `CreditTransactions.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## WebhookEndpoints
<details><summary><code>client.webhookEndpoints.<a href="/src/api/resources/webhookEndpoints/client/Client.ts">list</a>({ ...params }) -> core.Page<Paid.WebhookEndpoint></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Lists the account's webhook endpoints, newest first.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const response = await client.webhookEndpoints.list();
for await (const item of response) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.webhookEndpoints.list();
while (page.hasNextPage()) {
    page = page.getNextPage();
}

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.ListWebhookEndpointsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `WebhookEndpoints.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.webhookEndpoints.<a href="/src/api/resources/webhookEndpoints/client/Client.ts">create</a>({ ...params }) -> Paid.WebhookEndpointWithSecret</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Creates a URL Paid sends webhook events to. The response carries the signing secret; it isn't shown again.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.webhookEndpoints.create({
    enabledEvents: ["invoice.finalized", "invoice.paid"],
    url: "https://hooks.clausebase.com/paid"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.CreateWebhookEndpointRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `WebhookEndpoints.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.webhookEndpoints.<a href="/src/api/resources/webhookEndpoints/client/Client.ts">retrieve</a>({ ...params }) -> Paid.WebhookEndpoint</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Retrieves a webhook endpoint. Its `secret` is always null.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.webhookEndpoints.retrieve({
    webhookEndpoint: "webhookEndpoint"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.RetrieveWebhookEndpointsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `WebhookEndpoints.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.webhookEndpoints.<a href="/src/api/resources/webhookEndpoints/client/Client.ts">delete</a>({ ...params }) -> Paid.DeletedResource</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Deletes a webhook endpoint, cancels its pending retries and deletes its secrets.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.webhookEndpoints.delete({
    webhookEndpoint: "webhookEndpoint"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.DeleteWebhookEndpointsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `WebhookEndpoints.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.webhookEndpoints.<a href="/src/api/resources/webhookEndpoints/client/Client.ts">update</a>({ ...params }) -> Paid.WebhookEndpoint</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Changes a webhook endpoint's URL, types, betas, description, status or metadata. Set `status` to `disabled` to stop deliveries and keep the configuration.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.webhookEndpoints.update({
    webhookEndpoint: "webhookEndpoint"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.UpdateWebhookEndpointRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `WebhookEndpoints.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.webhookEndpoints.<a href="/src/api/resources/webhookEndpoints/client/Client.ts">rollSecret</a>({ ...params }) -> Paid.WebhookEndpointWithSecret</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Mints a new signing secret, returned once. The previous secret keeps signing alongside it for 24 hours by default, so the receiver can deploy the new one without dropping deliveries.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.webhookEndpoints.rollSecret({
    webhookEndpoint: "webhookEndpoint"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.RollWebhookEndpointSecretRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `WebhookEndpoints.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.webhookEndpoints.<a href="/src/api/resources/webhookEndpoints/client/Client.ts">test</a>({ ...params }) -> Paid.WebhookEndpointTest</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Sends a `webhookEndpoint.test` webhook event to this endpoint only and answers with the outcome of that one attempt.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.webhookEndpoints.test({
    webhookEndpoint: "webhookEndpoint"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.TestWebhookEndpointsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `WebhookEndpoints.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## WebhookEvents
<details><summary><code>client.webhookEvents.<a href="/src/api/resources/webhookEvents/client/Client.ts">list</a>({ ...params }) -> core.Page<Paid.WebhookEvent></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Lists the account's webhook events from the last 90 days, newest first, each with its deliveries. Filter by type, time, the object they're about, delivery status or endpoint to find what a receiver missed.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const response = await client.webhookEvents.list({
    object: "inv_7Rk2Pd",
    type: "invoice.finalized,invoice.paid",
    webhookEndpoint: "whep_3Kd9Lq"
});
for await (const item of response) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.webhookEvents.list({
    object: "inv_7Rk2Pd",
    type: "invoice.finalized,invoice.paid",
    webhookEndpoint: "whep_3Kd9Lq"
});
while (page.hasNextPage()) {
    page = page.getNextPage();
}

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.ListWebhookEventsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `WebhookEvents.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.webhookEvents.<a href="/src/api/resources/webhookEvents/client/Client.ts">retrieve</a>({ ...params }) -> Paid.WebhookEvent</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Retrieves a webhook event with its deliveries, its `data` rendered in the request's `Paid-Version`.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.webhookEvents.retrieve({
    webhookEvent: "webhookEvent"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.RetrieveWebhookEventsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `WebhookEvents.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.webhookEvents.<a href="/src/api/resources/webhookEvents/client/Client.ts">resend</a>({ ...params }) -> Paid.WebhookEvent</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Queues one new delivery of a webhook event to one endpoint, with the same `id`, rendered in that endpoint's version. Use it after fixing a receiver.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.webhookEvents.resend({
    webhookEvent: "webhookEvent",
    webhookEndpoint: "whep_3Kd9Lq"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.ResendWebhookEventRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `WebhookEvents.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## events
<details><summary><code>client.events.<a href="/src/api/resources/events/client/Client.ts">list</a>({ ...params }) -> core.Page<Paid.Event></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Lists the account's events newest first, by `createdAt` (when Paid received them), ties broken by `id`, whichever API sent them. Without a `createdAt` range it covers the last 7 days, and a range may span at most 31. Filter by `customer`, `customerUnit`, `product`, `eventName` or `dedupeKey`, and with `eventName` by up to 5 payload values (`payload[run_id]=run_42`). Voided events and events a meter derived are left out. An event can take a few minutes to appear after it's created. Every page after the first reads the window the first page resolved, carried in its cursor. A page can hold fewer than `limit` events while `hasMore` is true, when an event's newest version no longer matches the filters. A page whose read runs past its time budget, or past the memory one read may use, is refused with `query_too_large`, never cut short: narrow the window or add a filter.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const response = await client.events.list();
for await (const item of response) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.events.list();
while (page.hasNextPage()) {
    page = page.getNextPage();
}

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.ListEventsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Events.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.events.<a href="/src/api/resources/events/client/Client.ts">create</a>({ ...params }) -> Paid.CreatedEvent</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Records one usage event. `customer` takes a `cus_` ID, your external ID or an alias, `product` a `prod_` ID or your external ID, and `customerUnit` a `cu_` ID, the unit's `externalId` or an alias; the response returns Paid IDs, with what you sent in `sentAs`. A reference that names nothing is `reference_not_found`, an archived customer `resource_archived`; nothing is created for you. Answers `201` with the event, built from the request: it is readable through list and retrieve shortly after, usually within seconds. A `dedupeKey` the account already used, on this API or the legacy one (a customer-scoped key's own keys are kept apart for its customer), stores nothing and answers `200` with `duplicate: true`, the original event's `id` and `createdAt`, and the rest from this request. `creditHold` and `cost` are not accepted yet: an event that sends one is refused with `invalid_request`. The `Idempotency-Key` header is checked for format only and has no replay effect: `dedupeKey` is what makes a resend safe.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.events.create({
    customer: "cus_8HqL2v",
    dedupeKey: "msg_991",
    eventName: "chat_message",
    product: "prod_4Vn1Rq"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.CreateEventRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Events.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.events.<a href="/src/api/resources/events/client/Client.ts">createBatch</a>({ ...params }) -> Paid.EventBatch</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Records up to 500 events in one request, each with the same fields and checks as a single create. Events succeed or fail independently: `data` holds one result per event in input order, with `status` `ingested`, `duplicate` or `failed`, the event's `id` or the error (its `param` names the event, as `events[3].customer`), and `summary` counts each status. Only a body that fails validation, the rate limit, a body over 10 MB and `ingest_unavailable` refuse the whole batch; send the same batch again after an `ingest_unavailable`, and events stored the first time come back as duplicates. The `Idempotency-Key` header is checked for format only and has no replay effect: each event's `dedupeKey` is what makes a resend safe.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.events.createBatch({
    events: [{
            customer: "cus_8HqL2v",
            dedupeKey: "msg_991",
            eventName: "chat_message",
            product: "prod_4Vn1Rq"
        }]
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.CreateEventBatchRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Events.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.events.<a href="/src/api/resources/events/client/Client.ts">listLineages</a>({ ...params }) -> core.Page<Paid.EventLineage></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Lists where events went in billing, latest received first, each in the same shape as an event's lineage. Filter by `customer`, `invoice`, `invoiceLine`, `usageLine`, `eventName` or `status`; without one of the first five, set a `timestamp` window of at most 92 days; with one, `timestamp[lt]` can be at most 10 years after `timestamp[gte]` and at most 10 years from now. When held transparency is enabled, the default list excludes waiting and outdated holds, including broad `status=notCounted` reads. Select waiting holds with `status=notCounted&outcome=held`, or outdated holds with `status=notCounted&outcome=outdated`. Pass `include=summary` for counts over every selected event, including not-counted events by reason; with `usageLine` as well, the summary explains that usage line. The `timestamp` window is of event timestamps, from 2026-08-05: an event received since then with an earlier `timestamp` is only retrieved by its ID.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const response = await client.events.listLineages();
for await (const item of response) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.events.listLineages();
while (page.hasNextPage()) {
    page = page.getNextPage();
}

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.ListLineagesEventsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Events.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.events.<a href="/src/api/resources/events/client/Client.ts">retrieve</a>({ ...params }) -> Paid.Event</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns one event by its `evt_` ID. An event is readable shortly after it's created, usually within seconds; until then it's `resource_missing`. A voided event is returned, with `voidedAt` set to when it was voided.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.events.retrieve({
    event: "event"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.RetrieveEventsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Events.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.events.<a href="/src/api/resources/events/client/Client.ts">retrieveLineage</a>({ ...params }) -> Paid.EventLineage</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns where one event went in billing: the usage lines it counted on and what it added to each, the invoice and invoice line that bill them, and the credits it spent. `expand=usage.invoice` returns each invoice, draft or issued, in place of its ID. When it counted on no line, `notCounted` says why. Lineage covers events received from 2026-08-05. `{event}` takes the event's `evt_` ID. With held transparency enabled, a known held or outdated event is retrieved directly, without a view selector; its stored customer can be null.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.events.retrieveLineage({
    event: "event"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.RetrieveLineageEventsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Events.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## CreditNotes
<details><summary><code>client.creditNotes.<a href="/src/api/resources/creditNotes/client/Client.ts">list</a>({ ...params }) -> core.Page<Paid.CreditNote></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns the account's credit notes, newest first, each with its lines. Filter by `customer`, `invoice`, `order`, `adjustment` or `status`. An unknown `customer`, `invoice`, `order` or `adjustment` is 400 `reference_not_found`. Every amount is an integer in minor units of the credit note's `currency` (cents for `usd`).
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const response = await client.creditNotes.list({
    customer: "cus_W4bT3c"
});
for await (const item of response) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.creditNotes.list({
    customer: "cus_W4bT3c"
});
while (page.hasNextPage()) {
    page = page.getNextPage();
}

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.ListCreditNotesRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `CreditNotes.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.creditNotes.<a href="/src/api/resources/creditNotes/client/Client.ts">retrieve</a>({ ...params }) -> Paid.CreditNote</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns one credit note and its lines by its `cn_` ID. Another account's credit note is 404 `resource_missing`, as an unknown one is. Every amount is an integer in minor units of the credit note's `currency` (cents for `usd`).
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.creditNotes.retrieve({
    creditNote: "creditNote"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.RetrieveCreditNotesRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `CreditNotes.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## PaymentAllocations
<details><summary><code>client.paymentAllocations.<a href="/src/api/resources/paymentAllocations/client/Client.ts">list</a>({ ...params }) -> core.Page<Paid.PaymentAllocation></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Lists where one payment went (`payment`) or what paid one invoice (`invoice`), newest first, voided allocations included.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const response = await client.paymentAllocations.list();
for await (const item of response) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.paymentAllocations.list();
while (page.hasNextPage()) {
    page = page.getNextPage();
}

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.ListPaymentAllocationsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `PaymentAllocations.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.paymentAllocations.<a href="/src/api/resources/paymentAllocations/client/Client.ts">create</a>({ ...params }) -> Paid.PaymentAllocation</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Applies a succeeded payment to a finalized or written-off (`uncollectible`) invoice of the same customer, in the payment's currency. Leave out `amount` to pay what the invoice still owes, up to what's left of the payment. Paid spreads it across the invoice's open lines, and an invoice paid in full becomes `paid`; a written-off one paid in full is `finalized` again.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.paymentAllocations.create({
    invoice: "inv_3Sa90Kd",
    payment: "pay_7Lq2Xn"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.CreatePaymentAllocationRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `PaymentAllocations.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.paymentAllocations.<a href="/src/api/resources/paymentAllocations/client/Client.ts">retrieve</a>({ ...params }) -> Paid.PaymentAllocation</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns one payment allocation, active or voided. `{paymentAllocation}` takes the allocation's `palloc_` ID.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.paymentAllocations.retrieve({
    paymentAllocation: "paymentAllocation"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.RetrievePaymentAllocationsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `PaymentAllocations.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.paymentAllocations.<a href="/src/api/resources/paymentAllocations/client/Client.ts">update</a>({ ...params }) -> Paid.PaymentAllocation</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Changes `metadata`, the only field that can change. To move money, void the allocation and allocate again. `{paymentAllocation}` takes the allocation's `palloc_` ID.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.paymentAllocations.update({
    paymentAllocation: "paymentAllocation"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.UpdatePaymentAllocationRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `PaymentAllocations.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.paymentAllocations.<a href="/src/api/resources/paymentAllocations/client/Client.ts">void</a>({ ...params }) -> Paid.PaymentAllocation</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Reverses all of it: the invoice owes it again and the payment has it to apply elsewhere. Credit grants an invoice's payment already triggered stay. `{paymentAllocation}` takes the allocation's `palloc_` ID.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.paymentAllocations.void({
    paymentAllocation: "paymentAllocation"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.VoidPaymentAllocationsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `PaymentAllocations.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## PaymentMethodSetups
<details><summary><code>client.paymentMethodSetups.<a href="/src/api/resources/paymentMethodSetups/client/Client.ts">create</a>({ ...params }) -> Paid.PaymentMethodSetup</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Starts adding a new card to a customer. Without `processor`, it returns `requiresPaymentMethod` and the `useProcessorSdk` details the browser needs to collect and confirm the card. With `processor`, Paid confirms the card the browser already collected: the setup comes back `succeeded` with its `paymentMethod`, `requiresAction` with a `nextAction` for 3-D Secure, or `failed` with `lastError`.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.paymentMethodSetups.create({
    customer: "cus_W4bT3c"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.CreatePaymentMethodSetupRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `PaymentMethodSetups.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.paymentMethodSetups.<a href="/src/api/resources/paymentMethodSetups/client/Client.ts">retrieve</a>({ ...params }) -> Paid.PaymentMethodSetup</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns the setup as the processor reports it now, e.g. after the buyer comes back to `returnUrl`. `{paymentMethodSetup}` takes the setup's `pmset_` ID.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.paymentMethodSetups.retrieve({
    paymentMethodSetup: "paymentMethodSetup"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.RetrievePaymentMethodSetupsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `PaymentMethodSetups.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.paymentMethodSetups.<a href="/src/api/resources/paymentMethodSetups/client/Client.ts">cancel</a>({ ...params }) -> Paid.PaymentMethodSetup</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Cancels a setup still waiting on the buyer (`requiresPaymentMethod` or `requiresAction`), so its client secret can't be used. Fails with `status_conflict` from any other status. `{paymentMethodSetup}` takes the setup's `pmset_` ID.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.paymentMethodSetups.cancel({
    paymentMethodSetup: "paymentMethodSetup"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.CancelPaymentMethodSetupsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `PaymentMethodSetups.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## PaymentMethods
<details><summary><code>client.paymentMethods.<a href="/src/api/resources/paymentMethods/client/Client.ts">list</a>({ ...params }) -> core.Page<Paid.PaymentMethod></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Lists a customer's payment methods, newest first. Archived ones are left out unless `includeArchived` is `true`.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const response = await client.paymentMethods.list({
    customer: "cus_W4bT3c"
});
for await (const item of response) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.paymentMethods.list({
    customer: "cus_W4bT3c"
});
while (page.hasNextPage()) {
    page = page.getNextPage();
}

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.ListPaymentMethodsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `PaymentMethods.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.paymentMethods.<a href="/src/api/resources/paymentMethods/client/Client.ts">create</a>({ ...params }) -> Paid.PaymentMethod</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Adds a payment method that needs no buyer step: a card already attached to the customer at the processor (`type: card`), or a dedicated bank transfer account (`type: bankTransfer`), which returns the existing account for that currency with a 200 if there is one, un-archiving it if needed. Bank transfer accounts are in early access: an account without them gets 403 `feature_not_enabled` with `param: "type"` (500 `api_error` when Paid can't check), before the customer is looked up. To collect a new card, create a payment method setup.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.paymentMethods.create({
    type: "card",
    card: {
        processor: {
            id: "pm_1QxR2a",
            type: "stripe"
        }
    },
    customer: "cus_W4bT3c"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.CreatePaymentMethodRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `PaymentMethods.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.paymentMethods.<a href="/src/api/resources/paymentMethods/client/Client.ts">retrieve</a>({ ...params }) -> Paid.PaymentMethod</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns one payment method, archived or not. `{paymentMethod}` takes the payment method's `pm_` ID.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.paymentMethods.retrieve({
    paymentMethod: "paymentMethod"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.RetrievePaymentMethodsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `PaymentMethods.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.paymentMethods.<a href="/src/api/resources/paymentMethods/client/Client.ts">archive</a>({ ...params }) -> Paid.PaymentMethod</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Withdraws the instruction: a card is detached at the processor so it can't be charged again, and a bank transfer account leaves new invoices but keeps receiving transfers. It stays readable, so past payments still resolve it. Archiving the default moves it to the newest remaining card, otherwise the newest bank transfer account. `{paymentMethod}` takes the payment method's `pm_` ID.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.paymentMethods.archive({
    paymentMethod: "paymentMethod"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.ArchivePaymentMethodsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `PaymentMethods.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## payments
<details><summary><code>client.payments.<a href="/src/api/resources/payments/client/Client.ts">list</a>({ ...params }) -> core.Page<Paid.Payment></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Lists payments, newest first by when they were recorded. Filter on `receivedAt` for when the money arrived. What paid an invoice is the payment allocations list.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const response = await client.payments.list({
    customer: "cus_W4bT3c"
});
for await (const item of response) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.payments.list({
    customer: "cus_W4bT3c"
});
while (page.hasNextPage()) {
    page = page.getNextPage();
}

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.ListPaymentsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Payments.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.payments.<a href="/src/api/resources/payments/client/Client.ts">create</a>({ ...params }) -> Paid.Payment</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Records a payment received outside Paid, such as a wire or a check, as `succeeded`. `allocations` applies it to invoices in the same call, all or nothing. Payments through Paid's processor are created by Paid.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.payments.create({
    amount: 1800000,
    currency: "usd",
    customer: "cus_W4bT3c",
    paymentMethodType: "card"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.CreatePaymentRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Payments.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.payments.<a href="/src/api/resources/payments/client/Client.ts">retrieve</a>({ ...params }) -> Paid.Payment</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns one payment. `{payment}` takes the payment's `pay_` ID.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.payments.retrieve({
    payment: "payment"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.RetrievePaymentsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Payments.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.payments.<a href="/src/api/resources/payments/client/Client.ts">update</a>({ ...params }) -> Paid.Payment</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Changes `reference` and `metadata` on any payment, and `receivedAt` on a recorded one. `{payment}` takes the payment's `pay_` ID.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.payments.update({
    payment: "payment"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.UpdatePaymentRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Payments.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.payments.<a href="/src/api/resources/payments/client/Client.ts">void</a>({ ...params }) -> Paid.Payment</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Voids every allocation of a recorded payment, then the payment: its invoices owe what they did before it. Only a succeeded payment you recorded (`processor` is `null`); one through the processor is refunded there. `{payment}` takes the payment's `pay_` ID.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.payments.void({
    payment: "payment"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.VoidPaymentsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Payments.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## workflows
<details><summary><code>client.workflows.<a href="/src/api/resources/workflows/client/Client.ts">listEventDisplays</a>({ ...params }) -> core.Page<Paid.EventDisplay></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Private beta: your account must be enrolled by Paid, and each request sends `Paid-Beta: event_displays=v1`.

Lists the event displays of the account, newest first: one for each event name that has one.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const response = await client.workflows.listEventDisplays();
for await (const item of response) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.workflows.listEventDisplays();
while (page.hasNextPage()) {
    page = page.getNextPage();
}

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.ListEventDisplaysWorkflowsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Workflows.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.workflows.<a href="/src/api/resources/workflows/client/Client.ts">createEventDisplay</a>({ ...params }) -> Paid.EventDisplay</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Private beta: your account must be enrolled by Paid, and each request sends `Paid-Beta: event_displays=v1`.

Creates the event display of an event name: how Paid shows its events. An event name has one event display at most: when it has one, the create is refused with `resource_exists`; update that event display instead.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.workflows.createEventDisplay({
    eventName: "meeting_booked",
    fields: [{
            key: "attendee_name",
            label: "Attendee",
            type: "text"
        }],
    name: "Meeting booked"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.CreateEventDisplayRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Workflows.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.workflows.<a href="/src/api/resources/workflows/client/Client.ts">retrieveEventDisplay</a>({ ...params }) -> Paid.EventDisplay</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Private beta: your account must be enrolled by Paid, and each request sends `Paid-Beta: event_displays=v1`.

Returns the event display of one event name. `{eventDisplay}` takes the event display's `evd_` ID or its event name.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.workflows.retrieveEventDisplay({
    eventDisplay: "meeting_booked"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.RetrieveEventDisplayWorkflowsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Workflows.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.workflows.<a href="/src/api/resources/workflows/client/Client.ts">deleteEventDisplay</a>({ ...params }) -> Paid.DeletedResource</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Private beta: your account must be enrolled by Paid, and each request sends `Paid-Beta: event_displays=v1`.

Deletes the event display of one event name: a workflow run shows its events with the default event display again: the event name in human case, and the payload fields that recent events carried. Events already received are kept. `{eventDisplay}` takes the event display's `evd_` ID or its event name.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.workflows.deleteEventDisplay({
    eventDisplay: "meeting_booked"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.DeleteEventDisplayWorkflowsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Workflows.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.workflows.<a href="/src/api/resources/workflows/client/Client.ts">updateEventDisplay</a>({ ...params }) -> Paid.EventDisplay</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Private beta: your account must be enrolled by Paid, and each request sends `Paid-Beta: event_displays=v1`.

Changes only the parts sent: `name`, or `fields`, which replaces the fields whole. An update never creates an event display: an event name with no event display, or an event display deleted or replaced since it was read, is refused with `resource_missing`. With `expectedUpdatedAt`, the update is refused with `conflict` when the event display changed since you read it. An update that changes nothing writes nothing. `{eventDisplay}` takes the event display's `evd_` ID or its event name.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.workflows.updateEventDisplay({
    eventDisplay: "meeting_booked"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.UpdateEventDisplayRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Workflows.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## migrations
<details><summary><code>client.migrations.<a href="/src/api/resources/migrations/client/Client.ts">list</a>({ ...params }) -> core.Page<Paid.Migration></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Lists migrations, newest first.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const response = await client.migrations.list();
for await (const item of response) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.migrations.list();
while (page.hasNextPage()) {
    page = page.getNextPage();
}

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.ListMigrationsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Migrations.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.migrations.<a href="/src/api/resources/migrations/client/Client.ts">create</a>({ ...params }) -> Paid.Migration</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Creates a draft migration. Nothing is binding until you commit it.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.migrations.create({
    orders: {
        include: [{
                type: "orders",
                orders: ["ord_5Kp2Wz"]
            }]
    },
    pricing: {
        type: "rateCard",
        rateCard: "api_list_prices"
    },
    timing: {
        type: "immediate"
    },
    toVersion: 2
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.CreateMigrationRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Migrations.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.migrations.<a href="/src/api/resources/migrations/client/Client.ts">retrieve</a>({ ...params }) -> Paid.Migration</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns one migration, whatever its status.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.migrations.retrieve({
    migration: "mig_4Rt8Vn"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.RetrieveMigrationsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Migrations.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.migrations.<a href="/src/api/resources/migrations/client/Client.ts">delete</a>({ ...params }) -> Paid.DeletedResource</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Discards a draft migration. Only a draft can be deleted; a committed one is cancelled instead.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.migrations.delete({
    migration: "mig_4Rt8Vn"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.DeleteMigrationsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Migrations.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.migrations.<a href="/src/api/resources/migrations/client/Client.ts">update</a>({ ...params }) -> Paid.Migration</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Edits a draft migration, including when it takes effect, and adds a revision. Fields you leave out are kept. Only a draft can be updated.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.migrations.update({
    migration: "mig_4Rt8Vn"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.UpdateMigrationRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Migrations.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.migrations.<a href="/src/api/resources/migrations/client/Client.ts">restore</a>({ ...params }) -> Paid.Migration</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Makes an earlier revision of a draft migration its latest revision, so an edit can be undone and redone.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.migrations.restore({
    migration: "mig_4Rt8Vn",
    body: {
        revision: 3
    }
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.RestoreMigrationsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Migrations.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.migrations.<a href="/src/api/resources/migrations/client/Client.ts">preview</a>({ ...params }) -> core.Page<Paid.MigrationPlanOrder></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Shows what committing the draft migration would do, for its latest revision. Reading it changes nothing.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const response = await client.migrations.preview({
    migration: "mig_4Rt8Vn"
});
for await (const item of response) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.migrations.preview({
    migration: "mig_4Rt8Vn"
});
while (page.hasNextPage()) {
    page = page.getNextPage();
}

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.PreviewMigrationsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Migrations.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.migrations.<a href="/src/api/resources/migrations/client/Client.ts">commit</a>({ ...params }) -> Paid.Migration</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Makes a draft migration binding. Send the revision you reviewed: the commit fails with 409 if the draft changed after it. Its status then follows from its dates.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.migrations.commit({
    migration: "mig_4Rt8Vn",
    body: {
        revision: 3
    }
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.CommitMigrationsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Migrations.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.migrations.<a href="/src/api/resources/migrations/client/Client.ts">cancel</a>({ ...params }) -> Paid.MigrationCancelResult</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Withdraws a committed migration's moves that are not yet in effect, for the orders you list or for all of them. A move already in effect stays; only a later change can move past it. A migration of many orders withdraws its moves in the background, one order at a time: the response shows `orderCounts` as they stand when the cancel is accepted, and the order list shows each move as it is withdrawn. Listed orders with no move to withdraw are ignored and returned in `ignoredOrders`. Listing an order that is not part of the migration answers 400 `reference_not_found`, and a cancel with nothing to withdraw answers 409 `status_conflict`. While the commit is still running, a cancel answers 409 `status_conflict`: retry when it ends.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.migrations.cancel({
    migration: "mig_4Rt8Vn"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.CancelMigrationRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Migrations.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.migrations.<a href="/src/api/resources/migrations/client/Client.ts">listOrders</a>({ ...params }) -> core.Page<Paid.MigrationOrder></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Pages through the orders a migration selected, in order ID order, each with its status and move date. Filter by `status` to follow progress: `failed` lists the orders that changed after the plan and were not moved, each with its `reason`; `skipped` lists the blocked orders left on their version. The list reads the same at any size and while a commit or cancel is still running.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const response = await client.migrations.listOrders({
    migration: "mig_4Rt8Vn"
});
for await (const item of response) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.migrations.listOrders({
    migration: "mig_4Rt8Vn"
});
while (page.hasNextPage()) {
    page = page.getNextPage();
}

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.ListOrdersMigrationsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Migrations.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## metrics
<details><summary><code>client.metrics.<a href="/src/api/resources/metrics/client/Client.ts">query</a>({ ...params }) -> Paid.MetricsResult</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Aggregates usage events (the `events` view) or credit movements (the `credits` view) over a window: counts, and on `credits` sums of `amount`, split by any field of the view and optionally by hour, day, week or month. Returns one result with every row and no cursor; a query that could return more than 50,000 rows (groups × periods) is refused before it runs with `invalid_request`, `param` naming what to narrow. Reads the narrowest pre-summed table that holds every grouped and filtered field (`eventName` aside), and raw events otherwise, with the window capped at 31 days, or 90 with a customer filter on a read by name; a `credits` query reads the credit ledger's copy, about a minute behind it, with no window cap; a `metadata` query folds the raw events sharing a value of the payload key `key` names into entities, with the window capped at 31 days, or 90 with a customer filter. `readFrom` says which. A read, sent as a POST because the query is a structured body: it creates nothing and is safe to retry.

Needs `Paid-Beta: metrics=v1`.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.metrics.query({
    view: "events"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.QueryMetricsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Metrics.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.metrics.<a href="/src/api/resources/metrics/client/Client.ts">listViews</a>({ ...params }) -> core.Page<Paid.MetricsView></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Lists what a metrics query can read, `events`, `credits` and `metadata`: each view's fields, the aggregations it supports, the field sets its pre-summed tables hold and the granularities it takes.

Needs `Paid-Beta: metrics=v1`.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const response = await client.metrics.listViews();
for await (const item of response) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.metrics.listViews();
while (page.hasNextPage()) {
    page = page.getNextPage();
}

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.ListViewsMetricsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Metrics.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## meters
<details><summary><code>client.meters.<a href="/src/api/resources/meters/client/Client.ts">list</a>({ ...params }) -> core.Page<Paid.Meter></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Lists meters, each at its latest version. Archived meters are left out unless `includeArchived` is `true`.

Needs `Paid-Beta: meters=v1`.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const response = await client.meters.list();
for await (const item of response) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.meters.list();
while (page.hasNextPage()) {
    page = page.getNextPage();
}

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.ListMetersRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Meters.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.meters.<a href="/src/api/resources/meters/client/Client.ts">create</a>({ ...params }) -> Paid.Meter</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Creates a meter at version 1. A meter turns raw events, or the derived events of an enrichment, into measures that a rate card prices. `inputs` names what the meter reads, `outputs.measures` what it calculates, and `outputs.dimensions` how every measure is split so that each value can have its own rate. A rate card names the meter by its `key`, which must be unique and cannot change.

Needs `Paid-Beta: meters=v1`.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.meters.create({
    inputs: {
        events: [{
                eventNames: ["requests"],
                key: "request"
            }],
        type: "events"
    },
    key: "requests",
    outputs: {
        measures: [{
                aggregation: {
                    type: "count"
                },
                key: "requests",
                unit: "unit"
            }]
    }
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.CreateMeterRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Meters.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.meters.<a href="/src/api/resources/meters/client/Client.ts">retrieve</a>({ ...params }) -> Paid.Meter</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns one meter at its latest version, archived or not. `{meter}` takes the meter's `mtr_` ID or its `key`.

Needs `Paid-Beta: meters=v1`.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.meters.retrieve({
    meter: "meter"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.RetrieveMetersRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Meters.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.meters.<a href="/src/api/resources/meters/client/Client.ts">update</a>({ ...params }) -> Paid.Meter</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Changes the meter's `name`, `description` or `metadata`. Only the fields sent change. An update makes no version: to change what the meter calculates, create a version. `{meter}` takes the meter's `mtr_` ID or its `key`.

Needs `Paid-Beta: meters=v1`.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.meters.update({
    meter: "meter"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.UpdateMeterRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Meters.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.meters.<a href="/src/api/resources/meters/client/Client.ts">listVersions</a>({ ...params }) -> core.Page<Paid.Meter></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Lists the meter's versions in version order, newest first. Each carries its own `createdAt`, the time that version was made. `{meter}` takes the meter's `mtr_` ID or its `key`.

Needs `Paid-Beta: meters=v1`.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const response = await client.meters.listVersions({
    meter: "meter"
});
for await (const item of response) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.meters.listVersions({
    meter: "meter"
});
while (page.hasNextPage()) {
    page = page.getNextPage();
}

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.ListVersionsMetersRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Meters.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.meters.<a href="/src/api/resources/meters/client/Client.ts">createVersion</a>({ ...params }) -> Paid.Meter</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Creates the next version of the meter, from a whole definition (`type: "definition"`) or as a copy of an earlier version (`type: "copy"`). A version is frozen, and it names the exact enrichment version it reads: leave that version out and it reads the latest. A new version calculates from the time it is created and changes no bill until a rate card version names it. `{meter}` takes the meter's `mtr_` ID or its `key`.

Needs `Paid-Beta: meters=v1`.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.meters.createVersion({
    meter: "meter",
    body: {
        type: "definition",
        definition: {
            inputs: {
                events: [{
                        eventNames: ["requests"],
                        key: "request"
                    }],
                type: "events"
            },
            outputs: {
                measures: [{
                        aggregation: {
                            type: "count"
                        },
                        key: "requests",
                        unit: "unit"
                    }]
            }
        }
    }
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.CreateVersionMetersRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Meters.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.meters.<a href="/src/api/resources/meters/client/Client.ts">retrieveVersion</a>({ ...params }) -> Paid.Meter</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns the meter as it is at one version, with that version's `createdAt`. `{meter}` takes the meter's `mtr_` ID or its `key`.

Needs `Paid-Beta: meters=v1`.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.meters.retrieveVersion({
    meter: "meter",
    version: "1"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.RetrieveVersionMetersRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Meters.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.meters.<a href="/src/api/resources/meters/client/Client.ts">backfillVersion</a>({ ...params }) -> Paid.Meter</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Calculates one meter version over stored events from `startsAt`. A version calculates from the time it is created; this is the only way to calculate it further back, and nothing else starts a backfill. It fails with `invalid_request`, naming `startsAt`, when `startsAt` is further back than the backfill limit, or earlier than the enrichment version it reads is backfilled from. A request whose `startsAt` the version's current backfill already covers, running or ready, answers with the version as it is and starts no work. An earlier `startsAt` replaces a ready or failed backfill, and fails with `status_conflict` while a backfill runs. After `failed`, the same `startsAt` runs again. A backfill changes no bill. `{meter}` takes the meter's `mtr_` ID or its `key`.

Needs `Paid-Beta: meters=v1`.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.meters.backfillVersion({
    meter: "meter",
    version: "1",
    startsAt: "2024-01-15T09:30:00Z"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.BackfillRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Meters.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.meters.<a href="/src/api/resources/meters/client/Client.ts">archive</a>({ ...params }) -> Paid.Meter</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Archives the meter, which stops it calculating. It stays readable, because rate cards and invoices name it. A new rate card version cannot name an archived meter, and archiving fails with `resource_in_use` while an active rate card version names it. `{meter}` takes the meter's `mtr_` ID or its `key`.

Needs `Paid-Beta: meters=v1`.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.meters.archive({
    meter: "meter"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.ArchiveMetersRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Meters.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## RateCards
<details><summary><code>client.rateCards.<a href="/src/api/resources/rateCards/client/Client.ts">list</a>({ ...params }) -> core.Page<Paid.RateCard></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Lists rate cards, newest first.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const response = await client.rateCards.list();
for await (const item of response) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.rateCards.list();
while (page.hasNextPage()) {
    page = page.getNextPage();
}

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.ListRateCardsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RateCards.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.rateCards.<a href="/src/api/resources/rateCards/client/Client.ts">create</a>({ ...params }) -> Paid.RateCard</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Creates a rate card with no versions. Its prices go in a version, which you create as a draft and commit.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.rateCards.create({
    key: "exa_api",
    name: "name",
    pricedIn: {
        type: "money",
        currency: "usd"
    },
    product: "prod_7Hc1Za"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.CreateRateCardRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RateCards.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.rateCards.<a href="/src/api/resources/rateCards/client/Client.ts">retrieve</a>({ ...params }) -> Paid.RateCard</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns one rate card by its key.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.rateCards.retrieve({
    rateCard: "exa_api"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.RetrieveRateCardsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RateCards.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.rateCards.<a href="/src/api/resources/rateCards/client/Client.ts">update</a>({ ...params }) -> Paid.RateCard</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Renames a rate card. Prices change only through a new version. An archived rate card can't be renamed.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.rateCards.update({
    rateCard: "exa_api",
    name: "name"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.UpdateRateCardRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RateCards.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.rateCards.<a href="/src/api/resources/rateCards/client/Client.ts">archive</a>({ ...params }) -> Paid.RateCard</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Archives the rate card. Orders already on it keep billing through every version, including scheduled ones, but it can't go on new orders or gain versions. A rate card is never deleted. Archiving an archived rate card changes nothing.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.rateCards.archive({
    rateCard: "exa_api"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.ArchiveRateCardsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RateCards.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.rateCards.<a href="/src/api/resources/rateCards/client/Client.ts">listVersions</a>({ ...params }) -> core.Page<Paid.RateCardVersion></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Lists the card's versions, newest first, each with its own current status. Filter on `startsAt[lte]` and `status=active` to find the version in effect at a time; that version shows its status now, which can differ from `active`.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const response = await client.rateCards.listVersions({
    rateCard: "exa_api"
});
for await (const item of response) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.rateCards.listVersions({
    rateCard: "exa_api"
});
while (page.hasNextPage()) {
    page = page.getNextPage();
}

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.ListVersionsRateCardsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RateCards.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.rateCards.<a href="/src/api/resources/rateCards/client/Client.ts">createVersion</a>({ ...params }) -> Paid.RateCardVersion</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Creates a draft rate card version. Nothing is binding until you commit it.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.rateCards.createVersion({
    rateCard: "exa_api"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.CreateRateCardVersionRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RateCards.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.rateCards.<a href="/src/api/resources/rateCards/client/Client.ts">retrieveVersion</a>({ ...params }) -> Paid.RateCardVersion</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns one version of a rate card, whatever its status.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.rateCards.retrieveVersion({
    rateCard: "exa_api",
    version: "2"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.RetrieveVersionRateCardsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RateCards.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.rateCards.<a href="/src/api/resources/rateCards/client/Client.ts">deleteVersion</a>({ ...params }) -> Paid.DeletedResource</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Discards a draft rate card version. Only a draft can be deleted; a committed one is cancelled instead.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.rateCards.deleteVersion({
    rateCard: "exa_api",
    version: "2"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.DeleteVersionRateCardsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RateCards.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.rateCards.<a href="/src/api/resources/rateCards/client/Client.ts">updateVersion</a>({ ...params }) -> Paid.RateCardVersion</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Edits a draft rate card version, including when it takes effect, and adds a revision. Fields you leave out are kept. Only a draft can be updated.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.rateCards.updateVersion({
    rateCard: "exa_api",
    version: "2"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.UpdateRateCardVersionRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RateCards.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.rateCards.<a href="/src/api/resources/rateCards/client/Client.ts">restoreVersion</a>({ ...params }) -> Paid.RateCardVersion</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Makes an earlier revision of a draft rate card version its latest revision, so an edit can be undone and redone.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.rateCards.restoreVersion({
    rateCard: "exa_api",
    version: "2",
    body: {
        revision: 3
    }
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.RestoreVersionRateCardsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RateCards.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.rateCards.<a href="/src/api/resources/rateCards/client/Client.ts">previewVersion</a>({ ...params }) -> core.Page<Paid.RateCardVersionPreviewRate></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Shows what committing the draft rate card version would do, for its latest revision: each rate added, changed, unchanged or removed with its price before and after, every error that would stop the commit, and the warnings. Every rate comes on one page, and reading it changes nothing. A draft with errors still answers 200; a version that is already committed answers 409 `status_conflict`.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const response = await client.rateCards.previewVersion({
    rateCard: "exa_api",
    version: "2"
});
for await (const item of response) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.rateCards.previewVersion({
    rateCard: "exa_api",
    version: "2"
});
while (page.hasNextPage()) {
    page = page.getNextPage();
}

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.PreviewVersionRateCardsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RateCards.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.rateCards.<a href="/src/api/resources/rateCards/client/Client.ts">commitVersion</a>({ ...params }) -> Paid.RateCardVersion</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Makes a draft rate card version binding. Send the revision you reviewed: the commit fails with 409 `preview_stale` if the draft changed after it. Two rates that match the same readings equally fail with 400 `ambiguous_match`. The version takes effect on its `startsAt`, which must be in the future and after every earlier version's. The version keeps every meter the earlier versions name, at the same or a later meter version (400 `invalid_request` on `meters` otherwise), and a later meter version keeps each priced measure's key and aggregation (400 `meter_measure_changed`) and isn't priced with billing-period tiers (400 `meter_version_tiered_rate`). When a priced measure has no fallback rate, the response carries a `Paid-Warning: no_fallback_rate` header.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.rateCards.commitVersion({
    rateCard: "exa_api",
    version: "2",
    body: {
        revision: 3
    }
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.CommitVersionRateCardsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RateCards.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.rateCards.<a href="/src/api/resources/rateCards/client/Client.ts">cancelVersion</a>({ ...params }) -> Paid.RateCardVersion</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Withdraws a committed rate card version before it takes effect. A version that an order line or a committed migration uses can't be canceled (409 `resource_in_use`, naming what uses it), and neither can one that has taken effect (409 `status_conflict`). Canceling a canceled version changes nothing.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.rateCards.cancelVersion({
    rateCard: "exa_api",
    version: "2"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.CancelRateCardVersionRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RateCards.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.rateCards.<a href="/src/api/resources/rateCards/client/Client.ts">listBacktests</a>({ ...params }) -> core.Page<Paid.Backtest></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Lists a draft version's backtests, newest first.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const response = await client.rateCards.listBacktests({
    rateCard: "exa_api",
    version: "2"
});
for await (const item of response) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.rateCards.listBacktests({
    rateCard: "exa_api",
    version: "2"
});
while (page.hasNextPage()) {
    page = page.getNextPage();
}

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.ListBacktestsRateCardsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RateCards.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.rateCards.<a href="/src/api/resources/rateCards/client/Client.ts">createBacktest</a>({ ...params }) -> Paid.Backtest</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Backtests the draft version's latest revision from `startsAt`. It runs once in the background and stores its results; an edit of the draft marks it stale and never reruns it. Only one backtest runs at a time: a second create while one runs answers 409 `status_conflict`. `startsAt` can't be more than 12 months back or before what the meter versions the draft names have computed back to (400 `invalid_request`, naming `startsAt`). A draft that names a later version of a meter than the versions in effect answers 501 `not_implemented`: backtesting a new meter version is not available yet.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.rateCards.createBacktest({
    rateCard: "exa_api",
    version: "2",
    startsAt: "2024-01-15T09:30:00Z"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.CreateBacktestRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RateCards.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.rateCards.<a href="/src/api/resources/rateCards/client/Client.ts">retrieveBacktest</a>({ ...params }) -> Paid.Backtest</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns one backtest with its status, and `stale` when the draft has changed since it ran.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.rateCards.retrieveBacktest({
    rateCard: "exa_api",
    version: "2",
    backtest: "bt_5Tn2Wq"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.RetrieveBacktestRateCardsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RateCards.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.rateCards.<a href="/src/api/resources/rateCards/client/Client.ts">listBacktestResults</a>({ ...params }) -> core.Page<Paid.BacktestResult></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Pages through a ready backtest's stored results, one row per customer, billing period and currency, with a summary. For a rate card priced in credits a row has `type` `credits` and holds the credits billed and the credits the draft would have drawn, with the money overage next to them: the overage billed and an estimated draft overage, one figure per billing period. Each row's `negotiatedPricingNotCarried` lists the negotiated pricing entries the draft could not fully carry, with their order, key and the rates they lost. Reading them never computes again. A backtest that is still running or has failed answers 409 `status_conflict`.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const response = await client.rateCards.listBacktestResults({
    rateCard: "exa_api",
    version: "2",
    backtest: "bt_5Tn2Wq"
});
for await (const item of response) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.rateCards.listBacktestResults({
    rateCard: "exa_api",
    version: "2",
    backtest: "bt_5Tn2Wq"
});
while (page.hasNextPage()) {
    page = page.getNextPage();
}

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.ListBacktestResultsRateCardsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RateCards.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.rateCards.<a href="/src/api/resources/rateCards/client/Client.ts">listBacktestCustomers</a>({ ...params }) -> core.Page<Paid.BacktestCustomer></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Pages through a ready backtest's stored results as one row per customer and currency, with the whole backtest's `billed`, `draft` and `difference`, the change as a percentage, and the billing period in which the customer's bill changes the most, up or down. The customer with the largest change in one period comes first. `minChangePercent` or `minChangeAmount` keeps the customers with at least one billing period that changes by that much (the credits, for a rate card priced in credits); changing it needs no new backtest. Reading never computes again. A backtest that is still running or has failed answers 409 `status_conflict`.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const response = await client.rateCards.listBacktestCustomers({
    rateCard: "exa_api",
    version: "2",
    backtest: "bt_5Tn2Wq",
    minChangeAmount: 100000,
    minChangePercent: "10"
});
for await (const item of response) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.rateCards.listBacktestCustomers({
    rateCard: "exa_api",
    version: "2",
    backtest: "bt_5Tn2Wq",
    minChangeAmount: 100000,
    minChangePercent: "10"
});
while (page.hasNextPage()) {
    page = page.getNextPage();
}

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.ListBacktestCustomersRateCardsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RateCards.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.rateCards.<a href="/src/api/resources/rateCards/client/Client.ts">listUnpricedUsage</a>({ ...params }) -> core.Page<Paid.UnpricedUsage></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Lists the usage on the rate card's orders that no rate of the version in force prices, one row for each version and set of labels (or meter and measure), with its quantity, the number of orders, and when it was first and last seen. This usage is not billed. `startsAt` and `endsAt` select billing periods: a row includes usage from every billing period that overlaps the window, and usage that arrives after its period was billed appears in the period it is billed in. `firstSeenAt` and `lastSeenAt` are when the usage happened. The window is the last 30 days by default, and no longer than 13 months (400 `invalid_request`, naming the field). Usage that no meter reads isn't listed.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const response = await client.rateCards.listUnpricedUsage({
    rateCard: "exa_api",
    endsAt: "2027-01-01T00:00:00Z",
    startsAt: "2026-12-01T00:00:00Z"
});
for await (const item of response) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.rateCards.listUnpricedUsage({
    rateCard: "exa_api",
    endsAt: "2027-01-01T00:00:00Z",
    startsAt: "2026-12-01T00:00:00Z"
});
while (page.hasNextPage()) {
    page = page.getNextPage();
}

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.ListUnpricedUsageRateCardsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RateCards.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.rateCards.<a href="/src/api/resources/rateCards/client/Client.ts">listUnpricedUsageOrders</a>({ ...params }) -> core.Page<Paid.UnpricedUsageOrder></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Lists the orders that sent the usage of one row of the card's usage without a price, with each order's customer, its quantity, and when it was first and last seen. Name the row by its `version`, its `labels` (one by one as `labels[type]=%22research%22`, each value the JSON value exactly as the row lists it, here the string `research`, percent-encoded) or its `meter` and `measure`, exactly as `listUnpricedUsage` returned them, and send the same `startsAt` and `endsAt`. `startsAt` and `endsAt` select billing periods: a row includes usage from every billing period that overlaps the window, and usage that arrives after its period was billed appears in the period it is billed in. The window is the last 30 days by default, and no longer than 13 months (400 `invalid_request`, naming the field). A row with no such usage in the window is an empty list.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const response = await client.rateCards.listUnpricedUsageOrders({
    rateCard: "exa_api",
    version: 3,
    endsAt: "2027-01-01T00:00:00Z",
    measure: "count",
    meter: "searches",
    startsAt: "2026-12-01T00:00:00Z"
});
for await (const item of response) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.rateCards.listUnpricedUsageOrders({
    rateCard: "exa_api",
    version: 3,
    endsAt: "2027-01-01T00:00:00Z",
    measure: "count",
    meter: "searches",
    startsAt: "2026-12-01T00:00:00Z"
});
while (page.hasNextPage()) {
    page = page.getNextPage();
}

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.ListUnpricedUsageOrdersRateCardsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RateCards.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## RequestLogs
<details><summary><code>client.requestLogs.<a href="/src/api/resources/requestLogs/client/Client.ts">list</a>({ ...params }) -> core.Page<Paid.RequestLog></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

The requests the account made to the API, newest first, each with what it sent and what Paid answered. Covers the last 24 hours unless `createdAt[gte]` says otherwise, and never more than the 30 days the log keeps.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const response = await client.requestLogs.list({
    apiKey: "key_7Rm2Vd",
    errorCode: "resource_missing",
    operation: "createCustomer",
    status: 404
});
for await (const item of response) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.requestLogs.list({
    apiKey: "key_7Rm2Vd",
    errorCode: "resource_missing",
    operation: "createCustomer",
    status: 404
});
while (page.hasNextPage()) {
    page = page.getNextPage();
}

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.ListRequestLogsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RequestLogs.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.requestLogs.<a href="/src/api/resources/requestLogs/client/Client.ts">retrieve</a>({ ...params }) -> Paid.RequestLog</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

One request by the `Request-Id` its response carried. 404 `resource_missing` once it is older than 30 days.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.requestLogs.retrieve({
    requestLog: "requestLog"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.RetrieveRequestLogsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RequestLogs.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## TaxCodes
<details><summary><code>client.taxCodes.<a href="/src/api/resources/taxCodes/client/Client.ts">list</a>({ ...params }) -> core.Page<Paid.TaxCode></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Lists the tax provider's catalog of tax codes, sorted by `code`, each with `active` saying whether it is on the account's list. Six software codes (`SW054001`, `SW054003` to `SW054007`) are on every account's list until removed. `active=true` lists only the account's own codes and does not call the provider, so it includes a code the provider has since retired; any other list reads a page of the provider's active codes, and fails with `tax_provider_unavailable` when the provider can't be reached. Search with `query`.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const response = await client.taxCodes.list();
for await (const item of response) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.taxCodes.list();
while (page.hasNextPage()) {
    page = page.getNextPage();
}

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.ListTaxCodesRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TaxCodes.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.taxCodes.<a href="/src/api/resources/taxCodes/client/Client.ts">retrieve</a>({ ...params }) -> Paid.TaxCode</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns one tax code, on the account's list or not: the account's own copy when it has the code, else the provider's active code. A code in neither is `resource_missing`. `{taxCode}` takes the tax code's `code`, spelled exactly as the provider spells it.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.taxCodes.retrieve({
    taxCode: "SW054005"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.RetrieveTaxCodesRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TaxCodes.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.taxCodes.<a href="/src/api/resources/taxCodes/client/Client.ts">update</a>({ ...params }) -> Paid.TaxCode</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Adds the code to the account's list (`active: true`) or removes it (`active: false`). Adding a code checks it against the provider's catalog and stores the provider's name and description; it fails with `tax_provider_unavailable` when the provider can't be reached. Removing a code fails with `resource_in_use` while a price, the account's default tax code or its discount tax code uses it; the message says which, naming up to 10 products. An update that changes nothing returns the code as it is. `{taxCode}` takes the tax code's `code`, spelled exactly as the provider spells it.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.taxCodes.update({
    taxCode: "SW054005",
    active: true
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.UpdateTaxCodeRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TaxCodes.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## TaxSettings
<details><summary><code>client.taxSettings.<a href="/src/api/resources/taxSettings/client/Client.ts">retrieve</a>() -> Paid.TaxSettings</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns the account's tax settings: whether tax is enabled, the connected provider, and the default and discount tax codes. An account that has never saved its settings gets the defaults (`SW054003` and `PD000000`, tax off) with `updatedAt: null`.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.taxSettings.retrieve();

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**requestOptions:** `TaxSettings.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.taxSettings.<a href="/src/api/resources/taxSettings/client/Client.ts">update</a>({ ...params }) -> Paid.TaxSettings</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Changes only the fields sent: `enabled`, `defaultTaxCode` and `discountTaxCode`. `defaultTaxCode` takes any code on the account's list, and `discountTaxCode` any code on the list or `PD000000`: a code in the provider's catalog that isn't on the list is `resource_not_active`, a code in neither is `reference_not_found`, and when the provider can't be reached to tell them apart the update fails with `tax_provider_unavailable`. Turning tax on needs the provider already connected in the dashboard, else `tax_provider_not_connected`; the API never connects one. A change applies to invoices generated afterwards. An update that changes nothing returns the settings as they are.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.taxSettings.update();

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.UpdateTaxSettingsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TaxSettings.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## currencies
<details><summary><code>client.currencies.<a href="/src/api/resources/currencies/client/Client.ts">list</a>({ ...params }) -> core.Page<Paid.Currency></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Lists every currency Paid supports, by code ascending, each with whether the account has it active and whether it is the default. `active: true` lists only the account's active currencies.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const response = await client.currencies.list();
for await (const item of response) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.currencies.list();
while (page.hasNextPage()) {
    page = page.getNextPage();
}

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.ListCurrenciesRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Currencies.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.currencies.<a href="/src/api/resources/currencies/client/Client.ts">retrieve</a>({ ...params }) -> Paid.Currency</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns one currency by its lowercase ISO 4217 code, with whether the account has it active and whether it is the default. A code that isn't a currency Paid supports is `resource_missing`.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.currencies.retrieve({
    currency: "eur"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.RetrieveCurrenciesRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Currencies.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.currencies.<a href="/src/api/resources/currencies/client/Client.ts">update</a>({ ...params }) -> Paid.Currency</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Makes a currency active or inactive on the account, or makes it the default. Activating one the account never had adds it. The default currency can't be made inactive (`resource_in_use`), and only an active currency can become the default (`resource_not_active`); send `active: true` with `default: true` to do both. The old default stays active. A change to a live account is copied to its test account. An update that changes nothing returns the currency as it is.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.currencies.update({
    currency: "eur"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.UpdateCurrencyRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Currencies.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## TestAdvances
<details><summary><code>client.testAdvances.<a href="/src/api/resources/testAdvances/client/Client.ts">create</a>({ ...params }) -> Paid.TestAdvance</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Bills a test-mode order up to `advanceTo`, ahead of wall time. The advance starts `pending`. Billing waits until it has processed `expectedEvents` of the order's events (billed each on one of the order's fees, or found that it matches none of them), then bills every billing period of the order that ends on or before `advanceTo`, and the advance ends `completed` with the invoices it built. If billing can't by `deadlineAt`, 15 minutes after the advance was created, it ends `incomplete`, and it ends `incomplete` at once if billing refuses it for good, such as when the order was deleted since. A live account is refused with `test_mode_required`, an `order` that isn't an `ord_` ID of the account with `reference_not_found`, a draft order with `resource_not_active`, and an `advanceTo` before today (UTC), after the day after the order's end date, or more than 24 months past the later of today and the order's earliest open billing period with `invalid_request`. Advancing to a day the order already reached bills nothing and completes.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.testAdvances.create({
    advanceTo: "2027-02-01",
    expectedEvents: 1200,
    order: "ord_8HqL2xT"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.CreateTestAdvanceRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TestAdvances.IdempotentRequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.testAdvances.<a href="/src/api/resources/testAdvances/client/Client.ts">retrieve</a>({ ...params }) -> Paid.TestAdvance</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Returns one test advance by its `tadv_` ID: its `status`, how many of the order's events billing has processed and billed, and the invoices it built. Poll it until `status` is no longer `pending`. An ID of another account is `resource_missing`.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.testAdvances.retrieve({
    testAdvance: "testAdvance"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Paid.RetrieveTestAdvancesRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TestAdvances.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>
