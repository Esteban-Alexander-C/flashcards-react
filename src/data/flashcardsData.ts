import type { Flashcard } from "../types/flashcard";

export const Flashcard_Data: Flashcard[] = [
    {
    id: 1,
    category: 'JavaScript',
    question: 'What is the difference between == and === in JavaScript?',
    answer:
      '== compares values after performing type coercion, whereas === (strict equality) compares both value and data type without converting them.',
    },
    {
    id: 2,
    category: 'JavaScript',
    question: 'What is a closure in JavaScript?',
    answer:
      'A closure is a function that retains access to variables from its outer lexical scope even after the outer function has finished executing.',
    },
    {
    id: 3,
    category: 'JavaScript',
    question: 'What is the main difference between Array.map() and Array.forEach()?',
    answer:
    'map() transforms each element and returns a brand-new array of the same length, while forEach() executes a callback for side effects and returns undefined.',
    },
    {
    id: 4,
    category: 'React',
    question: 'What are Props in React and are they mutable?',
    answer:
      'Props (properties) are read-only inputs passed from a parent component to a child component. They are immutable inside the child component.',
    },
    {
    id: 5,
    category: 'React',
    question: 'What is the difference between State and Props?',
    answer:
      'Props are external data passed down from a parent component, whereas State is internal, mutable data managed within the component itself using hooks like useState.',
    },
    {
    id: 6,
    category: 'React',
    question: 'Why does React require a unique "key" prop when rendering lists?',
    answer:
      'Keys help React identify which list items have changed, been added, or been removed during reconciliation, optimizing DOM updates and preserving component state.',
    },
    {
    id: 7,
    category: 'TypeScript',
    question: 'When should you prefer an interface over a type alias in TypeScript?',
    answer:
      'Interfaces are ideal for defining object shapes and component props because they can be extended with "extends" and support declaration merging.',
    },
    {
    id: 8,
    category: 'TypeScript',
    question: 'What is a Union Type in TypeScript?',
    answer:
    'A Union Type (written with |) allows a variable or property to hold values of several specified types, such as string | number or literal string options.',
    },
]