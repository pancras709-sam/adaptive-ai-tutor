import { AssessmentQuestion, CourseId } from '../types';

export const JAVA_ASSESSMENT_QUESTIONS: AssessmentQuestion[] = [
  {
    id: 'java-q1',
    topicCategory: 'Variables & Scope',
    question: 'What will be the output of this code snippet in Java?',
    codeSnippet: `int a = 5;
int b = a++;
System.out.println(a + "," + b);`,
    options: [
      '5,5',
      '6,5',
      '6,6',
      '5,6'
    ],
    correctOptionIndex: 1,
    explanation: 'Post-increment (a++) assigns the current value of a (5) to b first, then increments a to 6. Therefore, a is 6 and b is 5.',
    difficulty: 'basic'
  },
  {
    id: 'java-q2',
    topicCategory: 'Data Types & Casting',
    question: 'Which of the following statements about Java primitive data types is correct?',
    options: [
      'byte can store numbers up to 256',
      'double requires an explicit cast when assigned to a float',
      'char in Java is 8-bit ASCII only',
      'boolean can be implicitly cast to an int (0 or 1)'
    ],
    correctOptionIndex: 1,
    explanation: 'In Java, assigning a 64-bit double to a 32-bit float loses precision and requires explicit casting like (float) 3.14. char in Java is 16-bit Unicode, and boolean cannot be cast to int.',
    difficulty: 'basic'
  },
  {
    id: 'java-q3',
    topicCategory: 'Conditions & Control Flow',
    question: 'What is the output of the following switch expression?',
    codeSnippet: `int rank = 2;
int score = switch (rank) {
    case 1 -> 100;
    case 2 -> 80;
    case 3 -> 60;
    default -> 40;
};
System.out.println(score);`,
    options: [
      '100',
      '80',
      '60',
      'Compilation Error'
    ],
    correctOptionIndex: 1,
    explanation: 'The arrow (->) switch expression returns 80 directly when rank is 2 without requiring a break statement.',
    difficulty: 'basic'
  },
  {
    id: 'java-q4',
    topicCategory: 'Loops & Flow Control',
    question: 'How many times will "Iteration" be printed in this loop?',
    codeSnippet: `for (int i = 0; i < 10; i += 2) {
    if (i == 4) continue;
    if (i == 8) break;
    System.out.println("Iteration");
}`,
    options: [
      '5 times',
      '4 times',
      '3 times',
      '2 times'
    ],
    correctOptionIndex: 2,
    explanation: 'i values generated are 0, 2, 4, 6, 8. i=0: prints (1), i=2: prints (2), i=4: skipped by continue, i=6: prints (3), i=8: loop terminates with break. Total prints = 3.',
    difficulty: 'intermediate'
  },
  {
    id: 'java-q5',
    topicCategory: 'Methods & Memory',
    question: 'What is printed after executing the modify method in Java?',
    codeSnippet: `public static void modify(int num, int[] arr) {
    num = 100;
    arr[0] = 99;
}
public static void main(String[] args) {
    int x = 10;
    int[] list = {1, 2, 3};
    modify(x, list);
    System.out.println(x + " and " + list[0]);
}`,
    options: [
      '10 and 1',
      '100 and 99',
      '10 and 99',
      '100 and 1'
    ],
    correctOptionIndex: 2,
    explanation: 'Java passes all parameters by value. For primitives (int), changes in the method do not affect the caller. For array references, the copy of the reference still points to the same heap array, mutating list[0].',
    difficulty: 'intermediate'
  },
  {
    id: 'java-q6',
    topicCategory: 'Arrays & Indexing',
    question: 'What will happen when running this code?',
    codeSnippet: `int[] numbers = new int[4];
numbers[0] = 10;
numbers[1] = 20;
System.out.println(numbers[2] + " and len:" + numbers.length);`,
    options: [
      'NullPointerException',
      '0 and len:4',
      'garbage value and len:4',
      'ArrayIndexOutOfBoundsException'
    ],
    correctOptionIndex: 1,
    explanation: 'In Java, integer array elements are automatically initialized to their default value (0). The length property gives the allocated size (4).',
    difficulty: 'basic'
  },
  {
    id: 'java-q7',
    topicCategory: 'Object-Oriented Programming (OOP)',
    question: 'What is the output of this polymorphism example?',
    codeSnippet: `class Animal {
    void speak() { System.out.print("Generic "); }
}
class Dog extends Animal {
    void speak() { System.out.print("Bark "); }
}
public class Test {
    public static void main(String[] args) {
        Animal a = new Dog();
        a.speak();
    }
}`,
    options: [
      'Generic ',
      'Bark ',
      'Generic Bark ',
      'Compilation Error'
    ],
    correctOptionIndex: 1,
    explanation: 'Java uses dynamic method dispatch (runtime polymorphism). Because the actual object instantiated on the heap is a Dog, Dog\'s overridden speak() method is invoked.',
    difficulty: 'intermediate'
  },
  {
    id: 'java-q8',
    topicCategory: 'Basic DSA & Searching',
    question: 'In a sorted array of 1,024 elements, what is the maximum number of comparisons Binary Search requires in the worst case?',
    options: [
      '1,024 comparisons',
      '512 comparisons',
      '11 comparisons',
      '64 comparisons'
    ],
    correctOptionIndex: 2,
    explanation: 'Binary Search runs in O(log₂ n) time. For n = 1024, log₂(1024) = 10, plus at most 1 check for boundary = 11 comparisons.',
    difficulty: 'intermediate'
  },
  {
    id: 'java-q9',
    topicCategory: 'Data Structures (Stack / Queue)',
    question: 'If you push elements 10, 20, 30 onto a Stack, pop once, push 40, and peek, what element is at the top?',
    options: [
      '10',
      '20',
      '30',
      '40'
    ],
    correctOptionIndex: 3,
    explanation: 'Stack is LIFO: Push 10, 20, 30 -> [10, 20, 30]. Pop removes 30 -> [10, 20]. Push 40 -> [10, 20, 40]. Peek reads top element = 40.',
    difficulty: 'basic'
  },
  {
    id: 'java-q10',
    topicCategory: 'Time & Space Complexity',
    question: 'What is the worst-case time complexity of standard Merge Sort algorithm?',
    options: [
      'O(n)',
      'O(n log n)',
      'O(n²)',
      'O(log n)'
    ],
    correctOptionIndex: 1,
    explanation: 'Merge Sort divides the array in half (log n levels) and merges them linearly in O(n) per level, making worst, average, and best cases all O(n log n).',
    difficulty: 'advanced'
  }
];

export const PYTHON_ASSESSMENT_QUESTIONS: AssessmentQuestion[] = [
  {
    id: 'py-q1',
    topicCategory: 'Variables & Types',
    question: 'What is the output of this Python code snippet?',
    codeSnippet: `x = 10
y = x
x = 20
print(x, y)`,
    options: [
      '20 20',
      '20 10',
      '10 10',
      '10 20'
    ],
    correctOptionIndex: 1,
    explanation: 'In Python, integers are immutable. When x = 20 is executed, x is rebound to the new integer 20, while y continues to point to the object 10.',
    difficulty: 'basic'
  },
  {
    id: 'py-q2',
    topicCategory: 'Data Types & Operators',
    question: 'What does the expression 17 // 4 evaluate to in Python 3?',
    options: [
      '4.25',
      '4',
      '5',
      '1'
    ],
    correctOptionIndex: 1,
    explanation: '// is the integer floor division operator in Python, truncating any fractional part to return the largest integer <= 4.25, which is 4.',
    difficulty: 'basic'
  },
  {
    id: 'py-q3',
    topicCategory: 'Conditions & Truthy Values',
    question: 'Which of the following values evaluates to True in a Python if condition?',
    options: [
      '[] (empty list)',
      '"" (empty string)',
      '{} (empty dictionary)',
      '"0" (string containing zero)'
    ],
    correctOptionIndex: 3,
    explanation: 'In Python, empty collections and empty strings are Falsy, but any non-empty string like "0" has length > 0 and evaluates to Truthy.',
    difficulty: 'basic'
  },
  {
    id: 'py-q4',
    topicCategory: 'Loops & Comprehensions',
    question: 'What will be stored in the result list after this list comprehension?',
    codeSnippet: `nums = [1, 2, 3, 4, 5]
result = [x * 2 for x in nums if x % 2 != 0]
print(result)`,
    options: [
      '[2, 4, 6, 8, 10]',
      '[2, 6, 10]',
      '[4, 8]',
      '[1, 3, 5]'
    ],
    correctOptionIndex: 1,
    explanation: 'The filter `if x % 2 != 0` selects odd numbers [1, 3, 5], and each is multiplied by 2 to yield [2, 6, 10].',
    difficulty: 'intermediate'
  },
  {
    id: 'py-q5',
    topicCategory: 'Functions & Default Arguments',
    question: 'What is the output of calling append_to twice in Python?',
    codeSnippet: `def append_to(val, target=[]):
    target.append(val)
    return target

print(append_to(1))
print(append_to(2))`,
    options: [
      '[1] then [2]',
      '[1] then [1, 2]',
      'Error: target is immutable',
      '[1, 2] then [1, 2]'
    ],
    correctOptionIndex: 1,
    explanation: 'Default arguments in Python are evaluated once when the function is defined. The mutable list target is shared across subsequent function calls without explicit arguments.',
    difficulty: 'intermediate'
  },
  {
    id: 'py-q6',
    topicCategory: 'Lists & Slicing',
    question: 'What is the value of text[::-1] for text = "Python"?',
    options: [
      '"Python"',
      '"nohtyP"',
      '"P"',
      'IndexError'
    ],
    correctOptionIndex: 1,
    explanation: 'The slice text[::-1] with a step of -1 reverses the entire string or sequence from right to left, producing "nohtyP".',
    difficulty: 'basic'
  },
  {
    id: 'py-q7',
    topicCategory: 'Dictionaries & Sets',
    question: 'What is the output of the following dictionary and set operation?',
    codeSnippet: `counts = {'a': 1, 'b': 2}
val = counts.get('c', 0)
s = set([1, 2, 2, 3])
print(val, len(s))`,
    options: [
      'KeyError and 4',
      '0 and 3',
      'None and 4',
      '0 and 4'
    ],
    correctOptionIndex: 1,
    explanation: 'dict.get(\'c\', 0) safely returns the fallback 0 when key \'c\' is not present without raising KeyError. Sets discard duplicates, so {1, 2, 3} has length 3.',
    difficulty: 'intermediate'
  },
  {
    id: 'py-q8',
    topicCategory: 'Object-Oriented Python (OOP)',
    question: 'What is the purpose of the self parameter in Python class instance methods?',
    options: [
      'It creates a global static singleton',
      'It represents the specific instance of the class on which the method is called',
      'It refers to the parent superclass automatically',
      'It is an optional naming convention with no runtime behavior'
    ],
    correctOptionIndex: 1,
    explanation: 'In Python, instance methods automatically receive the instance object as their first argument, conventionally named self to access and modify instance attributes.',
    difficulty: 'intermediate'
  },
  {
    id: 'py-q9',
    topicCategory: 'Basic DSA & Time Complexity',
    question: 'What is the time complexity of checking if an item exists (`item in collection`) for a Python `set` vs a Python `list`?',
    options: [
      'O(n) for set, O(n) for list',
      'O(1) average for set, O(n) for list',
      'O(n) for set, O(1) for list',
      'O(log n) for both'
    ],
    correctOptionIndex: 1,
    explanation: 'Python sets are implemented using hash tables with O(1) average lookup time, whereas lists require linear scanning O(n) to find an item.',
    difficulty: 'intermediate'
  },
  {
    id: 'py-q10',
    topicCategory: 'Algorithms & Stacks/Queues',
    question: 'Why is `collections.deque` preferred over a standard Python list when implementing a FIFO Queue?',
    options: [
      'deque uses less total memory than a list',
      'deque.popleft() is O(1) while list.pop(0) is O(n) because it shifts all remaining elements',
      'list cannot store multiple data types',
      'deque automatically sorts elements on insertion'
    ],
    correctOptionIndex: 1,
    explanation: 'list.pop(0) must shift every remaining element left, taking O(n) time. collections.deque is a doubly-linked structure with O(1) popleft() and append() operations.',
    difficulty: 'advanced'
  }
];

export function getAssessmentQuestions(courseId: CourseId): AssessmentQuestion[] {
  return courseId === 'python' ? PYTHON_ASSESSMENT_QUESTIONS : JAVA_ASSESSMENT_QUESTIONS;
}

export function evaluateAssessment(
  courseId: CourseId,
  selectedAnswers: Record<string, number>
) {
  const questions = getAssessmentQuestions(courseId);
  const total = questions.length;
  let correct = 0;
  const breakdownByCategory: Record<string, { total: number; correct: number }> = {};

  questions.forEach(q => {
    if (!breakdownByCategory[q.topicCategory]) {
      breakdownByCategory[q.topicCategory] = { total: 0, correct: 0 };
    }
    breakdownByCategory[q.topicCategory].total += 1;

    const userAns = selectedAnswers[q.id];
    if (userAns !== undefined && userAns === q.correctOptionIndex) {
      correct += 1;
      breakdownByCategory[q.topicCategory].correct += 1;
    }
  });

  const percentage = Math.round((correct / total) * 100);

  let detectedLevel: 'Beginner' | 'Intermediate' | 'Advanced' = 'Beginner';
  if (percentage >= 80) {
    detectedLevel = 'Advanced';
  } else if (percentage >= 50) {
    detectedLevel = 'Intermediate';
  } else {
    detectedLevel = 'Beginner';
  }

  return {
    total,
    correct,
    percentage,
    detectedLevel,
    breakdownByCategory,
    timestamp: Date.now(),
  };
}
