# Firestore invoked Functions

This allows you to invoke functions in response to events within Firestore such as: write, create, update or delete.

Parameters:

- `type` must be `"firestore"`
- `document` the path of the firestore document. Wildcards such as `collection/{doc}` are supported.
- Optional: `database` the Firestore database. Defaults to `(default)`.
- Optional: `firestoreEvent` can be one of: `write` (default), `create`, `update` or `delete`

## Code sample

```typescript
import { EventFunction } from "@google-cloud/functions-framework/build/src/functions";
import { GcpConfig } from "@space48/cloud-seed";

const fn: EventFunction = (data) => {
  console.log("This is a firestore triggered function", data);
};

export default fn;

export const runtimeConfig: GcpConfig = {
  cloud: "gcp",
  type: "firestore",
  document: "collection/{doc}",
  // Optional event type (defaults to 'write').
  firestoreEvent: "create"
};
```

## Gen2 functions

Gen2 Firestore functions are triggered through Eventarc and receive a single
[CloudEvent](https://github.com/cloudevents/spec) argument instead of the `(event, context)` pair used by gen1.
Document paths containing a wildcard (`{doc}` or `*`) are matched with the `match-path-pattern` operator;
paths without a wildcard are matched exactly.

Notes:

- The function must be in the same location as the Firestore database, otherwise the trigger cannot be created.
- The CloudEvent `data` is a protobuf encoded `google.events.cloud.firestore.v1.DocumentEventData`
  (`application/protobuf`), not JSON. It has to be decoded with the protobuf definitions from
  [google-cloudevents](https://github.com/googleapis/google-cloudevents), for example using
  [`protobufjs`](https://www.npmjs.com/package/protobufjs).
- The changed document path is also available from the `document` attribute of the CloudEvent.
