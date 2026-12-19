export type LearningTrack =
  | "Web foundations"
  | "TypeScript"
  | "React"
  | "Data systems"
  | "System design"
  | "AI engineering";

export interface LearningCourse {
  id: string;
  index: string;
  title: string;
  level: "Foundation" | "Intermediate" | "Advanced";
  duration: string;
  lessons: number;
  track: LearningTrack;
  description: string;
  outcome: string;
  modules: readonly string[];
  docsUrl: string;
  docsLabel: string;
}

export interface LearningQuestion {
  id: string;
  track: LearningTrack;
  level: "Foundation" | "Intermediate" | "Advanced";
  prompt: string;
  options: readonly string[];
  answerIndex: number;
  explanation: string;
  takeaway: string;
}

export const learningCourses: readonly LearningCourse[] = [
  {
    id: "web-foundations",
    index: "01",
    title: "Build for the web",
    level: "Foundation",
    duration: "4 weeks",
    lessons: 18,
    track: "Web foundations",
    description: "Learn the browser’s mental model before reaching for a framework.",
    outcome: "Ship an accessible, resilient interface with semantic HTML, responsive CSS, and thoughtful network behavior.",
    modules: ["Semantic structure", "Responsive layout", "Accessibility", "Browser & network"],
    docsUrl: "https://developer.mozilla.org/en-US/docs/Learn_web_development",
    docsLabel: "MDN Learn",
  },
  {
    id: "typescript",
    index: "02",
    title: "TypeScript, deliberately",
    level: "Foundation",
    duration: "3 weeks",
    lessons: 15,
    track: "TypeScript",
    description: "Model uncertainty clearly and make invalid states hard to represent.",
    outcome: "Design safer APIs with narrowing, discriminated unions, generics, and useful compiler feedback.",
    modules: ["Types that communicate", "Narrowing", "Generics", "Runtime boundaries"],
    docsUrl: "https://www.typescriptlang.org/docs/",
    docsLabel: "TypeScript Handbook",
  },
  {
    id: "react",
    index: "03",
    title: "React systems",
    level: "Intermediate",
    duration: "4 weeks",
    lessons: 20,
    track: "React",
    description: "Move from components to predictable user interfaces and meaningful state boundaries.",
    outcome: "Build maintainable React features with composable state, effects that synchronize, and accessible interactions.",
    modules: ["State architecture", "Effects", "Performance", "Accessible UI"],
    docsUrl: "https://react.dev/learn",
    docsLabel: "React Learn",
  },
  {
    id: "data-systems",
    index: "04",
    title: "Data that lasts",
    level: "Intermediate",
    duration: "3 weeks",
    lessons: 16,
    track: "Data systems",
    description: "Design relational data models that support real product questions over time.",
    outcome: "Choose keys and constraints, write reliable queries, and reason about indexes and transactions.",
    modules: ["Modeling", "SQL queries", "Indexes", "Transactions"],
    docsUrl: "https://www.postgresql.org/docs/current/tutorial.html",
    docsLabel: "PostgreSQL tutorial",
  },
  {
    id: "system-design",
    index: "05",
    title: "Systems under load",
    level: "Advanced",
    duration: "5 weeks",
    lessons: 22,
    track: "System design",
    description: "Learn to make explicit, testable trade-offs when a system must grow.",
    outcome: "Frame requirements, identify bottlenecks, and select storage, caching, and consistency strategies with intent.",
    modules: ["Requirements", "Capacity", "Reliability", "Trade-offs"],
    docsUrl: "https://web.dev/learn/",
    docsLabel: "web.dev Learn",
  },
  {
    id: "ai-engineering",
    index: "06",
    title: "Practical AI engineering",
    level: "Intermediate",
    duration: "4 weeks",
    lessons: 19,
    track: "AI engineering",
    description: "Turn models into useful product systems with evaluation, retrieval, and responsible iteration.",
    outcome: "Build an evaluation-first AI workflow that treats data quality, latency, and failure modes as product concerns.",
    modules: ["Evaluation", "Retrieval", "Inference", "Safety"],
    docsUrl: "https://huggingface.co/learn",
    docsLabel: "Hugging Face Learn",
  },
];

export const learningQuestions: readonly LearningQuestion[] = [
  {
    id: "web-semantic-button",
    track: "Web foundations",
    level: "Foundation",
    prompt: "A control changes the content of a page without navigating anywhere. Which HTML element is the right default?",
    options: ["<a>", "<button>", "<div role=\"button\">", "<span>"],
    answerIndex: 1,
    explanation: "A native button communicates an in-page action to assistive technology and includes keyboard behavior by default. A link is for navigation to a destination.",
    takeaway: "Choose native semantic controls before adding ARIA roles.",
  },
  {
    id: "web-layout-shift",
    track: "Web foundations",
    level: "Intermediate",
    prompt: "An image loading late causes the text below it to jump. What is the most direct way to prevent this layout shift?",
    options: ["Use a larger z-index", "Reserve its dimensions with width and height or an aspect ratio", "Load the image only on hover", "Put the image in a fixed-position container"],
    answerIndex: 1,
    explanation: "The browser can reserve space before the image loads when it knows the image dimensions or container aspect ratio, preventing nearby content from moving.",
    takeaway: "Reserve space for asynchronous content to protect visual stability.",
  },
  {
    id: "ts-union-narrowing",
    track: "TypeScript",
    level: "Foundation",
    prompt: "A result is either { status: 'ok', data: User } or { status: 'error', message: string }. What makes accessing data safe?",
    options: ["Cast the value to User", "Check result.status before accessing result.data", "Mark data as any", "Use a non-null assertion"],
    answerIndex: 1,
    explanation: "The status field is a discriminant. Checking it narrows the union so TypeScript knows which properties exist in that branch.",
    takeaway: "Use discriminated unions to model mutually exclusive states.",
  },
  {
    id: "ts-runtime-boundary",
    track: "TypeScript",
    level: "Intermediate",
    prompt: "A JSON response is typed as User after fetch(). What has TypeScript actually verified at runtime?",
    options: ["Every property in the response matches User", "Nothing about the JSON shape; the annotation only affects static checking", "The response came from a trusted server", "The request cannot fail"],
    answerIndex: 1,
    explanation: "Type annotations are removed at runtime. Data from a network, form, or storage boundary needs runtime validation before the application can trust its shape.",
    takeaway: "Validate untrusted data at the boundary, then use types inside it.",
  },
  {
    id: "react-derived-state",
    track: "React",
    level: "Foundation",
    prompt: "A filtered list can be calculated from products and a selected category. Where should the filtered list usually live?",
    options: ["As separate state updated by an effect", "As a value derived during render, optionally memoized", "In a module-level mutable variable", "Only in the DOM"],
    answerIndex: 1,
    explanation: "When a value is fully determined by existing state and props, deriving it during render avoids synchronization bugs and duplicate sources of truth.",
    takeaway: "Store the source of truth; derive everything else.",
  },
  {
    id: "react-effect-purpose",
    track: "React",
    level: "Intermediate",
    prompt: "Which task is a strong fit for useEffect?",
    options: ["Formatting a date for display", "Calculating a total from cart items", "Synchronizing a chat connection with the selected room", "Choosing a class name from a boolean"],
    answerIndex: 2,
    explanation: "Effects synchronize React with an external system such as a network connection, browser API, timer, or third-party widget. Pure render calculations do not need one.",
    takeaway: "Use effects to synchronize with systems outside React.",
  },
  {
    id: "data-foreign-key",
    track: "Data systems",
    level: "Foundation",
    prompt: "What is the main role of a foreign-key constraint on orders.customer_id?",
    options: ["It automatically makes all queries faster", "It prevents an order from referring to a customer that does not exist", "It encrypts customer records", "It sorts orders by creation time"],
    answerIndex: 1,
    explanation: "A foreign key protects referential integrity: a relationship must point to a valid referenced row, subject to the relationship’s delete and update rules.",
    takeaway: "Use constraints to make data integrity a database responsibility.",
  },
  {
    id: "data-index-tradeoff",
    track: "Data systems",
    level: "Intermediate",
    prompt: "A query frequently filters orders by customer_id and orders results by created_at. Which index is most likely to help?",
    options: ["An index on created_at only", "A composite index on (customer_id, created_at)", "An index on every column", "No index; indexes only affect writes"],
    answerIndex: 1,
    explanation: "A composite index ordered by the equality filter first and the sort key second can support both parts of this common access pattern.",
    takeaway: "Design indexes around real query shapes, not columns in isolation.",
  },
  {
    id: "system-requirements",
    track: "System design",
    level: "Foundation",
    prompt: "What should happen before choosing a database or message queue for a new system?",
    options: ["Pick the technology used by the last project", "Estimate scale, latency, consistency, and failure requirements", "Add a cache everywhere", "Create every microservice first"],
    answerIndex: 1,
    explanation: "Architecture should answer concrete product and operational requirements. Without them, technology choices are guesses rather than explicit trade-offs.",
    takeaway: "Requirements are the input to architecture—not an afterthought.",
  },
  {
    id: "system-idempotency",
    track: "System design",
    level: "Advanced",
    prompt: "Why is an idempotency key valuable for a payment creation endpoint?",
    options: ["It makes the payment response smaller", "It ensures repeated retries of the same intended request do not create duplicate charges", "It removes the need for authentication", "It guarantees global transaction ordering"],
    answerIndex: 1,
    explanation: "Networks can retry requests after timeouts. An idempotency key lets the server recognize the logical operation and return the original outcome rather than performing it again.",
    takeaway: "Design important writes to be safe under retries.",
  },
  {
    id: "ai-evaluation",
    track: "AI engineering",
    level: "Foundation",
    prompt: "Before changing prompts or models for an AI feature, what provides the most reliable way to compare iterations?",
    options: ["A few memorable manual examples", "A versioned evaluation set with task-relevant success criteria", "The model’s parameter count", "A longer system prompt"],
    answerIndex: 1,
    explanation: "A representative, versioned evaluation set makes improvement measurable and reduces the risk of optimizing for anecdotes or introducing regressions.",
    takeaway: "Evaluate before and after every meaningful model-system change.",
  },
  {
    id: "ai-retrieval",
    track: "AI engineering",
    level: "Intermediate",
    prompt: "What is the primary purpose of retrieval in a retrieval-augmented generation system?",
    options: ["To make a model’s weights smaller", "To provide relevant, current source context for a specific request", "To replace all model evaluations", "To guarantee every generated statement is correct"],
    answerIndex: 1,
    explanation: "Retrieval selects context from a knowledge source at request time. It can ground an answer, but quality still depends on retrieval, instructions, and verification.",
    takeaway: "Treat retrieval quality and source attribution as first-class product concerns.",
  },
];
