// data/learningContent.js
// Structured content for learning paths: modules, lessons, and practice activities.
// For brevity, only a few paths are fully fleshed out; others contain placeholder structures.

export const learningContent = {
  lp1: {
    // JavaScript Developer
    modules: [
      {
        id: 'm1',
        title: 'JavaScript Basics',
        description: 'Fundamental concepts, syntax, and data types.',
        estimatedDuration: '5h',
        objectives: [
          'Understand variables and data types',
          'Control flow statements',
          'Functions and scope',
        ],
        lessons: [
          {
            id: 'l1',
            title: 'Variables and Types',
            introduction: 'Learn about var, let, const and primitive types.',
            objectives: ['Identify primitive types', 'Declare variables correctly'],
            content: `JavaScript provides several ways to store data.\n\n### Primitive Types\n- **Number**: e.g., 42, 3.14\n- **String**: text enclosed in quotes\n- **Boolean**: true or false\n- **undefined** and **null**\n\n### Declaring Variables\n- **var**: function scoped, hoisted.\n- **let**: block scoped, not hoisted.\n- **const**: block scoped, immutable binding.`,
            keyConcepts: ['var vs let vs const', 'Type coercion'],
            examples: [
              { code: `let count = 0;\ncount++; // 1`, explanation: 'Using let for block scoped variable.' },
            ],
            summary: 'Variables store data; choose let/const over var for modern code.',
            nextSteps: 'Proceed to control flow statements.',
          },
          {
            id: 'l2',
            title: 'Control Flow',
            introduction: 'If statements, loops, and switch cases.',
            objectives: ['Write conditional logic', 'Iterate over collections'],
            content: `### Conditional Statements\n- **if / else**\n- **switch**\n\n### Loops\n- **for**, **while**, **do...while**, **for...of**, **for...in**`,
            keyConcepts: ['Conditional evaluation', 'Loop constructs'],
            examples: [
              { code: `for (let i = 0; i < 5; i++) {\n  console.log(i);\n}`, explanation: 'Simple for loop.' },
            ],
            summary: 'Control flow determines which code runs.',
            nextSteps: 'Learn about functions.',
          },
        ],
        practice: [
          {
            id: 'p1',
            type: 'mcq',
            question: 'Which keyword creates a block‑scoped variable?',
            options: ['var', 'let', 'const', 'static'],
            correctAnswer: 1,
            explanation: 'let creates a block‑scoped variable; const also does but is immutable.',
          },
        ],
      },
      {
        id: 'm2',
        title: 'Modern JavaScript',
        description: 'ES6+ features, modules, and async patterns.',
        estimatedDuration: '6h',
        objectives: [
          'Use arrow functions',
          'Understand imports/exports',
          'Handle asynchronous code with promises and async/await',
        ],
        lessons: [
          {
            id: 'l3',
            title: 'Arrow Functions',
            introduction: 'Concise function syntax and lexical this.',
            objectives: ['Write arrow functions', 'Explain lexical this'],
            content: `
### Arrow Function Syntax\n```js\nconst add = (a, b) => a + b;\n```\n\nArrow functions do not have their own **this**; they inherit it from the surrounding scope.`,
            keyConcepts: ['Implicit return', 'Lexical this'],
            examples: [],
            summary: 'Arrow functions provide a shorter syntax and lexical this binding.',
            nextSteps: 'Explore modules.',
          },
        ],
        practice: [
          {
            id: 'p2',
            type: 'mcq',
            question: 'What does the following code log?\n```js\nconst obj = {\n  value: 42,\n  getValue: () => this.value\n};\nconsole.log(obj.getValue());\n```',
            options: ['42', 'undefined', 'null', 'ReferenceError'],
            correctAnswer: 1,
            explanation: 'Arrow functions capture **this** from the outer scope, which is not the object itself, so **this.value** is undefined.',
          },
        ],
      },
    ],
  },
  // Additional paths can have placeholder structures
  lp2: {
    modules: [],
  },
  lp3: {
    modules: [],
  },
  lp4: {
    modules: [],
  },
};
