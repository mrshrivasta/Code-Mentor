import type { TopicContent } from "../types"
import { pythonVariables } from "./python-variables"
import { javascriptFunctions } from "./javascript-functions"
import { javaOop } from "./java-oop"
import { cppOperators } from "./cpp-operators"
import { rustErrorHandling } from "./rust-error-handling"

/**
 * Per-(language, topic) full lesson overrides. The default template is still
 * used for the 1500+ other combinations; these five replace the template
 * with hand-written, in-depth content.
 *
 * Shape: LESSON_OVERRIDES[langSlug][topicSlug] = Partial<TopicContent>
 */
export const LESSON_OVERRIDES: Record<string, Record<string, Partial<TopicContent>>> = {
  python: {
    variables: pythonVariables,
  },
  javascript: {
    functions: javascriptFunctions,
  },
  java: {
    oop: javaOop,
  },
  cpp: {
    operators: cppOperators,
  },
  rust: {
    "error-handling": rustErrorHandling,
  },
}

export function getLessonOverride(langSlug: string, topicSlug: string): Partial<TopicContent> | null {
  return LESSON_OVERRIDES[langSlug]?.[topicSlug] ?? null
}
