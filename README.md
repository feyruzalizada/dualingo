# Welcome to 04 Type Safe Development
***

## Task
Build a type-safe classroom chat system for Duolingo using advanced TypeScript patterns. The challenge was making a generic `Message<T>` component that works across 10 different language courses, implementing runtime validation with Zod, and ensuring content safety without breaking performance.

## Description
Solved using Next.js App Router with strict TypeScript. Messages use a generic type `Message<T extends TextContent>` that covers all language courses. Zod schemas handle runtime validation on both the client form and the API route. React Hook Form with `zodResolver` powers the message input. Content filtering runs before every message reaches state. Type guards `isTeacher()` and `isFlagged()` handle safe runtime checks. A class-based `ErrorBoundary` catches rendering crashes gracefully.

## Installation
```
npm install
```

## Usage
```
npm run dev
```
Open [http://localhost:3000](http://localhost:3000). Pick a language course from the sidebar and start chatting. Try sending a message with the word "spam" to see content filtering in action.

### The Core Team


<span><i>Made at <a href='https://qwasar.io'>Qwasar SV -- Software Engineering School</a></i></span>
<span><img alt='Qwasar SV -- Software Engineering School's Logo' src='https://storage.googleapis.com/qwasar-public/qwasar-logo_50x50.png' width='20px' /></span>
