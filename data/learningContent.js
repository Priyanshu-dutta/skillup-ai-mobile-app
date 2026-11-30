// data/learningContent.js
// Structured learning path content: modules, lessons, and practice activities.

export const learningContent = {
  lp1: {
    // JavaScript Developer
    modules: [
      {
        id: 'm1',
        title: 'JavaScript Basics',
        description: 'Fundamental concepts, syntax, variables, and control flow.',
        estimatedDuration: '5h',
        objectives: [
          'Understand variables, scopes, and primitive data types',
          'Master conditionals and loop structures',
          'Write modular functions and understand block scope',
        ],
        lessons: [
          {
            id: 'l1',
            title: 'Variables, Scope & Primitive Types',
            introduction: 'Master modern variable declarations and data types in JavaScript.',
            objectives: ['Differentiate var, let, and const', 'Understand primitive types and mutability'],
            content: `JavaScript variables hold data values. In modern ES6+ development, 'let' and 'const' replace legacy 'var'.\n\n### Variable Declarations\n- **const**: Block-scoped, cannot be reassigned. Use by default.\n- **let**: Block-scoped, reassignable. Use for counters and accumulators.\n- **var**: Function-scoped, hoisted. Avoid in modern code.\n\n### Primitive Types\nJavaScript includes 7 primitive types:\n1. **Number**: Floats and integers (e.g., 42, 3.14)\n2. **String**: Immutable text sequence (e.g., 'Hello')\n3. **Boolean**: true or false\n4. **Null**: Intentional absence of value\n5. **Undefined**: Variable declared but not assigned\n6. **Symbol**: Unique identifier\n7. **BigInt**: Arbitrary-precision integers`,
            keyConcepts: ['Block scope vs function scope', 'Hoisting semantics', 'Type coercion'],
            examples: [
              {
                code: `const appName = "SkillUp AI";\nlet currentStreak = 3;\ncurrentStreak += 1;\nconsole.log(appName, currentStreak); // "SkillUp AI" 4`,
                explanation: 'Using const for unchanging values and let for dynamic counters.',
              },
            ],
            summary: 'Always prefer const, use let when mutation is required, and avoid var.',
            nextSteps: 'Proceed to conditional logic and loop iterations.',
          },
          {
            id: 'l2',
            title: 'Control Flow & Loops',
            introduction: 'Direct the execution flow using conditionals and efficient loops.',
            objectives: ['Implement if/else and switch statements', 'Choose appropriate iteration loops'],
            content: `Control flow statements dictate which code branches execute based on evaluated boolean conditions.\n\n### Conditionals\n- **if / else if / else**: Evaluates sequential expressions\n- **ternary operator**: concise conditional (condition ? a : b)\n- **switch**: strict equality match across discrete values\n\n### Iteration Structures\n- **for**: Standard indexed iteration\n- **for...of**: Iterate over iterable items (Arrays, Strings)\n- **for...in**: Enumerate object property keys`,
            keyConcepts: ['Truthy & Falsy values', 'Short-circuit evaluation', 'Loop termination (break/continue)'],
            examples: [
              {
                code: `const scores = [85, 92, 78];\nfor (const score of scores) {\n  if (score >= 90) console.log("High Honors:", score);\n}`,
                explanation: 'for...of loop cleanly extracts array values without manual index tracking.',
              },
            ],
            summary: 'Control structures guide logic; use for...of for arrays and ternary operators for simple inline checks.',
            nextSteps: 'Explore ES6 arrow functions and modular architecture.',
          },
        ],
        practice: [
          {
            id: 'p1',
            type: 'mcq',
            question: 'Which statement correctly creates a block-scoped constant in JavaScript?',
            options: ['var PI = 3.14;', 'let constant PI = 3.14;', 'const PI = 3.14;', 'define(PI, 3.14);'],
            correctAnswer: 2,
            explanation: 'The const keyword defines a block-scoped identifier that cannot be reassigned.',
          },
        ],
      },
      {
        id: 'm2',
        title: 'Modern JavaScript & ES6+',
        description: 'Arrow functions, destructuring, modules, and async patterns.',
        estimatedDuration: '6h',
        objectives: [
          'Use arrow functions and lexical this binding',
          'Employ destructuring and spread/rest operators',
          'Handle asynchronous events with Promises and async/await',
        ],
        lessons: [
          {
            id: 'l3',
            title: 'Arrow Functions & Lexical Scope',
            introduction: 'Write concise functional code with predictable scope resolution.',
            objectives: ['Write arrow function expressions', 'Understand lexical this binding'],
            content: `Arrow functions provide a concise syntax and do not bind their own 'this', 'arguments', or 'super'.\n\n### Syntax Variants\n- Single param: x => x * 2\n- Multiple params: (a, b) => a + b\n- Block body: (a, b) => { return a + b; }\n\n### Lexical This\nTraditional functions bind 'this' to caller context. Arrow functions retain the 'this' value of the enclosing lexical context.`,
            keyConcepts: ['Implicit return', 'Lexical this preservation', 'Non-constructible functions'],
            examples: [
              {
                code: `const numbers = [1, 2, 3, 4];\nconst squared = numbers.map(n => n * n);\nconsole.log(squared); // [1, 4, 9, 16]`,
                explanation: 'Implicit return makes array transformations concise and declarative.',
              },
            ],
            summary: 'Arrow functions simplify callbacks and keep this bound to outer scope.',
            nextSteps: 'Advance to Promises and Async/Await.',
          },
        ],
        practice: [
          {
            id: 'p2',
            type: 'mcq',
            question: 'What is true about Arrow Functions regarding "this"?',
            options: [
              'They bind their own this keyword based on invocation.',
              'They inherit this from the surrounding lexical scope.',
              'They cannot access variables from parent scopes.',
              'They always bind this to the global object.',
            ],
            correctAnswer: 1,
            explanation: 'Arrow functions capture "this" from the lexical environment in which they are defined.',
          },
        ],
      },
    ],
  },

  lp2: {
    // Python Developer
    modules: [
      {
        id: 'm1',
        title: 'Python Fundamentals',
        description: 'Core syntax, variables, data structures, and functions.',
        estimatedDuration: '6h',
        objectives: [
          'Master Python indentation and syntax rules',
          'Utilize Lists, Dictionaries, and Tuples efficiently',
          'Define robust reusable functions',
        ],
        lessons: [
          {
            id: 'l1',
            title: 'Python Syntax & Data Structures',
            introduction: 'Get started with Python clean syntax and core data collections.',
            objectives: ['Declare variables dynamically', 'Manipulate lists and dictionaries'],
            content: `Python is dynamically typed and emphasizes readability through significant whitespace.\n\n### Key Data Structures\n- **List**: Ordered, mutable sequence: [1, 2, 3]\n- **Tuple**: Ordered, immutable collection: (1, 2, 3)\n- **Dict**: Key-value pairs: {'name': 'SkillUp', 'level': 5}\n- **Set**: Unordered collection of unique items: {1, 2, 3}`,
            keyConcepts: ['Zero-indexing', 'List comprehensions', 'Dynamic typing'],
            examples: [
              {
                code: `skills = ["Python", "JavaScript", "SQL"]\nuppercase = [s.upper() for s in skills]\nprint(uppercase) # ['PYTHON', 'JAVASCRIPT', 'SQL']`,
                explanation: 'List comprehensions provide an expressive way to transform collections.',
              },
            ],
            summary: 'Python collections are expressive; use list comprehensions and dictionaries for data transformation.',
            nextSteps: 'Explore Python control flow and error handling.',
          },
          {
            id: 'l2',
            title: 'Functions & Error Handling',
            introduction: 'Structure Python applications with reusable functions and try-except blocks.',
            objectives: ['Define functions with default parameters', 'Catch and handle exceptions cleanly'],
            content: `Functions in Python are defined with the 'def' keyword. Python treats functions as first-class citizens.\n\n### Error Handling\nWrap vulnerable operations in 'try...except...finally' blocks to prevent runtime crashes.`,
            keyConcepts: ['*args and **kwargs', 'Exception hierarchy', 'Clean exit with finally'],
            examples: [
              {
                code: `def calculate_xp(lessons_count, bonus=10):\n    return (lessons_count * 20) + bonus\n\ntotal = calculate_xp(3)\nprint(total) # 70`,
                explanation: 'Default argument bonus is applied when omitted in the call.',
              },
            ],
            summary: 'Modularize code using descriptive functions and handle unexpected errors gracefully.',
            nextSteps: 'Proceed to object-oriented programming in Python.',
          },
        ],
        practice: [
          {
            id: 'p1',
            type: 'mcq',
            question: 'Which built-in Python data structure is immutable?',
            options: ['List', 'Dictionary', 'Tuple', 'Set'],
            correctAnswer: 2,
            explanation: 'Tuples are immutable; once created, their elements cannot be modified or reassigned.',
          },
        ],
      },
    ],
  },

  lp3: {
    // Artificial Intelligence Fundamentals
    modules: [
      {
        id: 'm1',
        title: 'Introduction to AI & Machine Learning',
        description: 'Core concepts of modern artificial intelligence, machine learning paradigms, and data workflows.',
        estimatedDuration: '7h',
        objectives: [
          'Distinguish AI, Machine Learning, and Deep Learning',
          'Understand Supervised vs Unsupervised Learning',
          'Learn model training, validation, and evaluation metrics',
        ],
        lessons: [
          {
            id: 'l1',
            title: 'What is Artificial Intelligence?',
            introduction: 'Understand the foundations, historical milestones, and capabilities of modern AI systems.',
            objectives: ['Define AI and Machine Learning', 'Identify real-world AI applications'],
            content: `Artificial Intelligence (AI) refers to computer systems engineered to perform tasks that typically require human cognition, such as pattern recognition, language comprehension, and decision making.\n\n### The Hierarchy\n- **AI**: Broad field of intelligent machines\n- **Machine Learning (ML)**: Algorithms that learn from data rather than explicit programming\n- **Deep Learning (DL)**: Multilayer neural networks inspired by biological neural architectures`,
            keyConcepts: ['Narrow vs General AI', 'Feature extraction', 'Inference vs Training'],
            examples: [
              {
                code: `# Conceptual training loop:\n# inputs -> model(weights) -> loss_function -> optimize(weights)`,
                explanation: 'Models iteratively adjust numerical weights to minimize prediction error.',
              },
            ],
            summary: 'AI powers intelligent automation; machine learning extracts patterns from historical data.',
            nextSteps: 'Discover supervised and unsupervised learning algorithms.',
          },
          {
            id: 'l2',
            title: 'Supervised vs Unsupervised Learning',
            introduction: 'Examine the primary learning paradigms that drive intelligent predictions.',
            objectives: ['Understand labeled training data', 'Explore clustering and classification'],
            content: `### Supervised Learning\nTrains on labeled pairs (input X, ground truth Y). Common tasks include Regression (predicting continuous numbers) and Classification (predicting discrete labels).\n\n### Unsupervised Learning\nDiscovers latent patterns in unlabeled data. Prominent techniques include Clustering (K-Means) and Dimensionality Reduction (PCA).`,
            keyConcepts: ['Ground truth labels', 'Overfitting and underfitting', 'Clustering'],
            examples: [
              {
                code: `# Classification: Email -> [Spam | Not Spam]\n# Regression: House Features -> Expected Price ($)`,
                explanation: 'Supervised learning maps feature vectors to known target labels.',
              },
            ],
            summary: 'Choose supervised learning when labeled targets exist, and unsupervised learning to cluster raw data.',
            nextSteps: 'Advance to Neural Networks and Foundation Models.',
          },
        ],
        practice: [
          {
            id: 'p1',
            type: 'mcq',
            question: 'Which scenario is an example of Supervised Learning?',
            options: [
              'Grouping customer purchasing habits with no prior labels',
              'Classifying customer reviews as Positive or Negative using labeled data',
              'Reducing 50 dataset dimensions down to 3 visual components',
              'Generating random artwork with no reference training sets',
            ],
            correctAnswer: 1,
            explanation: 'Classifying reviews based on labeled positive/negative feedback is a classic supervised classification task.',
          },
        ],
      },
    ],
  },

  lp4: {
    // Communication Skills
    modules: [
      {
        id: 'm1',
        title: 'Clear & Impactful Communication',
        description: 'Master active listening, clear verbal delivery, and professional written communication.',
        estimatedDuration: '4h',
        objectives: [
          'Apply the 7 Cs of professional communication',
          'Practice active listening and nonverbal awareness',
          'Structure concise professional messages and presentations',
        ],
        lessons: [
          {
            id: 'l1',
            title: 'The Principles of Effective Communication',
            introduction: 'Develop clear, concise, and persuasive communication habits for leadership and teamwork.',
            objectives: ['Understand sender-receiver dynamics', 'Apply the 7 Cs in workplace interactions'],
            content: `Effective communication is the accurate transmission of ideas, intent, and feedback.\n\n### The 7 Cs of Communication\n1. **Clear**: Unambiguous purpose\n2. **Concise**: Direct without fluff\n3. **Concrete**: Grounded in specific facts\n4. **Correct**: Accurate and appropriate\n5. **Coherent**: Logically sequenced\n6. **Complete**: Contains all required context\n7. **Courteous**: Respectful and empathetic`,
            keyConcepts: ['Active listening', 'Feedback loops', 'Cognitive load in listeners'],
            examples: [
              {
                code: `// Unclear: "Let's catch up sometime about the stuff."\n// Clear: "Can we meet Wednesday at 10 AM to review the Q3 mobile launch roadmap?"`,
                explanation: 'Concrete details eliminate ambiguity and save time for both parties.',
              },
            ],
            summary: 'Clear communication requires intent, brevity, and empathy for the audience.',
            nextSteps: 'Learn assertive speaking and constructive feedback delivery.',
          },
        ],
        practice: [
          {
            id: 'p1',
            type: 'mcq',
            question: 'Which of the following best exemplifies concise communication?',
            options: [
              'Sending an 8-paragraph email without bullet points or headers',
              'Delivering a clear 2-sentence update highlighting blocker, impact, and next action',
              'Avoiding stating deadlines to avoid putting pressure on teammates',
              'Using complex terminology to demonstrate subject expertise',
            ],
            correctAnswer: 1,
            explanation: 'Concise communication delivers the core message, blocker, and action directly without unnecessary filler.',
          },
        ],
      },
    ],
  },
};
