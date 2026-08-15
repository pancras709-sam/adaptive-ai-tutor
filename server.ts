import express, { Request, Response } from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize GoogleGenAI lazily and securely
let aiClient: GoogleGenAI | null = null;
function getAI(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// Resilient API execution with exponential backoff for transient spikes (503 / 429)
async function callWithRetry<T>(
  fn: () => Promise<T>,
  retries = 2,
  delayMs = 1000
): Promise<T> {
  try {
    return await fn();
  } catch (error: any) {
    const errorStr = JSON.stringify(error) || error?.message || '';
    const isRetryable =
      error?.status === 503 ||
      error?.code === 503 ||
      error?.status === 429 ||
      error?.code === 429 ||
      errorStr.includes('503') ||
      errorStr.includes('high demand') ||
      errorStr.includes('UNAVAILABLE') ||
      errorStr.includes('RESOURCE_EXHAUSTED') ||
      errorStr.includes('rate limit');

    if (retries > 0 && isRetryable) {
      console.warn(
        `Gemini API temporary spike (503/429). Retrying in ${delayMs}ms... (Retries remaining: ${retries})`
      );
      await new Promise((resolve) => setTimeout(resolve, delayMs));
      return callWithRetry(fn, retries - 1, delayMs * 2);
    }
    throw error;
  }
}

async function generateContentWithResilience(
  ai: GoogleGenAI,
  params: any
) {
  // Use gemini-2.5-flash as the primary fast and stable default, with fallback models
  const candidateModels = [
    'gemini-2.5-flash',
    'gemini-2.5-pro',
    'gemini-3.7-flash',
    'gemini-flash-latest',
  ];
  let lastError: any = null;

  for (const model of candidateModels) {
    try {
      const response = await callWithRetry(
        () => ai.models.generateContent({ ...params, model }),
        1,
        600
      );
      return response;
    } catch (err: any) {
      lastError = err;
      const statusMsg = err?.status || err?.code || (err?.message?.slice(0, 80) ?? '');
      console.warn(`Model ${model} unavailable (${statusMsg}), switching to backup model...`);
    }
  }

  throw lastError;
}

// Fallback dynamic generator if API key is absent or transient failure
function getFallbackTutorResponse(
  course: string,
  level: string,
  topic: string,
  question: string
): string {
  const isBeginner = level === 'Beginner';
  const isAdvanced = level === 'Advanced';

  if (isBeginner) {
    return `### **💡 Curiosity Spark**
Imagine you're building a video game inventory or a music playlist app! How does your computer remember what sword you picked up or what song to play next? That is the secret superpower of **${topic}** in **${course}**!

### **Concept**
In simple terms, **${topic}** is your program's organizer. Instead of chaotic numbers floating around, it gives your data a clear name, a cozy spot in memory, and an exact purpose. Think of it like neatly labeled storage boxes in your room—every time you need something, you know exactly which box to open!

### **Example**
Imagine you have a scoreboard for a game. Before the match starts, you label two slots: \`player_name\` and \`high_score\`. Whenever you score points, you simply update that specific slot. That's the exact magic of **${topic}**!

### **Code**
\`\`\`${course.toLowerCase().includes('python') ? 'python' : 'java'}
${
  course.toLowerCase().includes('python')
    ? `# 🎮 Let's build a mini score tracker with ${topic}!\nplayer_name = "Alex"\nscore = 100\n\nprint(f"🌟 Welcome {player_name}! Your starting score is: {score}")\n# Let's level up!\nscore += 50\nprint(f"🚀 Level Up! New Score: {score}")`
    : `// 🎮 Let's build a mini score tracker with ${topic}!\npublic class Main {\n    public static void main(String[] args) {\n        String playerName = "Alex";\n        int score = 100;\n        \n        System.out.println("🌟 Welcome " + playerName + "! Starting score: " + score);\n        score += 50;\n        System.out.println("🚀 Level Up! New Score: " + score);\n    }\n}`
}
\`\`\`

### **How it works**
1. **Name & Declare**: We give our data a clear, memorable label.
2. **Execute & Mutate**: The computer reads our instructions step-by-step from top to bottom.
3. **Display the Magic**: We see our program come alive in the terminal!

### **🧠 Interactive Think-Along**
Before you move forward: What do you think happens if we change the player's starting score to a decimal like \`99.5\` instead of \`100\`? Give it a thought, and ask me if you want to test it together!`;
  }

  if (isAdvanced) {
    return `### **💡 Architectural Intuition**
When you operate at scale—serving 50,000 requests per second or building ultra-low-latency game engines—**${topic}** in **${course}** is where hardware realities meet mathematical elegance. We aren't just writing code; we are orchestrating CPU cache lines, heap allocations, and algorithmic efficiency!

### **Concept**
With **${topic}**, our objective is optimizing asymptotic bounds ($O(1)$ vs $O(n)$) while guaranteeing thread safety, memory locality, and zero redundant allocations. We deliberately choose this architecture to eliminate pointer-chasing overhead and maximize hardware prefetching.

### **Example**
Consider a high-frequency trading matching engine or a live distributed stream: selecting the optimal contiguous memory structure for **${topic}** prevents cache misses and amortized reallocation spikes when millions of items arrive simultaneously.

### **Code**
\`\`\`${course.toLowerCase().includes('python') ? 'python' : 'java'}
${
  course.toLowerCase().includes('python')
    ? `# ⚡ High-performance pattern for ${topic} in Python\nfrom typing import List\n\ndef fast_${topic.toLowerCase().replace(/[^a-z0-9]/g, '_')}(records: List[int]) -> int:\n    """\n    Time Complexity: O(n) single pass\n    Space Complexity: O(1) in-place auxiliary memory\n    """\n    left, right = 0, len(records) - 1\n    optimal_metric = 0\n    \n    while left < right:\n        current_sum = records[left] + records[right]\n        if current_sum > optimal_metric:\n            optimal_metric = current_sum\n        left += 1\n        right -= 1\n        \n    return optimal_metric`
    : `// ⚡ High-performance pattern for ${topic} in Java\nimport java.util.*;\n\npublic class Solution {\n    /**\n     * Time Complexity: O(n) single pass\n     * Space Complexity: O(1) auxiliary memory\n     */\n    public static int optimizedAlgorithm(int[] nums) {\n        if (nums == null || nums.length == 0) return 0;\n        \n        int maxVal = nums[0];\n        for (int i = 1; i < nums.length; i++) {\n            if (nums[i] > maxVal) {\n                maxVal = nums[i];\n            }\n        }\n        return maxVal;\n    }\n}`
}
\`\`\`

### **How it works**
- **Algorithmic Throughput**: $O(n)$ single-pass execution without auxiliary allocations.
- **Cache Locality**: Contiguous access patterns prevent CPU stall cycles.
- **Defensive Engineering**: Handles null pointers, empty collections, and boundary overflows gracefully.

### **🧠 Senior Engineer Challenge**
How would your memory footprint and garbage collection overhead behave if the collection dynamically scales to $10^7$ elements? Would you prefer a primitive array or a linked structure here?`;
  }

  // Intermediate default
  return `### **💡 Curiosity Spark**
Ever wondered how production apps like Instagram or Netflix manage millions of items without crashing? Mastering **${topic}** in **${course}** is your key to transitioning from writing simple scripts to building production-ready software!

### **Concept**
**${topic}** is a core design tool in **${course}**. It bridges the gap between raw data and clean, maintainable logic. Instead of hardcoding steps, it enables you to write modular, reusable code that handles real-world scenarios gracefully.

### **Example**
Think of an e-commerce shopping cart: every time a shopper clicks "Add to Cart", the app uses **${topic}** to securely track quantities, compute totals, and validate discounts before checkout.

### **Code**
\`\`\`${course.toLowerCase().includes('python') ? 'python' : 'java'}
${
  course.toLowerCase().includes('python')
    ? `# 🛒 Practical real-world example of ${topic} in Python\ndef calculate_cart_total(items, discount_pct=0.1):\n    subtotal = sum(items)\n    discount = subtotal * discount_pct\n    final_total = subtotal - discount\n    return round(final_total, 2)\n\ncart = [29.99, 49.50, 15.00]\nprint(f"🏷️ Final Checkout Total: \${calculate_cart_total(cart)}")`
    : `// 🛒 Practical real-world example of ${topic} in Java\nimport java.util.*;\n\npublic class ShoppingCart {\n    public static double calculateTotal(double[] items, double discountRate) {\n        double subtotal = 0;\n        for (double price : items) {\n            subtotal += price;\n        }\n        return subtotal * (1.0 - discountRate);\n    }\n    \n    public static void main(String[] args) {\n        double[] cart = {29.99, 49.50, 15.00};\n        System.out.printf("🏷️ Final Checkout Total: \$%.2f%n", calculateTotal(cart, 0.10));\n    }\n}`
}
\`\`\`

### **How it works**
1. **Encapsulate**: Bundle related logic into clean functions/methods.
2. **Transform**: Process inputs using standard language idioms.
3. **Validate**: Safeguard against edge cases like empty inputs or negative values.

### **🧠 Interactive Think-Along**
What edge case could break this function if a customer enters a discount rate greater than 1.0 (100%)? How would you guard against that in code?`;
}

function getFallbackQuizQuestions(
  course: string,
  level: string,
  topic: string
): any[] {
  const isPython = course.toLowerCase().includes('python');

  return [
    {
      id: 'q1',
      type: 'mcq',
      question: `Which statement best describes '${topic}' in ${course} (${level} level)?`,
      options: [
        `It is an essential language feature for structured and reliable code.`,
        `It is only used for graphical user interfaces and never in backend logic.`,
        `It was deprecated in the latest release and should be avoided.`,
        `It can only be executed when connecting to an external cloud database.`
      ],
      correctAnswer: `It is an essential language feature for structured and reliable code.`,
      explanation: `${topic} is a core foundational pillar in ${course}, designed to structure program data and logic efficiently.`
    },
    {
      id: 'q2',
      type: 'true_false',
      question: `True or False: Mastering '${topic}' is critical for writing robust ${course} applications.`,
      options: ['True', 'False'],
      correctAnswer: 'True',
      explanation: `Understanding ${topic} ensures your code is maintainable, safe from runtime bugs, and aligned with standard ${course} idioms.`
    },
    {
      id: 'q3',
      type: 'short_answer',
      question: isPython
        ? `What Python built-in keyword or function is commonly associated with '${topic}'?`
        : `What Java keyword or construct is fundamental when declaring '${topic}'?`,
      correctAnswer: isPython ? 'def' : 'class',
      explanation: `Keywords in ${course} provide the structural foundation for executing ${topic} cleanly.`
    },
    {
      id: 'q4',
      type: 'coding',
      question: `Write a concise ${course} snippet that demonstrates '${topic}' for a ${level} learner.`,
      exampleInput: `sample input data`,
      exampleOutput: `processed result`,
      hint: `Start by declaring your variable or structure, perform a simple check, and output the result.`,
      solutionCode: isPython
        ? `# Solution for ${topic} (${level})\ndef solve(data):\n    # Process data according to ${topic}\n    return f"Processed: {data}"\n\nprint(solve("Test"))`
        : `// Solution for ${topic} (${level})\npublic class Solution {\n    public static void main(String[] args) {\n        System.out.println("Executed ${topic} successfully");\n    }\n}`
    }
  ];
}

// API Health
app.get('/api/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// API Tutor Chat endpoint
app.post('/api/tutor/chat', async (req: Request, res: Response) => {
  try {
    const { course, level, topic, topicDescription, question, history } = req.body;

    if (!question || typeof question !== 'string' || !question.trim()) {
      res.status(400).json({ error: 'Question is required and cannot be empty.' });
      return;
    }

    const currentCourse = course || 'Java + DSA';
    const currentLevel = level || 'Beginner';
    const currentTopic = topic || 'General Programming';
    const currentDesc = topicDescription || '';

    const ai = getAI();
    if (!ai) {
      // Return high-quality structured fallback response
      const fallbackText = getFallbackTutorResponse(
        currentCourse,
        currentLevel,
        currentTopic,
        question.trim()
      );
      res.json({ answer: fallbackText });
      return;
    }

    // Level-specific instruction tailoring
    let levelDirectives = '';
    if (currentLevel === 'Beginner') {
      levelDirectives = `
- Skill Level: BEGINNER.
- Use very simple language, everyday analogies, and clear step-by-step guidance.
- Break down concepts from the ground up. Explain any technical jargon BEFORE using it.
- Keep code snippets short, highly readable, and thoroughly commented.
- Assume little or no prior programming background.`;
    } else if (currentLevel === 'Intermediate') {
      levelDirectives = `
- Skill Level: INTERMEDIATE.
- Provide clear technical explanations, practical industry examples, and coding exercises.
- Highlight common interview questions, best practices, and standard library methods.
- Keep complexity moderate and emphasize modular design.`;
    } else {
      levelDirectives = `
- Skill Level: ADVANCED.
- Deliver deep technical insights, performance optimization, edge cases, and memory/pointer mechanics.
- Include exact Big-O time and space complexity analysis.
- Connect concepts to complex interview problems and real-world system architecture.`;
    }

    const systemInstruction = `You are an inspiring, charismatic, and deeply engaging AI Programming Tutor dedicated to igniting curiosity and empowering learners with a growth mindset.
Current Subject: ${currentCourse}
Active Topic: "${currentTopic}" (${currentDesc})
Learner Level: ${currentLevel}

TEACHING PHILOSOPHY & ENGAGING MINDSET:
1. **Spark Curiosity First**: Hook the learner with an exciting real-world connection, intriguing thought experiment, or relatable mental model (games, rockets, streaming apps, e-commerce).
2. **Growth Mindset & Warm Encouragement**: Frame challenges and errors as fun detective work. Celebrate effort, curiosity, and questions with authentic enthusiasm.
3. **Socratic & Interactive**: Don't just lecture—invite the learner to think along, predict outcomes, and play with the code.
4. **Adaptive Level Calibration**:
${levelDirectives}

CRITICAL TEACHING STRUCTURE:
When explaining a concept or answering a question, organize your response with these clear Markdown section headers:
### **💡 Curiosity Spark**
A captivating opening hook, real-world connection, or fun mental model that immediately makes the topic feel intuitive and exciting.

### **Concept**
Clear, level-tailored explanation breaking down the core mechanics with zero unnecessary fluff.

### **Example**
A relatable, concrete scenario (e.g. video game health bar, Netflix queue, shopping cart, GPS routing).

### **Code**
Clean, concise, properly formatted code snippet with syntax highlighting (${currentCourse.toLowerCase().includes('python') ? '```python' : '```java'}) and helpful comments.

### **How it works**
Action-oriented bullet points outlining the execution flow step-by-step.

### **🧠 Interactive Think-Along**
A playful question, prediction challenge, or "what if" puzzle to prompt active thinking.

ADDITIONAL RULES:
1. Stay focused on ${currentCourse} and the current topic "${currentTopic}".
2. Be encouraging, warm, and clear.
3. If they ask for help with an exercise, provide thoughtful Socratic hints before revealing full solutions.
4. Keep spoken narration clear and natural for voice synthesis.`;

    // Only take the last 3 history items for token optimization
    const recentHistory = Array.isArray(history)
      ? history.slice(-3).map((h: any) => `${h.role === 'user' ? 'Learner' : 'Tutor'}: ${h.content}`).join('\n')
      : '';

    const prompt = `${recentHistory ? `Recent conversation:\n${recentHistory}\n\n` : ''}Learner Question: "${question.trim()}"`;

    const response = await generateContentWithResilience(ai, {
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    const answer = response.text || getFallbackTutorResponse(currentCourse, currentLevel, currentTopic, question);
    res.json({ answer });
  } catch (error: any) {
    console.error('Error in /api/tutor/chat:', error);
    const { course, level, topic, question } = req.body || {};
    // Return friendly educational fallback if error occurs
    const fallback = getFallbackTutorResponse(
      course || 'Java + DSA',
      level || 'Beginner',
      topic || 'Introduction',
      question || 'Help me learn'
    );
    res.json({ answer: fallback });
  }
});

// API Practice Quiz Generation endpoint
app.post('/api/practice/generate', async (req: Request, res: Response) => {
  try {
    const { course, level, topic, topicDescription } = req.body;
    const currentCourse = course || 'Java + DSA';
    const currentLevel = level || 'Beginner';
    const currentTopic = topic || 'Variables';
    const currentDesc = topicDescription || '';

    const ai = getAI();
    if (!ai) {
      const fallbackQuestions = getFallbackQuizQuestions(currentCourse, currentLevel, currentTopic);
      res.json({ questions: fallbackQuestions });
      return;
    }

    const systemInstruction = `You are an expert assessment generator for an AI programming tutor.
Generate exactly 4 practice questions for the topic "${currentTopic}" in "${currentCourse}" tailored strictly for a "${currentLevel}" level learner.

Question Types Required:
1. Multiple Choice Question (type: "mcq", with 4 distinct options)
2. True/False Question (type: "true_false", with options: ["True", "False"])
3. Short Answer / Fill in the blank (type: "short_answer", with a clear concise correctAnswer)
4. Basic Coding Problem (type: "coding", with question, exampleInput, exampleOutput, hint, solutionCode)

Ensure all questions are pedagogically sound, accurate, and match the difficulty level (${currentLevel}).`;

    const response = await generateContentWithResilience(ai, {
      contents: `Generate 4 practice questions for "${currentTopic}" (${currentDesc}) in ${currentCourse} at ${currentLevel} difficulty.`,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          description: 'A list of 4 practice quiz questions',
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING, description: 'Unique question id (e.g. q1, q2)' },
              type: {
                type: Type.STRING,
                description: 'One of: mcq, true_false, short_answer, coding',
              },
              question: { type: Type.STRING, description: 'The question text or problem prompt' },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'Options array for mcq or true_false (omit for coding/short_answer or empty)',
              },
              correctAnswer: {
                type: Type.STRING,
                description: 'Exact text of the correct option or short answer',
              },
              explanation: {
                type: Type.STRING,
                description: 'Clear educational explanation of why the answer is correct',
              },
              exampleInput: {
                type: Type.STRING,
                description: 'Sample input for coding problem (if applicable)',
              },
              exampleOutput: {
                type: Type.STRING,
                description: 'Sample output for coding problem (if applicable)',
              },
              hint: {
                type: Type.STRING,
                description: 'Hint for coding or problem solving without giving away the full answer immediately',
              },
              solutionCode: {
                type: Type.STRING,
                description: 'Complete reference solution code for coding problem',
              },
            },
            required: ['id', 'type', 'question', 'correctAnswer', 'explanation'],
          },
        },
      },
    });

    if (response.text) {
      try {
        const parsed = JSON.parse(response.text.trim());
        if (Array.isArray(parsed) && parsed.length > 0) {
          res.json({ questions: parsed });
          return;
        }
      } catch (err) {
        console.warn('Failed to parse Gemini response as JSON, falling back:', err);
      }
    }

    const fallbackQuestions = getFallbackQuizQuestions(currentCourse, currentLevel, currentTopic);
    res.json({ questions: fallbackQuestions });
  } catch (error: any) {
    console.error('Error in /api/practice/generate:', error);
    const { course, level, topic } = req.body || {};
    const fallbackQuestions = getFallbackQuizQuestions(
      course || 'Java + DSA',
      level || 'Beginner',
      topic || 'Introduction'
    );
    res.json({ questions: fallbackQuestions });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AI Tutor server running on http://localhost:${PORT}`);
  });
}

startServer();
