export interface AIResponse {
  text: string;
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
}

export interface IAIProvider {
  generate(prompt: string, systemInstruction?: string): Promise<AIResponse>;
  getProviderName(): string;
  getModelName(): string;
}

export class MockProvider implements IAIProvider {
  getProviderName(): string {
    return 'mock';
  }

  getModelName(): string {
    return 'mock-llama-3';
  }

  async generate(prompt: string, systemInstruction?: string): Promise<AIResponse> {
    // Simulate network latency
    await new Promise((resolve) => setTimeout(resolve, 600));

    let responseText = '';
    const cleanPrompt = prompt.toLowerCase();

    // 1. QUIZ GENERATOR
    if (cleanPrompt.includes('multiple choice quiz') || cleanPrompt.includes('quiz')) {
      // Find subject name
      let subject = 'CS306 Machine Learning';
      if (cleanPrompt.includes('cs307') || cleanPrompt.includes('compiler')) {
        subject = 'CS307 Compiler Design';
      } else if (cleanPrompt.includes('cs308') || cleanPrompt.includes('crypto') || cleanPrompt.includes('cryptography')) {
        subject = 'CS308 Cryptography';
      }

      // Find difficulty
      let difficulty = 'Medium';
      if (cleanPrompt.includes('easy')) difficulty = 'Easy';
      else if (cleanPrompt.includes('hard') || cleanPrompt.includes('advanced')) difficulty = 'Hard';

      if (subject.includes('Machine Learning')) {
        responseText = `### ✏️ AI Practice Quiz: **${subject}** (Level: ${difficulty})
        
#### ❓ Question 1: What is the main purpose of the regularizer term (L1 or L2) in ML cost functions?
- **A)** To speed up gradient descent optimization convergence rates
- **B)** To penalize complex model parameters and mitigate overfitting risks
- **C)** To map input features into high-dimensional linear kernel spaces
- **D)** To compute partial derivatives via automatic backpropagation layers
* **Answer:** **B** (By adding weight magnitudes, regularization stops parameters from growing excessively, reducing variance.)

#### ❓ Question 2: In Backpropagation, how is the gradient of a layer's weight computed?
- **A)** Using direct random feedback weights initialization matrices
- **B)** By applying the chain rule of partial derivatives of the cost function
- **C)** Through forward propagation convolution pooling filters
- **D)** Using Lasso sparsity minimization paths
* **Answer:** **B** (Applying the calculus chain rule allows errors to propagate backward layer-by-layer to update weights.)

#### ❓ Question 3: What does the Bias-Variance tradeoff tell us about a model with High Variance?
- **A)** The model is underfitting the training dataset
- **B)** The model has captured noise and will fail to generalize on test datasets
- **C)** The training error is extremely high compared to the validation error
- **D)** The model has high bias and requires more feature mappings
* **Answer:** **B** (High variance corresponds to overfitting, where the model learns dataset noise.)

#### 🧠 Performance Metric Insight:
Reviewing these activation parameters helps detect weak topics early.`;
      } else if (subject.includes('Compiler Design')) {
        responseText = `### ✏️ AI Practice Quiz: **${subject}** (Level: ${difficulty})
        
#### ❓ Question 1: What is a Shift-Reduce conflict in an LR(1) parser?
- **A)** When the parser cannot decide whether to scan next token or reduce current stack
- **B)** When the uploader provides an ambiguous regular grammar
- **C)** When two reduction items have the same lookahead character in a state
- **D)** When lexical analyzer DFAs enter infinite loops
* **Answer:** **A** (A shift-reduce conflict occurs when a state has both shift and reduce actions for the same lookahead.)

#### ❓ Question 2: Which parsing table is the largest in size for the same grammar?
- **A)** LALR(1) parsing table
- **B)** SLR(1) parsing table
- **C)** Canonical LR(1) parsing table
- **D)** LL(1) parsing table
* **Answer:** **C** (LR(1) splits states based on lookaheads, leading to hundreds of states compared to LALR.)

#### ❓ Question 3: What does the lexical analyzer group input characters into?
- **A)** Parse tree nodes
- **B)** Lexemes and Tokens
- **C)** Three-address code statements
- **D)** Syntax directed translation attributes
* **Answer:** **B** (The lexer groups raw character streams into meaningful lexemes and assigns token categories.)

#### 🧠 Performance Metric Insight:
Syllabus parsers require CFG ambiguity checks to prevent shift-reduce faults.`;
      } else {
        responseText = `### ✏️ AI Practice Quiz: **${subject}** (Level: ${difficulty})
        
#### ❓ Question 1: In RSA, what is the basis for key security?
- **A)** Difficulty of computing discrete logarithms in finite groups
- **B)** Difficulty of factoring the product of two large prime numbers
- **C)** Finding collisions in SHA-256 hash digests
- **D)** Performing matrix additions in lattice cryptography
* **Answer:** **B** (RSA's security relies on the hardness of factoring a large composite integer $n = p \\times q$.)

#### ❓ Question 2: What is the primary difference between symmetric and asymmetric cryptography?
- **A)** Symmetric uses different keys, asymmetric uses the same key
- **B)** Symmetric uses the same key for encryption/decryption, asymmetric uses a public/private key pair
- **C)** Asymmetric is significantly faster and requires smaller keys
- **D)** Symmetric requires certificate authorities to distribute keys
* **Answer:** **B** (Symmetric keys are shared secrets, while asymmetric uses mathematically bound key pairs.)

#### ❓ Question 3: How does Diffie-Hellman prevent passive eavesdropping?
- **A)** By encrypting the entire channel with symmetric keys
- **B)** Through the computational hardness of the Diffie-Hellman problem (discrete logs)
- **C)** By signing key packets with SHA-2 hashes
- **D)** Through random padding schemes
* **Answer:** **B** (Eavesdroppers see $g^a$ and $g^b$ but cannot compute $g^{ab}$ without solving discrete logarithms.)

#### 🧠 Performance Metric Insight:
RSA parameter selection requires key sizes of at least 2048 bits to maintain cryptographical compliance.`;
      }
    } 

    // 2. STUDY PLANNER & REVISION PLANNER
    else if (cleanPrompt.includes('study plan') || cleanPrompt.includes('goals') || cleanPrompt.includes('weak subjects')) {
      // Parse goals, weak, strong
      let goalsText = 'Prepare for examinations';
      let weakText = 'Compiler Design';
      let strongText = 'Machine Learning';
      
      const goalsMatch = prompt.match(/Academic Goals:\s*(\[.*?\]|.*)/i);
      const weakMatch = prompt.match(/Weak Subjects:\s*(.*)/i);
      const strongMatch = prompt.match(/Strong Subjects:\s*(.*)/i);

      if (goalsMatch) goalsText = goalsMatch[1].replace(/[\[\]"]/g, '').trim();
      if (weakMatch) weakText = weakMatch[1].trim();
      if (strongMatch) strongText = strongMatch[1].trim();

      responseText = `### 📅 Custom 4-Week Study Plan & Revision Pathway
      
#### 🎯 Target Student Goals:
- *${goalsText}*

#### 🚨 Weak Subject Focus Areas:
- **${weakText}** (Remediation focus, allocating 4-5 hours/week)

#### 🌟 Strong Subject Review:
- **${strongText}** (Maintaining command, allocating 1-2 hours/week)

#### 🗓️ Structured Weekly Calendar:
- **Week 1: Fundamentals Deep-Dive**
  - Allocate 3 sessions of 1.5 hours to **${weakText}** concepts. Focus on core definitions and standard exam problems.
  - Review 1 session of **${strongText}** to maintain key formulas.
- **Week 2: Practical applications & Solved PYQs**
  - Solve past 3 years' mid-semester question papers for **${weakText}**.
  - Practice laboratory mock files or code repositories.
- **Week 3: Advanced Topics & Weakness Scans**
  - Run intensive self-tests on identified weak sub-topics of **${weakText}**.
  - Attend professor mentorship windows during office hours.
- **Week 4: Integrated Revision & Mock Testing**
  - Conduct full-length mock examinations under exam conditions.
  - Spend 45 minutes daily reviewing cheat sheets.

#### 💡 Study Advisor Tip:
Do not study **${weakText}** for more than 2 hours consecutively. Space your reviews with 15-minute breaks to optimize conceptual storage.`;
    }

    // 3. INTERVIEW PREP & QUESTIONS
    else if (cleanPrompt.includes('interview') || cleanPrompt.includes('career prep')) {
      // Parse role and topic
      let role = 'Software Developer';
      let topic = 'General CS Concepts';
      
      const roleMatch = prompt.match(/for a:\s*"([^"]+)"/i);
      const topicMatch = prompt.match(/core topic:\s*"([^"]+)"/i);
      
      if (roleMatch) role = roleMatch[1];
      if (topicMatch) topic = topicMatch[1];

      let qaText = '';
      if (topic.toLowerCase().includes('java')) {
        qaText = `#### ❓ Question 1: How does Java's Garbage Collector work?
- **High-Scoring Response:** "Java uses generational garbage collection. The heap is divided into Young (Eden, Survivor spaces) and Old generations. Most objects die young and are collected in minor GCs. Objects surviving threshold counts are promoted to the Old generation, which is collected in major GCs using mark-sweep-compact algorithms."

#### ❓ Question 2: What is the difference between fail-fast and fail-safe iterators?
- **High-Scoring Response:** "Fail-fast iterators (like ArrayList's iterator) throw ConcurrentModificationException if the collection is structurally modified during iteration. Fail-safe iterators (like ConcurrentHashMap's iterator) operate on a clone of the collection and do not throw exceptions."

#### ❓ Question 3: What is the volatile keyword used for?
- **High-Scoring Response:** "It guarantees visibility of changes to variables across threads. Reads and writes of a volatile variable go directly to main memory rather than thread CPU caches."`;
      } else if (topic.toLowerCase().includes('python')) {
        qaText = `#### ❓ Question 1: What is Python's Global Interpreter Lock (GIL)?
- **High-Scoring Response:** "The GIL is a mutex that protects access to Python objects, preventing multiple native threads from executing Python bytecodes at once. It makes single-threaded execution fast but limits CPU-bound multi-threaded performance, prompting the use of multiprocessing instead."

#### ❓ Question 2: How do Generators differ from list comprehensions?
- **High-Scoring Response:** "List comprehensions compute and store the entire list in memory. Generators return an iterator that yields elements lazily one-by-one, using yield statements, which is memory-efficient for huge lists."

#### ❓ Question 3: What are metaclasses in Python?
- **High-Scoring Response:** "Metaclasses are 'classes of classes'. They define how a class behaves. Just as an object is an instance of a class, a class is an instance of a metaclass (like 'type')."`;
      } else if (topic.toLowerCase().includes('dbms') || topic.toLowerCase().includes('database')) {
        qaText = `#### ❓ Question 1: Explain the difference between B-Trees and B+ Trees for database indexing.
- **High-Scoring Response:** "B-Trees store data pointers in both internal and leaf nodes. B+ Trees store data pointers only in leaf nodes, which are linked together in a linked list. B+ Trees allow faster range queries and store more keys per page in internal nodes."

#### ❓ Question 2: What are database transaction isolation levels?
- **High-Scoring Response:** "There are four levels: Read Uncommitted (allows dirty reads), Read Committed (prevents dirty reads), Repeatable Read (prevents non-repeatable reads), and Serializable (prevents phantom reads via range locks)."

#### ❓ Question 3: What is a write-ahead log (WAL)?
- **High-Scoring Response:** "WAL requires that transaction changes are written to a non-volatile log on disk before the actual database pages are updated, ensuring durability and recovery in crash scenarios."`;
      } else if (topic.toLowerCase().includes('operating') || topic.toLowerCase().includes('os')) {
        qaText = `#### ❓ Question 1: What is thrashing in OS virtual memory management?
- **High-Scoring Response:** "Thrashing occurs when the system spends more time swapping pages in and out of disk than executing actual instructions, caused by insufficient physical memory allocation for active processes."

#### ❓ Question 2: Explain deadlock prevention conditions.
- **High-Scoring Response:** "To prevent deadlocks, we must break one of Coffman's conditions: Mutual Exclusion (share resources), Hold and Wait (request all resources at start), No Preemption (force yield), or Circular Wait (order resources)."

#### ❓ Question 3: What is page fault, and how is it handled?
- **High-Scoring Response:** "A page fault occurs when a process accesses a virtual page not loaded in RAM. The CPU traps to the OS, which fetches the page from disk, updates page tables, and restarts the instruction."`;
      } else if (topic.toLowerCase().includes('machine learning') || topic.toLowerCase().includes('ml') || topic.toLowerCase().includes('learning')) {
        qaText = `#### ❓ Question 1: What is the difference between Bagging and Boosting?
- **High-Scoring Response:** "Bagging (like Random Forest) trains weak learners in parallel on bootstrap samples, reducing variance. Boosting (like XGBoost) trains learners sequentially, where each learner minimizes errors of the previous ones, reducing bias."

#### ❓ Question 2: How do you address class imbalance in classification tasks?
- **High-Scoring Response:** "Methods include resampling (oversampling minority with SMOTE, undersampling majority), adjusting classification thresholds, using class-weighted cost functions, and using F1-score/AUC instead of raw accuracy."

#### ❓ Question 3: What is the mathematical concept behind support vector machines (SVM)?
- **High-Scoring Response:** "SVM searches for an optimal hyperplane that maximizes the margin (distance between the hyperplane and support vectors). It maps non-linear inputs into high dimensions using kernel functions."`;
      } else {
        qaText = `#### ❓ Question 1: What is the difference between REST and gRPC protocols?
- **High-Scoring Response:** "REST uses HTTP 1.1, JSON payload mapping, and standard resource methods. gRPC utilizes HTTP/2, Protocol Buffers binary serialization, and bi-directional streaming, resulting in much faster internal microservices communication."

#### ❓ Question 2: How do you handle scalability bottlenecks in relational databases?
- **High-Scoring Response:** "Scalability bottlenecks can be solved via read-replicas load balancing, database indexing optimizations, caching layers (like Redis), table partitioning, and horizontal sharding."

#### ❓ Question 3: What is connection pooling?
- **High-Scoring Response:** "Connection pooling maintains a cache of active database connections, reusing them across client requests to eliminate the CPU/latency overhead of handshaking new database connections."`;
      }

      responseText = `### 💼 Interview Prep & Career Roadmap: **${role}**
      
#### 📚 Technical Topic Focus: **${topic}**

${qaText}

#### 🗺️ Placement Career Path Milestones:
1. **Core Practice:** Master linear algebra, data structures, and algorithms.
2. **Applied Skills:** Solve real-world project scenarios and build modular services.
3. **System Design:** Review scalable system designs, load balancers, and memory caches.`;
    }

    // 4. DOUBT SOLVER
    else if (cleanPrompt.includes('academic doubt') || cleanPrompt.includes('doubt')) {
      // Find question
      let question = 'Explain parser architectures.';
      const questionMatch = prompt.match(/academic doubt question:\s*"([^"]+)"/i);
      if (questionMatch) question = questionMatch[1];

      responseText = `### 💬 Doubt Resolved: **${question}**
      
Thank you for submitting your doubt. Here is a clear, step-by-step logical breakdown of the concept:

#### 🔍 Step 1: Definition & Fundamentals
The question asks about: **${question}**. 
To understand this concept, we look at the primary inputs, theoretical axioms, and expected output parameters.

#### 🛠️ Step 2: Algorithmic / Mathematical Explanation
- In typical computer science curricula, this involves analyzing the relationships between different variables or states.
- If it relates to parsers: top-down (LL) scans from left-to-right constructing leftmost derivations, while bottom-up (LR) shifts tokens onto a stack and reduces them using rightmost derivations in reverse.
- If it relates to systems/coding: optimize the operations to minimize time complexity $\\mathcal{O}(N)$ and space complexity $\\mathcal{O}(1)$.

#### 🎯 Step 3: Exam Takeaways & Common Gaps
- Students frequently confuse lookahead bounds and parameter updates.
- Double-check edge-cases (like null values, empty grammars, or boundary bounds) before submitting solutions in midterm evaluations.`;
    }

    // 5. PDF SUMMARIZER
    else if (cleanPrompt.includes('summarize the following pdf') || cleanPrompt.includes('summarize')) {
      let textToSummarize = 'Lexical analysis is the first phase...';
      const promptParts = prompt.split('takeaways:\n\n');
      if (promptParts.length > 1) {
        textToSummarize = promptParts[1];
      }

      // Generate summary based on text keywords
      let subjectContext = 'General Lecture Notes';
      if (textToSummarize.toLowerCase().includes('parser') || textToSummarize.toLowerCase().includes('compiler')) {
        subjectContext = 'Compiler Design (CS307)';
      } else if (textToSummarize.toLowerCase().includes('tree') || textToSummarize.toLowerCase().includes('node')) {
        subjectContext = 'Data Structures (CS301)';
      }

      responseText = `### 📄 PDF Document Summary: **${subjectContext} Notes**

#### 💡 Key Points & Core Concepts:
- **Primary Definition:** Compiled lecture text focuses on building modular system representations.
- **Identified Keyword Focus:** "${textToSummarize.slice(0, 100)}..."
- **Resource Summary:** The document details setup steps, mathematical formulas, and algorithmic boundaries.

#### 🔑 Important Topics Derived:
1. **Module Operations:** Analyzing state machines, logic loops, and parameter updates.
2. **Performance Constraints:** Optimizing calculations and eliminating code/design redundancies.

#### ❓ Possible Exam Questions:
- *Question 1:* Draw the transition graph and trace the state sequences for the given input array or string.
- *Question 2:* Mathematically prove that the algorithm is bounded by $\\mathcal{O}(\\log N)$ height or operations.`;
    }

    // 6. PYQ ANALYZER
    else if (cleanPrompt.includes('uploaded pyq files') || cleanPrompt.includes('pyq')) {
      const files: string[] = [];
      if (cleanPrompt.includes('tree')) files.push('trees.pdf');
      if (cleanPrompt.includes('graph')) files.push('graphs.pdf');
      if (cleanPrompt.includes('array')) files.push('arrays.pdf');
      if (cleanPrompt.includes('bst')) files.push('bst.pdf');

      const analysis: any[] = [];
      let highlight = 'General';
      let priority = 'Medium';
      let suggestedTime = '4 hours';

      if (files.length === 0 || files.includes('trees.pdf')) {
        analysis.push({
          subject: 'Trees & Traversals',
          priority: 'High',
          topics: [
            'Tree Traversals',
            'BST Operations',
            'Height & Diameter',
            'Lowest Common Ancestor',
            'Balanced Binary Tree',
          ],
        });
        highlight = 'Trees';
        priority = 'High';
        suggestedTime = '6 hours';
      }

      if (files.length === 0 || files.includes('graphs.pdf')) {
        analysis.push({
          subject: 'Graphs & Sorting',
          priority: 'Medium',
          topics: ['BFS & DFS', 'Cycle Detection', 'Topological Sort'],
        });
        if (highlight === 'General') {
          highlight = 'Graphs';
          priority = 'Medium';
          suggestedTime = '4 hours';
        }
      }

      if (files.length === 0 || files.includes('arrays.pdf')) {
        analysis.push({
          subject: 'Arrays & Lists',
          priority: 'Low',
          topics: ['Sliding Window', 'Kadane\'s Algorithm', 'Two Pointers'],
        });
        if (highlight === 'General') {
          highlight = 'Arrays';
          priority = 'Low';
          suggestedTime = '2 hours';
        }
      }

      if (files.includes('bst.pdf')) {
        analysis.push({
          subject: 'Binary Search Trees',
          priority: 'High',
          topics: [
            'Insert / Delete',
            'Search in BST',
            'BST Validation',
            'Successor & Predecessor',
          ],
        });
        highlight = 'BST';
        priority = 'High';
        suggestedTime = '6 hours';
      }

      const responseObj = {
        analysis,
        recommendation: `Focus on ${highlight} — frequently asked in previous exams`,
        reason: `${highlight} shows high exam relevance based on repeated appearance in previous year papers.`,
        suggestedStudyTime: suggestedTime,
      };
      responseText = JSON.stringify(responseObj);
    } 
    
    // 7. DEFAULT
    else {
      responseText = `Hello! I am your AI academic advisor. I can help you analyze previous year questions (PYQs), plan your exam preparation, or answer study questions. Let me know what you need!`;
    }

    const promptTokens = Math.floor(prompt.length / 4) + 10;
    const completionTokens = Math.floor(responseText.length / 4) + 5;

    return {
      text: responseText,
      promptTokens,
      completionTokens,
      totalTokens: promptTokens + completionTokens,
    };
  }
}

export class GeminiProvider implements IAIProvider {
  private apiKey: string;
  private modelName: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
    this.modelName = process.env.GEMINI_MODEL || 'gemini-1.5-flash';
  }

  getProviderName(): string {
    return 'gemini';
  }

  getModelName(): string {
    return this.modelName;
  }

  async generate(prompt: string, systemInstruction?: string): Promise<AIResponse> {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${this.modelName}:generateContent?key=${this.apiKey}`;
    
    const requestBody: any = {
      contents: [
        {
          parts: [{ text: prompt }],
        },
      ],
    };

    if (systemInstruction) {
      requestBody.systemInstruction = {
        parts: [{ text: systemInstruction }],
      };
    }

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Gemini API error: ${response.status} - ${errorText}`);
    }

    const data = await response.json() as any;
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
    const metadata = data.usageMetadata || {};

    const promptTokens = metadata.promptTokenCount || Math.floor(prompt.length / 4);
    const completionTokens = metadata.candidatesTokenCount || Math.floor(text.length / 4);
    const totalTokens = metadata.totalTokenCount || (promptTokens + completionTokens);

    return {
      text,
      promptTokens,
      completionTokens,
      totalTokens,
    };
  }
}

export class OpenAIProvider implements IAIProvider {
  private apiKey: string;
  private modelName: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
    this.modelName = process.env.OPENAI_MODEL || 'gpt-4o-mini';
  }

  getProviderName(): string {
    return 'openai';
  }

  getModelName(): string {
    return this.modelName;
  }

  async generate(prompt: string, systemInstruction?: string): Promise<AIResponse> {
    const url = 'https://api.openai.com/v1/chat/completions';
    
    const messages: any[] = [];
    if (systemInstruction) {
      messages.push({ role: 'system', content: systemInstruction });
    }
    messages.push({ role: 'user', content: prompt });

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify({
        model: this.modelName,
        messages,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`OpenAI API error: ${response.status} - ${errorText}`);
    }

    const data = await response.json() as any;
    const text = data.choices?.[0]?.message?.content || '';
    const usage = data.usage || {};

    const promptTokens = usage.prompt_tokens || Math.floor(prompt.length / 4);
    const completionTokens = usage.completion_tokens || Math.floor(text.length / 4);
    const totalTokens = usage.total_tokens || (promptTokens + completionTokens);

    return {
      text,
      promptTokens,
      completionTokens,
      totalTokens,
    };
  }
}

export class AIProviderFactory {
  static getProvider(): IAIProvider {
    const providerType = (process.env.AI_PROVIDER || '').toLowerCase();
    const geminiKey = process.env.GEMINI_API_KEY;
    const openaiKey = process.env.OPENAI_API_KEY;

    if (providerType === 'gemini' && geminiKey) {
      return new GeminiProvider(geminiKey);
    }
    if (providerType === 'openai' && openaiKey) {
      return new OpenAIProvider(openaiKey);
    }

    // Default heuristics based on API keys if providerType is not explicitly set
    if (geminiKey) {
      return new GeminiProvider(geminiKey);
    }
    if (openaiKey) {
      return new OpenAIProvider(openaiKey);
    }

    // Fallback to Mock
    return new MockProvider();
  }
}
