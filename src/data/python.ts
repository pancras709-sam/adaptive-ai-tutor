import { Course } from '../types';

export const pythonCourse: Course = {
  id: 'python',
  title: 'Python',
  shortName: 'Python & DSA',
  description: 'Master Python fundamentals, core data structures, object-oriented concepts, and introductory DSA with clean, idiomatic code.',
  difficulty: 'Beginner to Intermediate',
  iconName: 'Code2',
  modules: [
    {
      id: 'python-fundamentals',
      name: 'Python Fundamentals',
      topics: [
        {
          id: 'py-intro',
          number: 1,
          title: 'Introduction to Python',
          module: 'Python Fundamentals',
          description: 'Python syntax philosophy, indentation rules, running scripts, and the Python interactive REPL.',
          keyTerms: ['Interpreted', 'Dynamic typing', 'Indentation', 'REPL', 'PEP 8'],
          sampleQuestions: [
            'What makes Python an interpreted and dynamically typed language?',
            'Why does indentation matter in Python compared to braces in C++/Java?'
          ]
        },
        {
          id: 'py-variables',
          number: 2,
          title: 'Variables',
          module: 'Python Fundamentals',
          description: 'Dynamic variable binding, reference assignment, variable naming conventions, and multiple assignments.',
          keyTerms: ['Dynamic Binding', 'Assignment', 'Reference', 'snake_case'],
          sampleQuestions: [
            'How does variable assignment in Python work under the hood (names vs objects)?',
            'How can you swap two variables in Python in a single line?'
          ]
        },
        {
          id: 'py-data-types',
          number: 3,
          title: 'Data Types',
          module: 'Python Fundamentals',
          description: 'Numeric types (int, float, complex), boolean, type conversion functions, and the type() and isinstance() helpers.',
          keyTerms: ['int', 'float', 'bool', 'type()', 'isinstance()', 'Type Casting'],
          sampleQuestions: [
            'How does Python handle arbitrary-precision integers without overflow?',
            'What is the difference between type(x) is int vs isinstance(x, int)?'
          ]
        },
        {
          id: 'py-operators',
          number: 4,
          title: 'Operators',
          module: 'Python Fundamentals',
          description: 'Arithmetic (// floor division, ** exponentiation), comparison, logical (and, or, not), identity (is), and membership (in).',
          keyTerms: ['Floor Division //', 'Exponent **', 'and/or/not', 'is vs ==', 'in'],
          sampleQuestions: [
            'What is the difference between == and is in Python?',
            'How does floor division // differ from standard division / in Python 3?'
          ]
        },
        {
          id: 'py-input-output',
          number: 5,
          title: 'Input and Output',
          module: 'Python Fundamentals',
          description: 'Reading user input with input(), casting inputs, formatted string literals (f-strings), and print formatting options.',
          keyTerms: ['input()', 'f-strings', 'print(sep, end)', 'str formatting'],
          sampleQuestions: [
            'Why does input() always return a string and how do you parse numbers?',
            'How do f-strings format decimal rounding and alignments?'
          ]
        },
        {
          id: 'py-conditions',
          number: 6,
          title: 'Conditions',
          module: 'Python Fundamentals',
          description: 'if, elif, else statements, nested conditions, ternary conditional expressions (val if cond else alt), and truthy/falsy values.',
          keyTerms: ['if-elif-else', 'Truthy / Falsy', 'Ternary Expression', 'pass statement'],
          sampleQuestions: [
            'Which values evaluate to Falsy in Python conditions?',
            'How do inline ternary conditional expressions work in Python?'
          ]
        },
        {
          id: 'py-loops',
          number: 7,
          title: 'Loops',
          module: 'Python Fundamentals',
          description: 'for loops with range(), while loops, loop control (break, continue, pass), and Python\'s unique for-else / while-else construct.',
          keyTerms: ['for loop', 'while loop', 'range()', 'break', 'continue', 'for-else'],
          sampleQuestions: [
            'How does the else block attached to a for or while loop work in Python?',
            'What are the parameters for range(start, stop, step)?'
          ]
        },
        {
          id: 'py-functions',
          number: 8,
          title: 'Functions',
          module: 'Python Fundamentals',
          description: 'def statement, parameters, default arguments, *args and **kwargs, return values, docstrings, and lambda functions.',
          keyTerms: ['def', 'Parameters', '*args', '**kwargs', 'Lambda', 'Docstrings'],
          sampleQuestions: [
            'What is the difference between positional arguments, *args, and **kwargs?',
            'Why should you avoid using mutable default arguments (like lists) in functions?'
          ]
        }
      ]
    },
    {
      id: 'python-core',
      name: 'Python Core',
      topics: [
        {
          id: 'py-strings',
          number: 9,
          title: 'Strings',
          module: 'Python Core',
          description: 'String slicing [start:stop:step], immutability, essential string methods (split, join, strip, replace), and encodings.',
          keyTerms: ['Slicing', 'Immutability', 'split()', 'join()', 'strip()'],
          sampleQuestions: [
            'How do negative indices and step slicing work in Python strings?',
            'Why is "".join(list_of_strings) preferred over string concatenation in a loop?'
          ]
        },
        {
          id: 'py-lists',
          number: 10,
          title: 'Lists',
          module: 'Python Core',
          description: 'Dynamic arrays, mutability, indexing, list comprehensions, methods (append, extend, pop, insert, sort), and memory slicing.',
          keyTerms: ['List Comprehension', 'append()', 'extend()', 'pop()', 'Mutability'],
          visualizerType: 'array',
          sampleQuestions: [
            'How do list comprehensions provide concise filtering and mapping?',
            'What is the difference between shallow copy (copy) and deep copy (deepcopy)?'
          ]
        },
        {
          id: 'py-tuples',
          number: 11,
          title: 'Tuples',
          module: 'Python Core',
          description: 'Immutable sequences, tuple unpacking, single-element tuples, namedtuples, and hashability for dictionary keys.',
          keyTerms: ['Immutability', 'Tuple Unpacking', 'Hashability', 'Single element tuple (val,)'],
          sampleQuestions: [
            'Why would you use a tuple instead of a list?',
            'How does tuple unpacking work with the * rest operator?'
          ]
        },
        {
          id: 'py-sets',
          number: 12,
          title: 'Sets',
          module: 'Python Core',
          description: 'Unordered collections of unique elements, set operations (union, intersection, difference), frozenset, and O(1) membership tests.',
          keyTerms: ['Uniqueness', 'O(1) lookup', 'Union |', 'Intersection &', 'frozenset'],
          sampleQuestions: [
            'Why are membership tests (item in my_set) O(1) in sets versus O(n) in lists?',
            'How do you remove duplicates from a list while preserving order or via set conversion?'
          ]
        },
        {
          id: 'py-dictionaries',
          number: 13,
          title: 'Dictionaries',
          module: 'Python Core',
          description: 'Key-value mapping, dict methods (keys, values, items, get, setdefault), dict comprehensions, and hash table implementation.',
          keyTerms: ['Key-Value', 'dict.get()', 'Dict Comprehension', 'Hash Map', 'Key constraints'],
          sampleQuestions: [
            'Why is dict.get(key, default) safer than dict[key]?',
            'What types of objects can be used as dictionary keys in Python?'
          ]
        },
        {
          id: 'py-exceptions',
          number: 14,
          title: 'Exception Handling',
          module: 'Python Core',
          description: 'try, except, else, finally blocks, raising custom exceptions with raise, and creating user-defined Exception classes.',
          keyTerms: ['try-except', 'else clause', 'finally', 'raise', 'Custom Exceptions'],
          sampleQuestions: [
            'How does the else clause in a try-except block work?',
            'Why is it bad practice to use a bare "except:" clause?'
          ]
        },
        {
          id: 'py-modules',
          number: 15,
          title: 'Modules',
          module: 'Python Core',
          description: 'Importing standard libraries (math, random, collections, itertools), creating custom modules, and __name__ == "__main__".',
          keyTerms: ['import', 'from ... import', '__name__ == "__main__"', 'Standard Library'],
          sampleQuestions: [
            'What is the purpose of if __name__ == "__main__": in Python scripts?',
            'What useful data structures are found in the collections module (Counter, defaultdict, deque)?'
          ]
        },
        {
          id: 'py-oop',
          number: 16,
          title: 'OOP',
          module: 'Python Core',
          description: 'Classes, __init__ constructor, self reference, inheritance, encapsulation with name mangling (__), and special dunder methods.',
          keyTerms: ['class', '__init__', 'self', 'Inheritance', 'Dunder methods (__str__, __repr__)'],
          sampleQuestions: [
            'What is the self parameter in Python class methods?',
            'What are dunder/magic methods and how does __str__ vs __repr__ work?'
          ]
        }
      ]
    },
    {
      id: 'python-basic-dsa',
      name: 'Basic DSA in Python',
      topics: [
        {
          id: 'py-dsa-lists-arrays',
          number: 17,
          title: 'Lists/Arrays',
          module: 'Basic DSA',
          description: 'Using Python lists as dynamic arrays, contiguous memory allocation, time complexities of list operations, and array rotations.',
          keyTerms: ['Dynamic Array', 'O(1) append', 'O(n) insert/delete', 'Array Slicing'],
          visualizerType: 'array',
          sampleQuestions: [
            'What are the time complexities of common list operations in Python (append, pop, insert, slice)?',
            'How do you find the maximum subarray sum (Kadane’s algorithm) in Python?'
          ]
        },
        {
          id: 'py-dsa-searching',
          number: 18,
          title: 'Searching',
          module: 'Basic DSA',
          description: 'Linear search vs iterative and recursive binary search in Python, bisect module, and search boundaries.',
          keyTerms: ['Linear Search', 'Binary Search', 'bisect_left', 'bisect_right'],
          visualizerType: 'search',
          sampleQuestions: [
            'How do you implement Binary Search iteratively in Python?',
            'How does Python’s built-in bisect module work on sorted lists?'
          ]
        },
        {
          id: 'py-dsa-sorting',
          number: 19,
          title: 'Sorting',
          module: 'Basic DSA',
          description: 'Bubble sort, insertion sort, merge sort, and Python\'s built-in Timsort (sorted() and list.sort() with key lambdas).',
          keyTerms: ['Timsort', 'list.sort(key=...)', 'sorted()', 'Merge Sort', 'O(n log n)'],
          visualizerType: 'sort',
          sampleQuestions: [
            'How does Python’s internal Timsort algorithm combine Merge Sort and Insertion Sort?',
            'How do you sort complex objects using key=lambda functions?'
          ]
        },
        {
          id: 'py-dsa-stack',
          number: 20,
          title: 'Stack',
          module: 'Basic DSA',
          description: 'Stack implementation using Python lists (append/pop) or collections.deque, LIFO problems, and evaluating postfix expressions.',
          keyTerms: ['LIFO', 'collections.deque', 'list.append()', 'list.pop()', 'Valid Parentheses'],
          visualizerType: 'stack',
          sampleQuestions: [
            'Why is collections.deque preferred over list when using as a Stack or Queue?',
            'How do you check for balanced brackets using a Stack in Python?'
          ]
        },
        {
          id: 'py-dsa-queue',
          number: 21,
          title: 'Queue',
          module: 'Basic DSA',
          description: 'Queue implementation with collections.deque (append/popleft), FIFO operations, priority queues with heapq, and circular queues.',
          keyTerms: ['FIFO', 'deque.popleft()', 'heapq', 'PriorityQueue'],
          visualizerType: 'queue',
          sampleQuestions: [
            'Why is list.pop(0) O(n) while deque.popleft() is O(1)?',
            'How do you implement a Min-Heap / Max-Heap using Python’s heapq module?'
          ]
        },
        {
          id: 'py-dsa-recursion',
          number: 22,
          title: 'Recursion',
          module: 'Basic DSA',
          description: 'Base conditions, call stack depth, sys.getrecursionlimit(), recursion vs memoization, and classic problems (Factorial, Fibonacci).',
          keyTerms: ['Base Case', 'Recursion Limit', 'Memoization @functools.lru_cache', 'Recursion Tree'],
          visualizerType: 'recursion',
          sampleQuestions: [
            'How does Python’s @functools.lru_cache optimize recursive Fibonacci from exponential O(2ⁿ) to linear O(n)?',
            'What happens when recursion depth exceeds sys.getrecursionlimit()?'
          ]
        },
        {
          id: 'py-dsa-basic-algorithms',
          number: 23,
          title: 'Basic Algorithms',
          module: 'Basic DSA',
          description: 'Two pointers, sliding window pattern, frequency maps with Counter, and greedy choice strategy in Python.',
          keyTerms: ['Two Pointers', 'Sliding Window', 'collections.Counter', 'Greedy Strategy'],
          sampleQuestions: [
            'How do you find the longest substring without repeating characters using Sliding Window in Python?',
            'How does collections.Counter simplify anagram and frequency counting problems?'
          ]
        }
      ]
    }
  ]
};
