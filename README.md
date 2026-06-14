# @n8n-dev/n8n-nodes-docker-hub

![docker-hub Banner](banner.svg)

[![npm version](https://img.shields.io/npm/v/@n8n-dev/n8n-nodes-docker-hub.svg)](https://www.npmjs.com/package/@n8n-dev/n8n-nodes-docker-hub)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

**Stop writing docker-hub API integrations by hand.**

Every time you connect n8n to docker-hub, you waste hours mapping endpoints, defining parameters, and debugging schemas. You copy-paste from docs, fix edge cases, and pray nothing breaks.

**What if connecting n8n to docker-hub took 5 minutes, not half a day?**

This node gives you **9+ resources** out of the box: **Resources**, **Rate Limiting**, **Authentication**, **Access Tokens**, **Images**, and 4 more: with full CRUD operations, typed parameters, and zero manual configuration.

---

## What You Get

- **Zero boilerplate**: Resources, operations, and fields are pre-configured and ready to use
- **Full CRUD**: Create, read, update, and delete support where the API allows it
- **Typed parameters**: No more guessing field types
- **Built-in auth**: API key authentication, ready to go
- **Declarative**: Native n8n performance, no custom execute() overhead

---

## Install

```bash
npm install @n8n-dev/n8n-nodes-docker-hub
```

**Or in n8n:**
1. **Settings → Community Nodes → Install**
2. Search: `@n8n-dev/n8n-nodes-docker-hub`
3. Click **Install**

---

## Quick Start

1. Install the node (above)
2. Add credentials: **docker-hub API** → paste your API key
3. Drag the **docker-hub** node into your workflow
4. Pick a resource → pick an operation → done.

That's it. No configuration files. No code. It just works.

---

## Resources

<details>
<summary><b>Authentication</b> (2 operations)</summary>

- Post Second factor authentication
- Post Create an authentication token

</details>

<details>
<summary><b>Access Tokens</b> (4 operations)</summary>

- Get a list of personal access tokens
- Post Create a personal access token
- Delete a personal access token
- Patch Update a personal access token

</details>

<details>
<summary><b>Images</b> (4 operations)</summary>

- Post Delete images
- Get details of repository s images
- Get summary of repository s images
- Get image s tags

</details>

<details>
<summary><b>Audit Logs</b> (2 operations)</summary>

- Get Returns list of audit log events
- Get Returns list of audit log actions

</details>

<details>
<summary><b>Org Settings</b> (2 operations)</summary>

- Get organization settings
- Put Update organization settings

</details>

<details>
<summary><b>Repositories</b> (2 operations)</summary>

- Get List repository tags
- Head Check repository tags

</details>

<details>
<summary><b>Scim</b> (6 operations)</summary>

- Get List resource types
- Get List schemas
- Get service provider config
- Get List users
- Post Create user
- Put Update a user

</details>

---

## Why This Node?

**Without this node:**
- Hours of manual API integration
- Copy-pasting from docker-hub docs
- Debugging auth, pagination, error handling
- Maintaining your own client code

**With this node:**
- Install → configure → use. 5 minutes.
- Auto-generated from the official docker-hub OpenAPI spec
- Always up to date when the API changes
- Native n8n performance

---

## Auto-Generated
This node was auto-generated from the official **docker-hub** OpenAPI specification using
[@n8n-dev/n8n-openapi-node-ultimate](https://github.com/kelvinzer0/n8n-openapi-node-ultimate),
then validated against the live API so you get accurate types and real parameters, not guesswork.

When the docker-hub API updates, this node updates too.

---


## License

MIT © [kelvinzer0](https://github.com/n8n-code)
