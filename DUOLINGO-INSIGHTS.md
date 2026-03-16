# Duolingo Engineering Insights

## What I Learned

### TypeScript Generics
Using `Message<T extends TextContent>` was the key insight. Instead of making separate types for every kind of message, one generic type covers all cases. The constraint `T extends TextContent` guarantees the `text` field always exists, so components can safely render it without extra checks.

### Zod + React Hook Form
Connecting Zod schemas to React Hook Form via `zodResolver` removes a lot of duplication. You define validation once in the schema and both the form and the API use the same rules. Any mismatch gets caught at compile time.

### Type Guards
`isTeacher(user)` and `isFlagged(msg)` make conditional rendering cleaner. Instead of checking `user.role === "teacher"` inline everywhere, the guard narrows the type and keeps components readable.

### Runtime vs Compile-time Safety
TypeScript catches mistakes during development but can't protect against bad data coming from outside (API calls, user input). Zod fills that gap — it validates data at runtime and throws clear errors when something doesn't match the schema.

### Content Filtering Architecture
Running the filter on the client before the API call gives instant feedback. Running it again on the API route (`/api/messages`) prevents anyone from bypassing the UI and posting directly to the endpoint.

### Error Boundaries
Class-based `ErrorBoundary` is still the only way to catch render errors in React. Wrapping `ChatRoom` in it means a crash in the chat doesn't take down the whole sidebar and course navigation.

## Challenges

The trickiest part was making `MessageItem` fully generic. Getting TypeScript to accept `Message<T>` as a prop while keeping the component reusable required understanding how generic constraints flow through component props.

Syncing the Zod `languageSchema` enum with the `Language` union type was also something to get right — using `z.infer<typeof languageSchema>` as the source of truth avoids having two separate lists to keep in sync.

