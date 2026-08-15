import { Course } from '../types';

export const javaCourse: Course = {
  id: 'java-dsa',
  title: 'Java + DSA',
  shortName: 'Java & DSA',
  description: 'Learn Java programming from fundamentals to OOP, and master core Data Structures and Algorithms with step-by-step guidance.',
  difficulty: 'Beginner to Advanced',
  iconName: 'Coffee',
  modules: [
    {
      id: 'java-fundamentals',
      name: 'Java Fundamentals',
      topics: [
        {
          id: 'java-intro',
          number: 1,
          title: 'Introduction to Java',
          module: 'Java Fundamentals',
          description: 'Understanding the JVM, JDK, JRE, writing your first Hello World program, and basic structure of a Java class.',
          keyTerms: ['JDK', 'JVM', 'JRE', 'Bytecode', 'main method'],
          sampleQuestions: [
            'What is the difference between JDK, JRE, and JVM?',
            'Why is Java considered platform independent?',
            'Explain the structure of public static void main.'
          ]
        },
        {
          id: 'java-variables',
          number: 2,
          title: 'Variables',
          module: 'Java Fundamentals',
          description: 'Declaring, naming conventions, scope, and memory allocation of variables in Java.',
          keyTerms: ['Variable', 'Declaration', 'Initialization', 'Scope', 'Naming conventions'],
          sampleQuestions: [
            'How do local variables differ from instance variables in Java?',
            'What are the naming rules for variables in Java?'
          ]
        },
        {
          id: 'java-data-types',
          number: 3,
          title: 'Data Types',
          module: 'Java Fundamentals',
          description: 'Primitive vs non-primitive data types, size limits, default values, and type casting in Java.',
          keyTerms: ['Primitive', 'int', 'double', 'boolean', 'Type Casting'],
          sampleQuestions: [
            'What is the difference between implicit and explicit type casting?',
            'Why does byte have a range from -128 to 127 in Java?'
          ]
        },
        {
          id: 'java-operators',
          number: 4,
          title: 'Operators',
          module: 'Java Fundamentals',
          description: 'Arithmetic, relational, logical, bitwise, assignment, and ternary operators with operator precedence.',
          keyTerms: ['Arithmetic', 'Logical', 'Relational', 'Ternary', 'Precedence'],
          sampleQuestions: [
            'What is short-circuit evaluation in logical operators (&& vs &)?',
            'How does the ternary operator work in Java?'
          ]
        },
        {
          id: 'java-input-output',
          number: 5,
          title: 'Input and Output',
          module: 'Java Fundamentals',
          description: 'Using Scanner for console user input and System.out methods (print, println, printf) for formatted output.',
          keyTerms: ['Scanner', 'System.out.println', 'System.in', 'printf', 'Formatting'],
          sampleQuestions: [
            'Why does Scanner.nextLine() sometimes skip input after nextInt()?',
            'How do you format decimal places using printf in Java?'
          ]
        },
        {
          id: 'java-conditions',
          number: 6,
          title: 'Conditions',
          module: 'Java Fundamentals',
          description: 'Control flow branching with if-else statements, nested conditions, and switch-case expressions.',
          keyTerms: ['if-else', 'switch-case', 'break', 'default', 'Control flow'],
          sampleQuestions: [
            'When should I use switch-case instead of if-else ladders?',
            'How do switch expressions with yield work in modern Java?'
          ]
        },
        {
          id: 'java-loops',
          number: 7,
          title: 'Loops',
          module: 'Java Fundamentals',
          description: 'Repetitive execution with while, do-while, for loops, enhanced for-each loops, and loop jump controls (break/continue).',
          keyTerms: ['for loop', 'while', 'do-while', 'break', 'continue'],
          sampleQuestions: [
            'What is the difference between while and do-while loops?',
            'How do nested loops affect execution time?'
          ]
        },
        {
          id: 'java-methods',
          number: 8,
          title: 'Methods',
          module: 'Java Fundamentals',
          description: 'Method declaration, parameters, return types, pass-by-value semantics, and method overloading.',
          keyTerms: ['Method', 'Parameters', 'Return type', 'Overloading', 'Pass-by-value'],
          sampleQuestions: [
            'Is Java strictly pass-by-value or pass-by-reference?',
            'How does method overloading work and what are its rules?'
          ]
        }
      ]
    },
    {
      id: 'core-java',
      name: 'Core Java',
      topics: [
        {
          id: 'java-arrays',
          number: 9,
          title: 'Arrays',
          module: 'Core Java',
          description: 'One-dimensional and multi-dimensional arrays, memory layout in heap, indexing, iteration, and common array algorithms.',
          keyTerms: ['1D Array', '2D Array', 'Heap allocation', 'ArrayIndexOutOfBoundsException'],
          visualizerType: 'array',
          sampleQuestions: [
            'How are arrays allocated in memory in Java?',
            'How do you reverse an array in-place?'
          ]
        },
        {
          id: 'java-strings',
          number: 10,
          title: 'Strings',
          module: 'Core Java',
          description: 'String immutability, String Constant Pool, StringBuilder vs StringBuffer, and essential String methods.',
          keyTerms: ['Immutability', 'String Pool', 'StringBuilder', 'StringBuffer', 'equals vs =='],
          sampleQuestions: [
            'Why are Strings immutable in Java?',
            'What is the difference between == and .equals() for Strings?'
          ]
        },
        {
          id: 'java-classes-objects',
          number: 11,
          title: 'Classes and Objects',
          module: 'Core Java',
          description: 'Blueprint of classes, instantiation of objects, constructors, this keyword, and static members.',
          keyTerms: ['Class', 'Object', 'Constructor', 'this', 'static'],
          sampleQuestions: [
            'What happens when the new keyword is executed in Java?',
            'What is the difference between instance variables and static variables?'
          ]
        },
        {
          id: 'java-oop',
          number: 12,
          title: 'OOP',
          module: 'Core Java',
          description: 'The four fundamental pillars of Object-Oriented Programming and their design benefits in software architecture.',
          keyTerms: ['Encapsulation', 'Inheritance', 'Polymorphism', 'Abstraction', 'DRY'],
          sampleQuestions: [
            'What are the 4 core pillars of OOP and why are they important?',
            'How does OOP improve code maintainability?'
          ]
        },
        {
          id: 'java-inheritance',
          number: 13,
          title: 'Inheritance',
          module: 'Core Java',
          description: 'IS-A relationship, super keyword, constructor chaining in inheritance, and method overriding.',
          keyTerms: ['extends', 'super', 'Single Inheritance', 'Method Overriding', 'IS-A'],
          sampleQuestions: [
            'Why does Java not support multiple inheritance with classes?',
            'How does super() work in constructor chaining?'
          ]
        },
        {
          id: 'java-polymorphism',
          number: 14,
          title: 'Polymorphism',
          module: 'Core Java',
          description: 'Compile-time polymorphism (overloading) vs runtime polymorphism (overriding with dynamic method dispatch).',
          keyTerms: ['Dynamic Binding', 'Overriding', '@Override', 'Upcasting'],
          sampleQuestions: [
            'What is dynamic method dispatch (runtime polymorphism)?',
            'Can we override static methods in Java?'
          ]
        },
        {
          id: 'java-encapsulation',
          number: 15,
          title: 'Encapsulation',
          module: 'Core Java',
          description: 'Data hiding using access modifiers (private, protected, public, package-private) and getters/setters.',
          keyTerms: ['Access Modifiers', 'Getters/Setters', 'Data Hiding', 'JavaBeans'],
          sampleQuestions: [
            'Why should class fields generally be private?',
            'What are the four access modifiers in Java and their visibility scopes?'
          ]
        },
        {
          id: 'java-abstraction',
          number: 16,
          title: 'Abstraction',
          module: 'Core Java',
          description: 'Abstract classes vs interfaces, default methods in interfaces, and hiding implementation details.',
          keyTerms: ['abstract class', 'interface', 'default methods', 'implements'],
          sampleQuestions: [
            'When should you choose an interface over an abstract class?',
            'Can an abstract class have a constructor?'
          ]
        },
        {
          id: 'java-exceptions',
          number: 17,
          title: 'Exception Handling',
          module: 'Core Java',
          description: 'Checked vs unchecked exceptions, try-catch-finally blocks, throw vs throws, and custom exceptions.',
          keyTerms: ['try-catch-finally', 'Checked Exception', 'Unchecked Exception', 'throw/throws'],
          sampleQuestions: [
            'What is the difference between Error and Exception in Java?',
            'Does the finally block always execute?'
          ]
        },
        {
          id: 'java-collections',
          number: 18,
          title: 'Collections',
          module: 'Core Java',
          description: 'Java Collections Framework: List (ArrayList, LinkedList), Set (HashSet, TreeSet), and Map (HashMap, TreeMap).',
          keyTerms: ['ArrayList', 'LinkedList', 'HashSet', 'HashMap', 'Iterator'],
          sampleQuestions: [
            'How does HashMap work internally in Java?',
            'What is the difference between ArrayList and LinkedList?'
          ]
        }
      ]
    },
    {
      id: 'dsa',
      name: 'DSA (Data Structures & Algorithms)',
      topics: [
        {
          id: 'dsa-intro',
          number: 19,
          title: 'Introduction to DSA',
          module: 'DSA',
          description: 'What are Data Structures and Algorithms, why they matter in software engineering and problem solving.',
          keyTerms: ['Data Structure', 'Algorithm', 'Efficiency', 'Abstract Data Type'],
          sampleQuestions: [
            'What is the difference between a primitive and non-primitive data structure?',
            'Why is DSA crucial for real-world software performance?'
          ]
        },
        {
          id: 'dsa-time-complexity',
          number: 20,
          title: 'Time Complexity',
          module: 'DSA',
          description: 'Big O notation, Big Omega, Big Theta, asymptotic analysis, worst/average/best cases, and space complexity.',
          keyTerms: ['Big O', 'O(1)', 'O(n)', 'O(log n)', 'O(n log n)', 'Space Complexity'],
          visualizerType: 'complexity',
          sampleQuestions: [
            'How do you calculate the Big O time complexity of nested loops?',
            'What is the difference between O(n) and O(log n)?'
          ]
        },
        {
          id: 'dsa-searching',
          number: 21,
          title: 'Searching',
          module: 'DSA',
          description: 'Linear Search O(n) vs Binary Search O(log n) on sorted arrays, search space reduction, and boundary handling.',
          keyTerms: ['Linear Search', 'Binary Search', 'Search Space', 'Mid calculation overflow'],
          visualizerType: 'search',
          sampleQuestions: [
            'Why does Binary Search require a sorted array?',
            'How do you avoid integer overflow when calculating mid in Binary Search?'
          ]
        },
        {
          id: 'dsa-sorting',
          number: 22,
          title: 'Sorting',
          module: 'DSA',
          description: 'Bubble Sort, Selection Sort, Insertion Sort, Merge Sort (Divide & Conquer), and Quick Sort algorithms.',
          keyTerms: ['Bubble Sort', 'Insertion Sort', 'Merge Sort', 'Quick Sort', 'Stability'],
          visualizerType: 'sort',
          sampleQuestions: [
            'Why is Merge Sort O(n log n) in all cases while Quick Sort can degrade to O(n²)?',
            'What is algorithm stability in sorting?'
          ]
        },
        {
          id: 'dsa-recursion',
          number: 23,
          title: 'Recursion',
          module: 'DSA',
          description: 'Base cases, recursive step, call stack frames, recursion trees, and recursion vs iteration trade-offs.',
          keyTerms: ['Base Case', 'Call Stack', 'StackOverflowError', 'Recursion Tree'],
          visualizerType: 'recursion',
          sampleQuestions: [
            'What causes a StackOverflowError in recursive algorithms?',
            'How do you trace recursive calls using a call tree?'
          ]
        },
        {
          id: 'dsa-linked-list',
          number: 24,
          title: 'Linked List',
          module: 'DSA',
          description: 'Singly Linked List, Doubly Linked List, Circular Linked List, pointer manipulation, and cycle detection (Floyd\'s algorithm).',
          keyTerms: ['Node', 'Head', 'Tail', 'Next pointer', 'Floyd\'s Cycle Detection'],
          visualizerType: 'linked-list',
          sampleQuestions: [
            'How do you reverse a Singly Linked List iteratively and recursively?',
            'How does Floyd’s Tortoise and Hare algorithm detect loops?'
          ]
        },
        {
          id: 'dsa-stack',
          number: 25,
          title: 'Stack',
          module: 'DSA',
          description: 'LIFO (Last In First Out) principle, push/pop/peek operations, stack implementation via array/linked list, and applications.',
          keyTerms: ['LIFO', 'push', 'pop', 'peek', 'Valid Parentheses'],
          visualizerType: 'stack',
          sampleQuestions: [
            'How do you solve the Valid Parentheses problem using a Stack?',
            'How does the JVM call stack relate to the Stack data structure?'
          ]
        },
        {
          id: 'dsa-queue',
          number: 26,
          title: 'Queue',
          module: 'DSA',
          description: 'FIFO (First In First Out) principle, enqueue/dequeue operations, Circular Queue, Deque, and Priority Queue.',
          keyTerms: ['FIFO', 'enqueue', 'dequeue', 'Circular Queue', 'Deque'],
          visualizerType: 'queue',
          sampleQuestions: [
            'How is a circular queue more space-efficient than a standard array queue?',
            'How do you implement a Queue using two Stacks?'
          ]
        },
        {
          id: 'dsa-hashing',
          number: 27,
          title: 'Hashing',
          module: 'DSA',
          description: 'Hash functions, hash tables, collision resolution (Chaining vs Open Addressing), load factor, and O(1) average lookups.',
          keyTerms: ['Hash Table', 'Collision', 'Chaining', 'Load Factor', 'O(1) lookup'],
          sampleQuestions: [
            'What is a hash collision and how does Separate Chaining resolve it?',
            'How does HashMap handle rehashing when load factor threshold is reached?'
          ]
        },
        {
          id: 'dsa-trees',
          number: 28,
          title: 'Trees',
          module: 'DSA',
          description: 'Binary Tree, Binary Search Tree (BST), tree traversals (Inorder, Preorder, Postorder, Level Order), and tree properties.',
          keyTerms: ['Binary Search Tree', 'Inorder', 'Preorder', 'Postorder', 'Height of Tree'],
          visualizerType: 'tree',
          sampleQuestions: [
            'Why does Inorder traversal of a BST produce elements in sorted order?',
            'How do you calculate the maximum depth of a Binary Tree?'
          ]
        },
        {
          id: 'dsa-basic-algorithms',
          number: 29,
          title: 'Basic Algorithms',
          module: 'DSA',
          description: 'Two Pointers technique, Sliding Window, Prefix Sums, Greedy approach, and introductory dynamic programming.',
          keyTerms: ['Two Pointers', 'Sliding Window', 'Prefix Sum', 'Greedy Method'],
          sampleQuestions: [
            'How does the Two Pointer technique optimize Two Sum on a sorted array from O(n²) to O(n)?',
            'When should you apply the Sliding Window technique?'
          ]
        }
      ]
    }
  ]
};
