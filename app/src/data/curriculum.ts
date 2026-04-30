export interface Book {
  id: string;
  title: string;
  author: string;
  slug: string;
  pathSlug: string;
  pathName: string;
  pathColor: string;
  glowColor: string;
  cardBg: string;
  difficulty: string;
  timeEstimate: string;
  description: string;
  coverImage: string;
  chapters: Chapter[];
  goldenNuggets: GoldenNugget[];
  skillTracks: SkillTrack[];
  reflectionQuestions: ReflectionQuestion[];
  practiceExercises: PracticeExercise[];
}

export interface Chapter {
  number: number;
  title: string;
  summary: string;
  keyLessons: string[];
  quotes?: string[];
  actionableTakeaways?: string[];
}

export interface GoldenNugget {
  id: string;
  title: string;
  content: string;
  chapter: number;
  chapterTitle: string;
}

export interface SkillTrack {
  id: string;
  name: string;
  description: string;
  level: number;
  maxLevel: number;
  color: string;
}

export interface ReflectionQuestion {
  id: string;
  question: string;
  context: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface PracticeExercise {
  id: string;
  title: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedMinutes: number;
  type: 'coding' | 'reflection' | 'design' | 'analysis';
}

export interface LearningPath {
  slug: string;
  name: string;
  color: string;
  glowColor: string;
  cardBg: string;
  description: string;
  icon: string;
  books: Book[];
}

// ─── Mindset & Mastery ───
const programmersBrain: Book = {
  id: 'programmers-brain',
  title: "The Programmer's Brain",
  author: 'Felienne Hermans',
  slug: 'programmers-brain',
  pathSlug: 'mindset-mastery',
  pathName: 'Mindset & Mastery',
  pathColor: '#8B5CF6',
  glowColor: '#A78BFA',
  cardBg: 'rgba(139, 92, 246, 0.15)',
  difficulty: 'Intermediate',
  timeEstimate: '12-18 hours',
  description:
    'What every programmer needs to know about cognition. Understand how your brain processes code through short-term memory, long-term memory, and working memory.',
  coverImage: '/book-covers/programmers-brain.png',
  chapters: [
    {
      number: 1,
      title: 'Decoding your confusion while coding',
      summary:
        'Introduces the three cognitive systems involved in processing code: short-term memory (STM), long-term memory (LTM), and working memory. Confusion stems from a lack of information (STM), a lack of knowledge (LTM), or a lack of processing power (working memory).',
      keyLessons: [
        'Confusion when reading code always traces to one of three cognitive processes: STM, LTM, or working memory',
        'STM is like RAM — it briefly holds 2-6 items; LTM is like a hard drive — it stores knowledge long-term',
        'Beacons (familiar landmarks in code) help experts quickly understand unfamiliar code',
      ],
      quotes: [
        'The working memory represents the brain\'s capacity to think, to form new ideas, and to solve problems.',
        'Confusion is not a sign of weakness — it is a natural consequence of how our brains process information.',
      ],
      actionableTakeaways: [
        'When confused by code, diagnose which cognitive system is overloaded before choosing a fix',
        'If you can\'t remember parts of the code, your STM is the bottleneck — use external memory aids',
      ],
    },
    {
      number: 2,
      title: 'How to learn programming syntax quickly',
      summary:
        'Explores how to efficiently store programming syntax in long-term memory using flashcards, spaced repetition, and deliberate practice.',
      keyLessons: [
        'Store syntax in LTM using flashcards and spaced repetition',
        'Deliberate practice is more effective than passive reading',
        'Create meaningful connections to existing knowledge',
      ],
    },
    {
      number: 3,
      title: 'How to read complex code',
      summary:
        'Teaches strategies for reading complex code by managing cognitive load and using external memory aids.',
      keyLessons: [
        'Break complex code into smaller chunks',
        'Use external memory aids like notes and diagrams',
        'Manage cognitive load by focusing on one thing at a time',
      ],
    },
    {
      number: 4,
      title: 'How to solve programming problems',
      summary:
        'Covers problem-solving techniques and how to apply them effectively in programming contexts.',
      keyLessons: [
        'Use beacons to recognize familiar patterns',
        'Apply problem-solving frameworks systematically',
        'Practice with varied examples to build flexible knowledge',
      ],
    },
    {
      number: 5,
      title: 'How to understand code with a low reading speed',
      summary:
        'Explores techniques for understanding code even when reading slowly, focusing on comprehension over speed.',
      keyLessons: [
        'Reading speed is less important than comprehension',
        'Use active reading techniques to engage with code',
        'Build mental models through deliberate practice',
      ],
    },
    {
      number: 6,
      title: 'How to learn difficult concepts',
      summary:
        'Discusses strategies for learning difficult programming concepts by connecting them to existing knowledge.',
      keyLessons: [
        'Connect new concepts to existing knowledge',
        'Use analogies and metaphors to make concepts concrete',
        'Practice retrieval to strengthen memory',
      ],
    },
    {
      number: 7,
      title: 'How to increase expertise',
      summary:
        'Explores how to build expertise through deliberate practice, feedback, and continuous learning.',
      keyLessons: [
        'Expertise comes from deliberate practice, not just experience',
        'Seek feedback to identify areas for improvement',
        'Reflect on your learning process regularly',
      ],
    },
    {
      number: 8,
      title: 'How to name things',
      summary:
        'Covers the cognitive science of naming variables, functions, and classes effectively.',
      keyLessons: [
        'Good names reduce cognitive load',
        'Use consistent naming conventions',
        'Choose names that reveal intent',
      ],
    },
    {
      number: 9,
      title: 'How to avoid bad code and cognitive load',
      summary:
        'Discusses how to write code that minimizes cognitive load for yourself and others.',
      keyLessons: [
        'Avoid code smells that increase cognitive load',
        'Use linguistic antipatterns to make code more readable',
        'Refactor code to reduce complexity',
      ],
    },
    {
      number: 10,
      title: 'How to automate your thinking',
      summary:
        'Explores how to automate repetitive programming tasks to free up cognitive resources.',
      keyLessons: [
        'Automate repetitive tasks to free up cognitive resources',
        'Use tools and scripts to reduce manual work',
        'Build habits that make programming more efficient',
      ],
    },
    {
      number: 11,
      title: 'How to learn together',
      summary:
        'Discusses collaborative learning techniques and how to learn effectively with others.',
      keyLessons: [
        'Collaborative learning can accelerate understanding',
        'Use pair programming and code reviews effectively',
        'Teach others to solidify your own understanding',
      ],
    },
    {
      number: 12,
      title: 'How to design code',
      summary:
        'Covers code design principles from a cognitive science perspective.',
      keyLessons: [
        'Design code with cognitive load in mind',
        'Use consistent patterns to make code predictable',
        'Create clear mental models through good design',
      ],
    },
    {
      number: 13,
      title: 'How to work with interruptions',
      summary:
        'Explores strategies for managing interruptions and maintaining focus while programming.',
      keyLessons: [
        'Interruptions are costly — minimize them when possible',
        'Use techniques to quickly regain context after interruptions',
        'Create an environment that supports deep work',
      ],
    },
  ],
  goldenNuggets: [
    {
      id: 'pb-n1',
      title: 'Three Types of Confusion',
      content:
        'When you feel confused reading code, it always traces to one of three cognitive processes: STM (can\'t hold enough), LTM (lacks relevant schemata), or working memory (is overloaded). Diagnose before treating.',
      chapter: 1,
      chapterTitle: 'Decoding your confusion while coding',
    },
    {
      id: 'pb-n2',
      title: 'Beacons Speed Up Comprehension',
      content:
        'Beacons are familiar landmarks in code (like recognizable patterns or well-named variables) that help experts quickly understand unfamiliar code by activating relevant LTM schemata.',
      chapter: 4,
      chapterTitle: 'How to solve programming problems',
    },
  ],
  skillTracks: [
    {
      id: 'pb-s1',
      name: 'Cognitive Load Management',
      description: 'Manage cognitive load while reading and writing code',
      level: 1,
      maxLevel: 5,
      color: '#8B5CF6',
    },
    {
      id: 'pb-s2',
      name: 'Memory Optimization',
      description: 'Use STM, LTM, and working memory effectively',
      level: 1,
      maxLevel: 5,
      color: '#8B5CF6',
    },
  ],
  reflectionQuestions: [
    {
      id: 'pb-r1',
      question: 'Which type of confusion do you experience most often when reading code?',
      context: 'STM overload, LTM gap, or working memory overload?',
      difficulty: 'easy',
    },
    {
      id: 'pb-r2',
      question: 'How can you reduce cognitive load for others reading your code?',
      context: 'Think about naming, structure, and documentation',
      difficulty: 'medium',
    },
  ],
  practiceExercises: [
    {
      id: 'pb-e1',
      title: 'Confusion Diary',
      description:
        'Keep a diary for one week. Every time you feel confused reading code, note which cognitive system (STM, LTM, working memory) seems overloaded and what strategy you used to overcome it.',
      difficulty: 'beginner',
      estimatedMinutes: 30,
      type: 'reflection',
    },
  ],
};

const designForMind: Book = {
  id: 'design-for-mind',
  title: 'Design for the Mind',
  author: 'Victor S. Yocco',
  slug: 'design-for-mind',
  pathSlug: 'mindset-mastery',
  pathName: 'Mindset & Mastery',
  pathColor: '#8B5CF6',
  glowColor: '#A78BFA',
  cardBg: 'rgba(139, 92, 246, 0.15)',
  difficulty: 'Intermediate',
  timeEstimate: '12-16 hours',
  description:
    'Seven psychological principles of persuasive design. Learn how users think, decide, and behave — and how to design products that align with human psychology.',
  coverImage: '/book-covers/design-for-mind.png',
  chapters: [
    {
      number: 1,
      title: 'Introduction to psychology and design',
      summary:
        'Introduces the intersection of psychology and design, setting the foundation for applying psychological principles to create more effective user experiences.',
      keyLessons: [
        'Psychology and design are deeply interconnected',
        'Understanding user psychology leads to better design decisions',
        'Ethical considerations in persuasive design',
      ],
    },
    {
      number: 2,
      title: 'Theory of Planned Behavior',
      summary:
        'Users\' planned behaviors are shaped by their beliefs about outcomes, what others think, and whether they feel in control. Design to address all three.',
      keyLessons: [
        'Behavioral beliefs, normative beliefs, and control beliefs shape behavior',
        'Design for attitude toward behavior, subjective norm, and perceived behavioral control',
        'Behavioral intention is the key predictor of actual behavior',
      ],
    },
    {
      number: 3,
      title: 'Risky Decisions and Mental Shortcuts',
      summary:
        'People make decisions under uncertainty using mental shortcuts (heuristics). They experience losses more intensely than equivalent gains.',
      keyLessons: [
        'Loss aversion: people feel losses more intensely than equivalent gains',
        'Availability, familiarity, scarcity, and affect heuristics influence decisions',
        'Design to account for these mental shortcuts',
      ],
    },
    {
      number: 4,
      title: "Motivation, Ability, and Trigger (Fogg's Behavioral Model)",
      summary:
        'Behavior occurs when a person is sufficiently motivated, has the ability to act, and is presented with an effective trigger at the right moment.',
      keyLessons: [
        'Behavior = Motivation + Ability + Trigger',
        'Design for all three components to drive desired behaviors',
        'Triggers must appear at the right moment to be effective',
      ],
    },
    {
      number: 5,
      title: 'Influencing Choices through Design',
      summary:
        'How to use choice architecture and defaults to guide users toward beneficial decisions.',
      keyLessons: [
        'Defaults are powerful — users tend to stick with them',
        'Choice architecture shapes decisions without removing options',
        'Use nudges ethically to guide behavior',
      ],
    },
    {
      number: 6,
      title: 'Social Influence and Design',
      summary:
        'Explores how social proof, reciprocity, and social norms influence user behavior.',
      keyLessons: [
        'Social proof is a powerful motivator',
        'Reciprocity creates obligation and engagement',
        'Design for social norms to encourage desired behaviors',
      ],
    },
    {
      number: 7,
      title: 'The Power of Feedback Loops',
      summary:
        'How to use feedback loops to reinforce user behavior and create habit-forming products.',
      keyLessons: [
        'Feedback loops reinforce behavior',
        'Variable rewards create stronger habits',
        'Design feedback that is immediate and meaningful',
      ],
    },
    {
      number: 8,
      title: 'Habits and Automatic Behavior',
      summary:
        'Explores how habits form and how to design products that align with automatic behavior.',
      keyLessons: [
        'Habits form through repetition in consistent contexts',
        'Design for existing habits rather than trying to create new ones',
        'Make desired behaviors the default',
      ],
    },
    {
      number: 9,
      title: 'Designing for Emotion',
      summary:
        'How emotional design creates more engaging and memorable user experiences.',
      keyLessons: [
        'Emotions influence decision-making and memory',
        'Design for positive emotions to create delightful experiences',
        'Emotional design goes beyond usability',
      ],
    },
    {
      number: 10,
      title: 'Putting it all together',
      summary:
        'Synthesizes all seven principles into a cohesive framework for psychologically-informed design.',
      keyLessons: [
        'Apply multiple principles in combination for maximum impact',
        'Always consider ethical implications',
        'Test your designs with real users',
      ],
    },
  ],
  goldenNuggets: [
    {
      id: 'dfm-n1',
      title: "Fogg's Behavioral Model",
      content:
        'Behavior occurs only when three conditions align: Motivation (the person wants to act), Ability (they can act easily), and a Trigger (a prompt at the right moment). Remove any one and the behavior will not occur.',
      chapter: 4,
      chapterTitle: "Motivation, Ability, and Trigger",
    },
    {
      id: 'dfm-n2',
      title: 'Loss Aversion in Design',
      content:
        'People experience losses roughly 2x as intensely as equivalent gains. Frame your design messages carefully: emphasizing what users stand to lose can be more motivating than what they stand to gain.',
      chapter: 3,
      chapterTitle: 'Risky Decisions and Mental Shortcuts',
    },
  ],
  skillTracks: [
    {
      id: 'dfm-s1',
      name: 'Psychology of Design',
      description: 'Apply psychological principles to design decisions',
      level: 1,
      maxLevel: 5,
      color: '#8B5CF6',
    },
    {
      id: 'dfm-s2',
      name: 'Persuasive Design Patterns',
      description: 'Use persuasion ethically in product design',
      level: 1,
      maxLevel: 5,
      color: '#8B5CF6',
    },
  ],
  reflectionQuestions: [
    {
      id: 'dfm-r1',
      question: 'Which psychological principle could most improve a product you use daily?',
      context: 'Consider Fogg\'s model, loss aversion, or social proof',
      difficulty: 'medium',
    },
  ],
  practiceExercises: [
    {
      id: 'dfm-e1',
      title: 'Behavioral Audit',
      description:
        'Pick an app you use daily. Identify three places where Fogg\'s Behavioral Model (Motivation + Ability + Trigger) is applied to drive a specific behavior.',
      difficulty: 'beginner',
      estimatedMinutes: 20,
      type: 'analysis',
    },
  ],
};

// ─── Leadership & Career ───
const elasticLeadership: Book = {
  id: 'elastic-leadership',
  title: 'Elastic Leadership',
  author: 'Roy Osherove',
  slug: 'elastic-leadership',
  pathSlug: 'leadership-career',
  pathName: 'Leadership & Career',
  pathColor: '#22D3EE',
  glowColor: '#67E8F9',
  cardBg: 'rgba(34, 211, 238, 0.15)',
  difficulty: 'Intermediate',
  timeEstimate: '12-16 hours',
  description:
    'Growing self-organizing teams. Learn an adaptive leadership model where you match your style to your team\'s current phase: Survival Mode, Learning Mode, or Self-Organization Mode.',
  coverImage: '/book-covers/elastic-leadership.png',
  chapters: [
    {
      number: 1,
      title: 'The elastic leadership model',
      summary:
        'Introduces the three team phases (Survival, Learning, Self-Organization) and the adaptive leadership styles that match each.',
      keyLessons: [
        'Teams go through three phases: Survival, Learning, and Self-Organization',
        'Match your leadership style to the team\'s current phase',
        'Your primary role is to grow the people on your team',
      ],
    },
    {
      number: 2,
      title: 'Survival mode',
      summary:
        'When the team does not have enough time to learn. Use command-and-control to create slack time.',
      keyLessons: [
        'In survival mode, the team is constantly firefighting',
        'Use command-and-control to make decisions quickly',
        'Create slack time by removing commitments',
      ],
    },
    {
      number: 3,
      title: 'Learning mode',
      summary:
        'The team has slack time and is using it to deliberately practice new skills. Use coaching.',
      keyLessons: [
        'In learning mode, challenge people with "What are you going to do about it?"',
        'Use commitment language and give homework',
        'Push people out of their comfort zones',
      ],
    },
    {
      number: 4,
      title: 'Self-organization mode',
      summary:
        'The team can solve its own problems. Use facilitation and remove blockers.',
      keyLessons: [
        'In self-organization mode, the team solves its own problems',
        'Your role is to facilitate and remove blockers',
        'Avoid reverting to command-and-control',
      ],
    },
    {
      number: 5,
      title: 'Growing people',
      summary:
        'How to grow team members through deliberate practice, feedback, and challenging assignments.',
      keyLessons: [
        'Growing people is your primary job as a leader',
        'Use deliberate practice to build skills',
        'Give feedback frequently and specifically',
      ],
    },
  ],
  goldenNuggets: [
    {
      id: 'el-n1',
      title: 'Three Team Phases',
      content:
        'Every team is in one of three phases: Survival Mode (no time to learn, firefighting), Learning Mode (slack time for deliberate practice), or Self-Organization Mode (team solves its own problems). Your leadership style must match the phase.',
      chapter: 1,
      chapterTitle: 'The elastic leadership model',
    },
  ],
  skillTracks: [
    {
      id: 'el-s1',
      name: 'Adaptive Leadership',
      description: 'Match leadership style to team phase',
      level: 1,
      maxLevel: 5,
      color: '#22D3EE',
    },
    {
      id: 'el-s2',
      name: 'Team Growth',
      description: 'Grow team members through coaching',
      level: 1,
      maxLevel: 5,
      color: '#22D3EE',
    },
  ],
  reflectionQuestions: [
    {
      id: 'el-r1',
      question: 'Which phase is your current team in? What leadership style are you using?',
      context: 'Survival, Learning, or Self-Organization?',
      difficulty: 'easy',
    },
  ],
  practiceExercises: [
    {
      id: 'el-e1',
      title: 'Phase Assessment',
      description:
        'Assess your current team against the three-phase model. Identify which phase you\'re in and list three specific actions to move toward the next phase.',
      difficulty: 'beginner',
      estimatedMinutes: 25,
      type: 'reflection',
    },
  ],
};

const ownYourTechCareer: Book = {
  id: 'own-your-tech-career',
  title: 'Own Your Tech Career',
  author: 'Don Jones',
  slug: 'own-your-tech-career',
  pathSlug: 'leadership-career',
  pathName: 'Leadership & Career',
  pathColor: '#22D3EE',
  glowColor: '#67E8F9',
  cardBg: 'rgba(34, 211, 238, 0.15)',
  difficulty: 'Intermediate',
  timeEstimate: '15-20 hours',
  description:
    'Soft skills for technologists. Take ownership of your career through deliberate planning, networking, communication, and continuous learning.',
  coverImage: '/book-covers/own-your-tech-career.png',
  chapters: [
    {
      number: 1,
      title: 'Own your career',
      summary:
        'Your employer owns your job; you own your career. Create a life definition and success bullets to guide your career plan.',
      keyLessons: [
        'Your employer owns your job; you own your career',
        'Write a life definition as your ultimate destination',
        'Create measurable success bullets',
        'A career plan is like a GPS route',
      ],
      quotes: [
        'Success should be seen as a set of criteria that you define and that represent a career capable of supporting the personal life you want.',
        'Your employer owns your job; you own your career.',
      ],
      actionableTakeaways: [
        'Write your life definition on paper',
        'Create 5-10 measurable success bullets',
        'Identify the single next step in your career plan',
      ],
    },
    {
      number: 2,
      title: 'Build and maintain your brand',
      summary:
        'Your personal brand is the set of expectations you consistently create and meet in others. Manage it deliberately.',
      keyLessons: [
        'You already have a personal brand — manage it deliberately',
        'Separate personal and professional social media',
        'Treat every interaction as a job interview',
      ],
    },
    {
      number: 3,
      title: 'Network',
      summary:
        'Networking is one of the most valuable career investments. Digital communications alone fail for networking.',
      keyLessons: [
        'Most jobs come through network connections',
        'In-person networking is more effective than digital alone',
        'Dig the well before you\'re thirsty',
      ],
    },
    {
      number: 4,
      title: 'Communicate',
      summary:
        'Communication skills are essential for career advancement. Practice structured communication.',
      keyLessons: [
        'Written and verbal communication are both critical',
        'Practice structured communication frameworks',
        'Tailor your message to your audience',
      ],
    },
    {
      number: 5,
      title: 'Lead without authority',
      summary:
        'Lead through influence, not just positional authority. Build trust and credibility.',
      keyLessons: [
        'Lead through influence and trust',
        'Build credibility through competence and character',
        'Use commitment language to drive action',
      ],
    },
    {
      number: 6,
      title: 'Negotiate',
      summary:
        'Negotiation skills are essential for career advancement. Prepare, practice, and execute.',
      keyLessons: [
        'Always negotiate job offers',
        'Prepare thoroughly before negotiating',
        'Know your walk-away point',
      ],
    },
    {
      number: 7,
      title: 'Learn continuously',
      summary:
        'Continuous learning is essential for staying relevant in tech. Create a learning system.',
      keyLessons: [
        'Technology reinvents itself every ~5 years',
        'Create a daily learning routine',
        'Apply learning immediately for retention',
      ],
    },
    {
      number: 8,
      title: 'Deal with change',
      summary:
        'Change is constant in tech. Learn to adapt and thrive in changing environments.',
      keyLessons: [
        'Embrace change as an opportunity',
        'Build transferable skills',
        'Stay flexible and adaptable',
      ],
    },
    {
      number: 9,
      title: 'Handle failure',
      summary:
        'Failure is inevitable. Learn to handle it gracefully and extract lessons from it.',
      keyLessons: [
        'Failure is a learning opportunity',
        'Separate your identity from your failures',
        'Extract lessons and move forward',
      ],
    },
    {
      number: 10,
      title: 'Build resilience',
      summary:
        'Resilience is the ability to bounce back from setbacks. Build it deliberately.',
      keyLessons: [
        'Resilience can be learned and strengthened',
        'Take care of your physical and mental health',
        'Build a support network',
      ],
    },
    {
      number: 11,
      title: 'Create balance',
      summary:
        'Work-life balance is essential for long-term success. Set boundaries and prioritize.',
      keyLessons: [
        'Set clear boundaries between work and life',
        'Prioritize based on your life definition',
        'Say no to things that don\'t align with your goals',
      ],
    },
    {
      number: 12,
      title: 'Mentor others',
      summary:
        'Mentoring others accelerates your own growth and helps build the next generation.',
      keyLessons: [
        'Mentoring accelerates your own growth',
        'Share your knowledge freely',
        'Be the mentor you wish you had',
      ],
    },
    {
      number: 13,
      title: 'Plan for the long term',
      summary:
        'Create a long-term career plan that aligns with your life definition. Review and adjust regularly.',
      keyLessons: [
        'Think in decades, not quarters',
        'Review your career plan annually',
        'Be willing to adjust course',
      ],
    },
    {
      number: 14,
      title: 'Stay relevant',
      summary:
        'Stay relevant by continuously adapting to industry changes and building new skills.',
      keyLessons: [
        'The industry changes constantly — change with it',
        'Build a T-shaped skill set',
        'Stay connected to industry trends',
      ],
    },
    {
      number: 15,
      title: 'Build wealth',
      summary:
        'Manage your finances wisely to build long-term wealth and financial independence.',
      keyLessons: [
        'Save and invest early and consistently',
        'Understand the power of compound interest',
        'Diversify your income streams',
      ],
    },
    {
      number: 16,
      title: 'Give back',
      summary:
        'Contribute to the community and leave the industry better than you found it.',
      keyLessons: [
        'Contribute to open source and community',
        'Share your knowledge through writing and speaking',
        'Be a positive force in the industry',
      ],
    },
  ],
  goldenNuggets: [
    {
      id: 'oytc-n1',
      title: 'You Own Your Career',
      content:
        'Your employer owns your job; you own your career. Invest in your career even when your employer won\'t pay for it. Write a life definition, create measurable success bullets, and treat your career as a GPS route toward your ultimate destination.',
      chapter: 1,
      chapterTitle: 'Own your career',
    },
  ],
  skillTracks: [
    {
      id: 'oytc-s1',
      name: 'Career Strategy',
      description: 'Plan and execute your career path',
      level: 1,
      maxLevel: 5,
      color: '#22D3EE',
    },
    {
      id: 'oytc-s2',
      name: 'Professional Networking',
      description: 'Build and maintain professional relationships',
      level: 1,
      maxLevel: 5,
      color: '#22D3EE',
    },
  ],
  reflectionQuestions: [
    {
      id: 'oytc-r1',
      question: 'What is your life definition? What does success look like for you?',
      context: 'Write it as though looking back from the end of your life',
      difficulty: 'hard',
    },
  ],
  practiceExercises: [
    {
      id: 'oytc-e1',
      title: 'Life Definition Exercise',
      description:
        'Write your life definition as though looking back from the end of your life. Then create 5-10 measurable success bullets that define what your career must deliver.',
      difficulty: 'intermediate',
      estimatedMinutes: 45,
      type: 'reflection',
    },
  ],
};

const thinkLikeCTO: Book = {
  id: 'think-like-cto',
  title: 'Think Like a CTO',
  author: 'Alan Williamson',
  slug: 'think-like-cto',
  pathSlug: 'leadership-career',
  pathName: 'Leadership & Career',
  pathColor: '#22D3EE',
  glowColor: '#67E8F9',
  cardBg: 'rgba(34, 211, 238, 0.15)',
  difficulty: 'Intermediate',
  timeEstimate: '12-16 hours',
  description:
    'Think like a technology executive. From architecture decisions to board presentations, learn the breadth of skills needed at the CTO level.',
  coverImage: '/book-covers/think-like-cto.png',
  chapters: [
    {
      number: 0,
      title: 'Introduction',
      summary:
        'The CTO is the Rook in chess — the next most powerful piece after the King (CEO) and Queen (CFO). The book covers the vast scope of modern CTO responsibilities.',
      keyLessons: [
        'The CTO role is ambiguous and varies dramatically by company',
        'Modern CTOs face challenges far beyond those of the 80s and 90s',
        'Technology reinvents itself approximately every 5 years',
        'Decisions based on data are always defendable',
      ],
      quotes: [
        'I like to think of the CTO as the Rook (the castle), the next most powerful piece, as they provide the support for the rest of the pieces to move around the board.',
        'A decision that is based on data and not gut instinct is always defendable.',
      ],
    },
    {
      number: 1,
      title: 'The Chief Technology Officer (CTO)',
      summary:
        'Defines what makes a CTO, exploring different types of CTO roles across company stages from pre-startup to established companies.',
      keyLessons: [
        'A good CTO provides: stable platform, informed leadership, business exploration, operational confidence, and creative technology leverage',
        'The CTO focuses on front office (product technology), not back-office IT',
        'Decision paralysis is a common trap for new CTOs',
      ],
    },
    {
      number: 2,
      title: 'Managing Up',
      summary:
        'The critical skill of communicating upward to CEOs, CFOs, peers, and boards of directors. Use metaphors and the PIP format.',
      keyLessons: [
        'The secret to working with CEOs is empathy',
        'Use metaphors to explain complex technical issues',
        'Use PIP format for bad news: Problem, Impact, Prevention',
      ],
    },
    {
      number: 3,
      title: 'Architecture Decisions',
      summary:
        'How to make and document architecture decisions that stand the test of time.',
      keyLessons: [
        'Document decisions with context and rationale',
        'No single right technology choice — decisions must be contextual',
        'Use Architecture Decision Records (ADRs)',
      ],
    },
    {
      number: 4,
      title: 'Building and Scaling Teams',
      summary:
        'How to recruit, structure, and scale engineering teams as the company grows.',
      keyLessons: [
        'Hire for attitude and culture fit, not just skills',
        'Structure teams to minimize dependencies',
        'Plan for 2-3x growth in your org design',
      ],
    },
    {
      number: 5,
      title: 'Technology Strategy',
      summary:
        'Creating a technology strategy that aligns with business goals and adapts to change.',
      keyLessons: [
        'Technology strategy must align with business strategy',
        'Plan for 2-3 year horizons, not 5-10',
        'Build flexibility into your technology choices',
      ],
    },
    {
      number: 6,
      title: 'Budgeting and Finance',
      summary:
        'Managing technology budgets, understanding financial statements, and making data-driven investment decisions.',
      keyLessons: [
        'Understand the P&L and how technology impacts it',
        'Budget for innovation, not just maintenance',
        'Make technology investments using ROI analysis',
      ],
    },
    {
      number: 7,
      title: 'Vendor and Partner Management',
      summary:
        'How to select and manage technology vendors and strategic partnerships.',
      keyLessons: [
        'Vendor selection should be data-driven',
        'Always have a backup plan for critical vendors',
        'Negotiate contracts with exit strategies in mind',
      ],
    },
    {
      number: 8,
      title: 'Security and Compliance',
      summary:
        'Building security into the organization from the ground up and maintaining compliance.',
      keyLessons: [
        'Security is everyone\'s responsibility, not just the security team',
        'Compliance is a business enabler, not a burden',
        'Invest in security early, not after a breach',
      ],
    },
    {
      number: 9,
      title: 'Innovation and R&D',
      summary:
        'Fostering innovation within the engineering organization and managing R&D investments.',
      keyLessons: [
        'Innovation needs structure and time allocation',
        'Use hackathons and innovation days to spark creativity',
        'Measure innovation by business impact, not just patents',
      ],
    },
    {
      number: 10,
      title: 'Mergers, Acquisitions, and Integrations',
      summary:
        'How to approach technology due diligence and integration during M&A activity.',
      keyLessons: [
        'Technology due diligence is critical in M&A',
        'Plan for integration before the deal closes',
        'Account for cultural differences in technology integration',
      ],
    },
    {
      number: 11,
      title: 'Managing Technical Debt',
      summary:
        'Strategies for identifying, measuring, and paying down technical debt.',
      keyLessons: [
        'Technical debt is a tool — use it deliberately, not accidentally',
        'Measure technical debt and its business impact',
        'Allocate time for debt reduction in every sprint',
      ],
    },
    {
      number: 12,
      title: 'Preparing for the Board',
      summary:
        'How to prepare for and participate in board meetings as a CTO.',
      keyLessons: [
        'Prepare thoroughly for board meetings',
        'Use data and visuals to tell your story',
        'Anticipate questions and have answers ready',
      ],
    },
    {
      number: 13,
      title: 'Exit Strategy',
      summary:
        'Planning for succession and knowing when it\'s time to move on.',
      keyLessons: [
        'Build a succession plan from day one',
        'Know when you\'ve outgrown the role or the role has outgrown you',
        'Leave the organization in a better state than you found it',
      ],
    },
    {
      number: 14,
      title: 'Continuous Learning',
      summary:
        'Staying current in a rapidly evolving technology landscape.',
      keyLessons: [
        'Commit to continuous learning',
        'Build a personal board of advisors',
        'Stay connected to the broader technology community',
      ],
    },
    {
      number: 15,
      title: 'The First 90 Days',
      summary:
        'How to approach your first 90 days as a CTO in a new organization.',
      keyLessons: [
        'Listen more than you speak in the first 30 days',
        'Build relationships across the organization',
        'Deliver quick wins to build credibility',
      ],
    },
    {
      number: 16,
      title: 'Building Your Executive Presence',
      summary:
        'Developing the gravitas and communication skills needed at the executive level.',
      keyLessons: [
        'Executive presence is built through competence and confidence',
        'Communication is your most important tool',
        'Seek feedback and work on your gaps',
      ],
    },
  ],
  goldenNuggets: [
    {
      id: 'tlc-n1',
      title: 'The CTO as Rook',
      content:
        'Think of the CTO as the Rook in chess — the next most powerful piece after the King (CEO) and Queen (CFO). The CTO provides support for the rest of the organization, clearing paths so others can move freely. Every decision is contextual: there is no single right technology choice.',
      chapter: 0,
      chapterTitle: 'Introduction',
    },
  ],
  skillTracks: [
    {
      id: 'tlc-s1',
      name: 'Technology Strategy',
      description: 'Create and execute technology strategy',
      level: 1,
      maxLevel: 5,
      color: '#22D3EE',
    },
    {
      id: 'tlc-s2',
      name: 'Executive Communication',
      description: 'Communicate effectively with boards and executives',
      level: 1,
      maxLevel: 5,
      color: '#22D3EE',
    },
  ],
  reflectionQuestions: [
    {
      id: 'tlc-r1',
      question: 'What type of CTO environment are you in? What are your specific challenges?',
      context: 'Pre-startup, funded startup, first CTO, successor, or established company?',
      difficulty: 'medium',
    },
  ],
  practiceExercises: [
    {
      id: 'tlc-e1',
      title: 'ADR Practice',
      description:
        'Write an Architecture Decision Record (ADR) for a technology choice you recently made or are considering. Document the context, options considered, decision, and consequences.',
      difficulty: 'intermediate',
      estimatedMinutes: 30,
      type: 'analysis',
    },
  ],
};

// ─── Code Craft ───
const skillsSuccessfulEngineer: Book = {
  id: 'skills-successful-engineer',
  title: 'Skills of a Successful Software Engineer',
  author: 'Fernando Doglio',
  slug: 'skills-successful-engineer',
  pathSlug: 'code-craft',
  pathName: 'Code Craft',
  pathColor: '#E8A838',
  glowColor: '#F5D08A',
  cardBg: 'rgba(232, 168, 56, 0.15)',
  difficulty: 'Beginner',
  timeEstimate: '12-16 hours',
  description:
    'Strategies, tools, and practices for building great software. Learn the habits and skills that separate good engineers from great ones.',
  coverImage: '/book-covers/skills-successful-engineer.png',
  chapters: [
    {
      number: 1,
      title: 'Becoming a Successful Software Engineer',
      summary:
        'Defines what makes a successful software engineer and introduces the key skills covered in the book.',
      keyLessons: [
        'Success is about skills, not just knowledge',
        'Develop a growth mindset',
        'Focus on fundamentals that transfer across technologies',
      ],
    },
    {
      number: 2,
      title: 'Code Quality',
      summary:
        'How to write clean, maintainable code that stands the test of time.',
      keyLessons: [
        'Apply SOLID, DRY, KISS, and YAGNI principles',
        'Write code that is easy to read and understand',
        'Refactor continuously to maintain quality',
      ],
    },
    {
      number: 3,
      title: 'Debugging',
      summary:
        'Systematic approaches to debugging and problem-solving in software engineering.',
      keyLessons: [
        'Debugging is a systematic process, not guesswork',
        'Use debugging tools effectively',
        'Write tests to prevent regressions',
      ],
    },
    {
      number: 4,
      title: 'Testing',
      summary:
        'Testing strategies and practices for building reliable software.',
      keyLessons: [
        'Test at multiple levels: unit, integration, and end-to-end',
        'Use dependency injection, mocks, stubs, and spies',
        'Automate testing as part of your workflow',
      ],
    },
    {
      number: 5,
      title: 'Design Patterns',
      summary:
        'Common design patterns and when to apply them for better software architecture.',
      keyLessons: [
        'Design patterns solve common problems',
        'Don\'t force patterns — use them when appropriate',
        'Understand the tradeoffs of each pattern',
      ],
    },
    {
      number: 6,
      title: 'Communication',
      summary:
        'Effective communication skills for software engineers, including documentation and code reviews.',
      keyLessons: [
        'Communication is as important as technical skills',
        'Write clear documentation',
        'Give and receive feedback effectively',
      ],
    },
    {
      number: 7,
      title: 'Collaboration',
      summary:
        'Working effectively with others in a software engineering context.',
      keyLessons: [
        'Software engineering is a team sport',
        'Use version control and collaboration tools effectively',
        'Resolve conflicts constructively',
      ],
    },
    {
      number: 8,
      title: 'Continuous Improvement',
      summary:
        'Building habits for continuous learning and improvement as a software engineer.',
      keyLessons: [
        'Reflect on your work regularly',
        'Seek feedback and act on it',
        'Stay current with industry trends',
      ],
    },
  ],
  goldenNuggets: [
    {
      id: 'sse-n1',
      title: 'Code Quality Principles',
      content:
        'Apply SOLID, DRY, KISS, and YAGNI principles consistently. Code quality is not about perfection — it is about writing code that is easy to understand, modify, and maintain over time.',
      chapter: 2,
      chapterTitle: 'Code Quality',
    },
  ],
  skillTracks: [
    {
      id: 'sse-s1',
      name: 'Code Quality',
      description: 'Write clean, maintainable code',
      level: 1,
      maxLevel: 5,
      color: '#E8A838',
    },
    {
      id: 'sse-s2',
      name: 'Testing Mastery',
      description: 'Build reliable software through testing',
      level: 1,
      maxLevel: 5,
      color: '#E8A838',
    },
  ],
  reflectionQuestions: [
    {
      id: 'sse-r1',
      question: 'Which code quality principle would most improve your codebase?',
      context: 'SOLID, DRY, KISS, or YAGNI?',
      difficulty: 'easy',
    },
  ],
  practiceExercises: [
    {
      id: 'sse-e1',
      title: 'Refactor Challenge',
      description:
        'Pick a piece of code you wrote recently. Apply SOLID, DRY, KISS, and YAGNI principles to refactor it. Write tests before refactoring.',
      difficulty: 'intermediate',
      estimatedMinutes: 45,
      type: 'coding',
    },
  ],
};

const softwareTradeoffs: Book = {
  id: 'software-tradeoffs',
  title: 'Software Mistakes and Tradeoffs',
  author: 'Tomasz Lelek & Jon Skeet',
  slug: 'software-tradeoffs',
  pathSlug: 'code-craft',
  pathName: 'Code Craft',
  pathColor: '#E8A838',
  glowColor: '#F5D08A',
  cardBg: 'rgba(232, 168, 56, 0.15)',
  difficulty: 'Intermediate',
  timeEstimate: '15-20 hours',
  description:
        'How to make good programming decisions. Learn to analyze tradeoffs in software architecture, testing strategies, and design patterns.',
  coverImage: '/book-covers/software-tradeoffs.png',
  chapters: [
    {
      number: 1,
      title: 'Introduction',
      summary:
        'Establishes the analytical framework for evaluating software tradeoffs. Every design decision limits future possibilities and must be evaluated in context.',
      keyLessons: [
        'Every design decision impacts maintenance, performance, extensibility',
        'Choosing one direction limits evolution in another',
        'Context matters — there are no universal best practices',
      ],
    },
    {
      number: 2,
      title: 'Code Reusability',
      summary:
        'Tradeoffs between code reuse and duplication. When to abstract and when to duplicate.',
      keyLessons: [
        'Premature abstraction can be worse than duplication',
        'Reuse code when the abstraction is clear and stable',
        'Duplication is acceptable when use cases diverge',
      ],
    },
    {
      number: 3,
      title: 'Design Patterns',
      summary:
        'Analyzing when design patterns help and when they add unnecessary complexity.',
      keyLessons: [
        'Design patterns solve specific problems in specific contexts',
        'Forcing a pattern creates unnecessary complexity',
        'Understand the problem before applying a solution',
      ],
    },
    {
      number: 4,
      title: 'Error Handling',
      summary:
        'Tradeoffs in error handling strategies: exceptions, return codes, and functional approaches.',
      keyLessons: [
        'Different error handling strategies suit different contexts',
        'Consider readability, performance, and maintainability',
        'Be consistent within a codebase',
      ],
    },
    {
      number: 5,
      title: 'Data Consistency',
      summary:
        'Tradeoffs between strong consistency, eventual consistency, and availability in distributed systems.',
      keyLessons: [
        'Strong consistency comes at the cost of availability',
        'Eventual consistency improves availability but complicates reasoning',
        'Choose the right consistency model for your use case',
      ],
    },
    {
      number: 6,
      title: 'Microservices vs Monoliths',
      summary:
        'Analyzing the tradeoffs between microservices and monolithic architectures.',
      keyLessons: [
        'Microservices add operational complexity',
        'Monoliths are simpler but harder to scale teams',
        'Start with a monolith and extract services when needed',
      ],
    },
    {
      number: 7,
      title: 'Testing Strategies',
      summary:
        'Tradeoffs between unit, integration, and end-to-end testing.',
      keyLessons: [
        'Unit tests are fast but don\'t catch integration issues',
        'End-to-end tests are comprehensive but slow and flaky',
        'Balance the test pyramid for your context',
      ],
    },
    {
      number: 8,
      title: 'Performance Optimization',
      summary:
        'When and how to optimize for performance without premature optimization.',
      keyLessons: [
        'Don\'t optimize prematurely — measure first',
        'Profile before optimizing',
        'Consider readability vs performance tradeoffs',
      ],
    },
    {
      number: 9,
      title: 'Concurrency and Parallelism',
      summary:
        'Tradeoffs in concurrent and parallel programming approaches.',
      keyLessons: [
        'Concurrency adds complexity',
        'Choose the right concurrency model for your problem',
        'Be aware of deadlock, race conditions, and starvation',
      ],
    },
    {
      number: 10,
      title: 'API Design',
      summary:
        'Tradeoffs in API design: REST vs GraphQL vs gRPC, versioning strategies, and more.',
      keyLessons: [
        'Different API styles suit different use cases',
        'Versioning is a necessary evil — plan for it',
        'Design APIs for the consumer, not the implementer',
      ],
    },
    {
      number: 11,
      title: 'Database Choices',
      summary:
        'Tradeoffs between SQL, NoSQL, and NewSQL databases.',
      keyLessons: [
        'Choose the database that fits your data model and access patterns',
        'Polyglot persistence is often the right answer',
        'Consider operational complexity in your choice',
      ],
    },
    {
      number: 12,
      title: 'Caching Strategies',
      summary:
        'Tradeoffs in caching: where to cache, cache invalidation strategies, and consistency.',
      keyLessons: [
        'Caching improves performance but adds complexity',
        'Cache invalidation is one of the hardest problems in computer science',
        'Choose a cache strategy that fits your consistency requirements',
      ],
    },
    {
      number: 13,
      title: 'Putting it all together',
      summary:
        'Synthesizes the tradeoff analysis framework and applies it to real-world scenarios.',
      keyLessons: [
        'Always analyze tradeoffs in context',
        'Document your decisions and their rationale',
        'Revisit decisions as context changes',
      ],
    },
  ],
  goldenNuggets: [
    {
      id: 'st-n1',
      title: 'Context is Everything',
      content:
        'Almost every design decision limits evolution in some direction. There are no universal best practices — only practices that are better or worse in a specific context. Always analyze: what am I gaining, what am I giving up, and is this tradeoff right for my current situation?',
      chapter: 1,
      chapterTitle: 'Introduction',
    },
  ],
  skillTracks: [
    {
      id: 'st-s1',
      name: 'Tradeoff Analysis',
      description: 'Analyze and document architectural tradeoffs',
      level: 1,
      maxLevel: 5,
      color: '#E8A838',
    },
    {
      id: 'st-s2',
      name: 'Architectural Decision Making',
      description: 'Make context-appropriate architectural decisions',
      level: 1,
      maxLevel: 5,
      color: '#E8A838',
    },
  ],
  reflectionQuestions: [
    {
      id: 'st-r1',
      question: 'What tradeoff did you make recently without fully considering the context?',
      context: 'Think about a technology or design choice',
      difficulty: 'medium',
    },
  ],
  practiceExercises: [
    {
      id: 'st-e1',
      title: 'Tradeoff Analysis Practice',
      description:
        'Pick a recent architectural decision. Write down: (1) the options considered, (2) what you gained with your choice, (3) what you gave up, and (4) under what conditions you would revisit the decision.',
      difficulty: 'intermediate',
      estimatedMinutes: 30,
      type: 'analysis',
    },
  ],
};

// ─── Rust Mastery ───
const rustInAction: Book = {
  id: 'rust-in-action',
  title: 'Rust in Action',
  author: 'Tim McNamara',
  slug: 'rust-in-action',
  pathSlug: 'rust-mastery',
  pathName: 'Rust Mastery',
  pathColor: '#F43F5E',
  glowColor: '#FB7185',
  cardBg: 'rgba(244, 63, 94, 0.15)',
  difficulty: 'Intermediate',
  timeEstimate: '40-60 hours',
  description:
    'Systems programming concepts and techniques. Go deep on Rust fundamentals, memory safety, concurrency, and building real systems.',
  coverImage: '/book-covers/rust-in-action.png',
  chapters: [
    {
      number: 1,
      title: 'Introducing Rust',
      summary:
        'Introduction to Rust, its philosophy, and what makes it unique among programming languages.',
      keyLessons: [
        'Rust combines low-level control with high-level safety',
        'Ownership is the core concept that enables memory safety',
        'Rust is designed for systems programming',
      ],
    },
    {
      number: 2,
      title: 'Language foundations',
      summary:
        'Core Rust syntax, types, control flow, and basic language features.',
      keyLessons: [
        'Rust\'s type system prevents common bugs at compile time',
        'Pattern matching is a powerful tool for control flow',
        'Understanding ownership, borrowing, and lifetimes',
      ],
    },
    {
      number: 3,
      title: 'Compound data types',
      summary:
        'Structs, enums, and collections in Rust.',
      keyLessons: [
        'Structs and enums are the building blocks of Rust data modeling',
        'Collections like Vec and HashMap are essential tools',
        'Use enums with data to model state machines',
      ],
    },
    {
      number: 4,
      title: 'Lifetimes',
      summary:
        'Understanding lifetimes and how they enable memory safety without garbage collection.',
      keyLessons: [
        'Lifetimes ensure references are always valid',
        'The borrow checker enforces lifetime rules at compile time',
        'Lifetime elision reduces annotation burden',
      ],
    },
    {
      number: 5,
      title: 'References',
      summary:
        'Deep dive into references, borrowing, and the borrow checker.',
      keyLessons: [
        'References allow borrowing without taking ownership',
        'Mutable references enforce exclusive access',
        'The borrow checker prevents data races at compile time',
      ],
    },
    {
      number: 6,
      title: 'Heap memory',
      summary:
        'How Rust manages heap memory through Box, Rc, and Arc.',
      keyLessons: [
        'Box allocates on the heap',
        'Rc enables shared ownership within a thread',
        'Arc enables shared ownership across threads',
      ],
    },
    {
      number: 7,
      title: 'Files and storage',
      summary:
        'Working with files, serialization, and data storage in Rust.',
      keyLessons: [
        'Rust provides safe abstractions for file I/O',
        'Serialization with serde is idiomatic Rust',
        'Error handling with Result makes I/O safe',
      ],
    },
    {
      number: 8,
      title: 'Networking',
      summary:
        'Building networked applications with Rust.',
      keyLessons: [
        'Rust\'s type system makes network programming safer',
        'Async/await enables efficient I/O',
        'Use tokio for production async networking',
      ],
    },
    {
      number: 9,
      title: 'Time and timekeeping',
      summary:
        'Working with time, durations, and timers in Rust.',
      keyLessons: [
        'Time handling is tricky — use established libraries',
        'Timers and timeouts are essential for robust applications',
        'Test time-dependent code with mock clocks',
      ],
    },
    {
      number: 10,
      title: 'Concurrent programming',
      summary:
        'Building concurrent applications with threads, channels, and shared state.',
      keyLessons: [
        'Rust prevents data races at compile time',
        'Use channels for message passing between threads',
        'Mutex and RwLock provide safe shared mutable state',
      ],
    },
    {
      number: 11,
      title: 'Macros',
      summary:
        'Using declarative and procedural macros for metaprogramming in Rust.',
      keyLessons: [
        'Macros enable code generation and DSLs',
        'Declarative macros are simpler and preferred when possible',
        'Procedural macros are powerful but complex',
      ],
    },
    {
      number: 12,
      title: 'Unsafe Rust',
      summary:
        'When and how to use unsafe Rust for low-level operations.',
      keyLessons: [
        'Unsafe Rust is needed for some low-level operations',
        'Unsafe code must be wrapped in safe abstractions',
        'Minimize the scope of unsafe code',
      ],
    },
  ],
  goldenNuggets: [
    {
      id: 'ria-n1',
      title: 'Ownership is Rust\'s Superpower',
      content:
        'Rust\'s ownership system enables memory safety without garbage collection. By enforcing strict rules about who can access data and when, Rust eliminates entire classes of bugs at compile time — data races, use-after-free, and double-free errors are impossible in safe Rust.',
      chapter: 2,
      chapterTitle: 'Language foundations',
    },
  ],
  skillTracks: [
    {
      id: 'ria-s1',
      name: 'Rust Ownership',
      description: 'Master ownership, borrowing, and lifetimes',
      level: 1,
      maxLevel: 5,
      color: '#F43F5E',
    },
    {
      id: 'ria-s2',
      name: 'Concurrent Rust',
      description: 'Build safe concurrent applications',
      level: 1,
      maxLevel: 5,
      color: '#F43F5E',
    },
  ],
  reflectionQuestions: [
    {
      id: 'ria-r1',
      question: 'How does ownership change how you think about memory management?',
      context: 'Compare to garbage collection or manual memory management',
      difficulty: 'medium',
    },
  ],
  practiceExercises: [
    {
      id: 'ria-e1',
      title: 'Ownership Challenge',
      description:
        'Implement a data structure that demonstrates ownership transfer, borrowing, and lifetimes. Write a program that would fail the borrow checker, then fix it.',
      difficulty: 'intermediate',
      estimatedMinutes: 45,
      type: 'coding',
    },
  ],
};

const rustWebDev: Book = {
  id: 'rust-web-dev',
  title: 'Rust Web Development',
  author: 'Bastian Gruber',
  slug: 'rust-web-dev',
  pathSlug: 'rust-mastery',
  pathName: 'Rust Mastery',
  pathColor: '#F43F5E',
  glowColor: '#FB7185',
  cardBg: 'rgba(244, 63, 94, 0.15)',
  difficulty: 'Intermediate',
  timeEstimate: '25-35 hours',
  description:
    'A hands-on guide to building server-side web applications with Rust. Build production-ready REST APIs with Warp, Tokio, and async Rust.',
  coverImage: '/book-covers/rust-web-dev.png',
  chapters: [
    {
      number: 1,
      title: 'Introduction to Rust web development',
      summary:
        'Overview of Rust web development ecosystem and what you will build.',
      keyLessons: [
        'Rust is excellent for high-performance web services',
        'The async ecosystem with Tokio is production-ready',
        'Warp is a powerful, composable web framework',
      ],
    },
    {
      number: 2,
      title: 'Rust fundamentals for web dev',
      summary:
        'Rust concepts most relevant to web development: ownership, error handling, and async basics.',
      keyLessons: [
        'Ownership and borrowing are essential for web dev',
        'Error handling with Result and ? operator',
        'Async/await fundamentals with Tokio',
      ],
    },
    {
      number: 3,
      title: 'Building your first web server',
      summary:
        'Setting up a Warp server and handling basic routes.',
      keyLessons: [
        'Warp uses a filter-based routing system',
        'Handlers are composable and type-safe',
        'Error handling in Warp routes',
      ],
    },
    {
      number: 4,
      title: 'Handling HTTP requests',
      summary:
        'Parsing query parameters, path parameters, and request bodies.',
      keyLessons: [
        'Warp filters extract and validate request data',
        'JSON handling with serde',
        'Content negotiation and response types',
      ],
    },
    {
      number: 5,
      title: 'Database access with SQLx',
      summary:
        'Connecting to PostgreSQL with SQLx for type-safe database queries.',
      keyLessons: [
        'SQLx provides compile-time checked SQL queries',
        'Migrations keep your database schema in sync',
        'Connection pooling for production performance',
      ],
    },
    {
      number: 6,
      title: 'Authentication and authorization',
      summary:
        'Implementing JWT authentication and role-based access control.',
      keyLessons: [
        'JWT tokens enable stateless authentication',
        'Middleware filters enforce authorization',
        'Store passwords with bcrypt, never plaintext',
      ],
    },
    {
      number: 7,
      title: 'Error handling and logging',
      summary:
        'Robust error handling and structured logging for production services.',
      keyLessons: [
        'Use structured logging for observability',
        'Centralize error handling with custom error types',
        'Return appropriate HTTP status codes',
      ],
    },
    {
      number: 8,
      title: 'Testing your web service',
      summary:
        'Unit tests, integration tests, and test doubles for web services.',
      keyLessons: [
        'Test handlers independently from the server',
        'Use integration tests for route testing',
        'Mock external dependencies in unit tests',
      ],
    },
    {
      number: 9,
      title: 'Deployment and operations',
      summary:
        'Building, containerizing, and deploying Rust web services.',
      keyLessons: [
        'Docker multi-stage builds for small images',
        'Health checks and graceful shutdown',
        'Environment-based configuration',
      ],
    },
    {
      number: 10,
      title: 'Building a complete API',
      summary:
        'Putting it all together to build a production-ready REST API.',
      keyLessons: [
        'Combine all concepts into a cohesive application',
        'Use middleware for cross-cutting concerns',
        'Document your API with OpenAPI',
      ],
    },
    {
      number: 11,
      title: 'Advanced topics',
      summary:
        'Async patterns, WebSockets, and advanced deployment strategies.',
      keyLessons: [
        'WebSockets enable real-time communication',
        'Advanced async patterns with Tokio',
        'Horizontal scaling strategies',
      ],
    },
  ],
  goldenNuggets: [
    {
      id: 'rwd-n1',
      title: 'Type-Safe SQL with SQLx',
      content:
        'SQLx provides compile-time checked SQL queries against your live database. This gives you the flexibility of raw SQL with the safety of an ORM — catch query errors at compile time, not runtime.',
      chapter: 5,
      chapterTitle: 'Database access with SQLx',
    },
  ],
  skillTracks: [
    {
      id: 'rwd-s1',
      name: 'Async Rust',
      description: 'Build async web services with Tokio',
      level: 1,
      maxLevel: 5,
      color: '#F43F5E',
    },
    {
      id: 'rwd-s2',
      name: 'Web API Design',
      description: 'Design and build REST APIs in Rust',
      level: 1,
      maxLevel: 5,
      color: '#F43F5E',
    },
  ],
  reflectionQuestions: [
    {
      id: 'rwd-r1',
      question: 'When would you choose Rust over a framework like Express or Django for a web API?',
      context: 'Consider performance, safety, and ecosystem maturity',
      difficulty: 'medium',
    },
  ],
  practiceExercises: [
    {
      id: 'rwd-e1',
      title: 'REST API Implementation',
      description:
        'Build a REST API for a simple task management system with CRUD operations, JWT authentication, and PostgreSQL persistence using Warp and SQLx.',
      difficulty: 'advanced',
      estimatedMinutes: 120,
      type: 'coding',
    },
  ],
};

const multiplayerGameRust: Book = {
  id: 'multiplayer-game-rust',
  title: 'Multiplayer Game Development in Rust',
  author: 'Stephan Dilly & Lyon Becker',
  slug: 'multiplayer-game-rust',
  pathSlug: 'rust-mastery',
  pathName: 'Rust Mastery',
  pathColor: '#F43F5E',
  glowColor: '#FB7185',
  cardBg: 'rgba(244, 63, 94, 0.15)',
  difficulty: 'Intermediate',
  timeEstimate: '25-35 hours',
  description:
    'Build multiplayer games with Rust. From game loops and rendering to networking and entity management, learn game development with Rust.',
  coverImage: '/book-covers/multiplayer-game-rust.png',
  chapters: [
    {
      number: 1,
      title: 'Introduction to game development in Rust',
      summary:
        'Overview of game development concepts and the Rust game dev ecosystem.',
      keyLessons: [
        'Rust\'s performance makes it ideal for game development',
        'The game loop is the heart of every game',
        'Entity-Component-System (ECS) is a popular architecture',
      ],
    },
    {
      number: 2,
      title: 'Setting up your game project',
      summary:
        'Project structure, tooling, and getting started with a Rust game project.',
      keyLessons: [
        'Organize your project for maintainability',
        'Use the right tools for asset management',
        'Set up a productive development workflow',
      ],
    },
    {
      number: 3,
      title: 'The game loop and timing',
      summary:
        'Implementing a robust game loop with fixed timestep and variable rendering.',
      keyLessons: [
        'Fixed timestep for consistent game logic',
        'Variable rendering for smooth visuals',
        'Handle lag spikes gracefully',
      ],
    },
    {
      number: 4,
      title: 'Rendering basics',
      summary:
        'Drawing sprites, handling animations, and basic 2D rendering.',
      keyLessons: [
        'Sprite rendering is the foundation of 2D games',
        'Handle animations with state machines',
        'Optimize rendering with batching',
      ],
    },
    {
      number: 5,
      title: 'Input handling',
      summary:
        'Processing keyboard, mouse, and gamepad input.',
      keyLessons: [
        'Abstract input handling for flexibility',
        'Support multiple input devices',
        'Use action mappings instead of raw keys',
      ],
    },
    {
      number: 6,
      title: 'Game state management',
      summary:
        'Managing game states: menus, gameplay, pause, and game over.',
      keyLessons: [
        'Use a state machine for game flow',
        'States should be self-contained',
        'Transition between states cleanly',
      ],
    },
    {
      number: 7,
      title: 'Entity management',
      summary:
        'Building an entity system for managing game objects.',
      keyLessons: [
        'Entity-Component-System (ECS) scales well',
        'Entities are IDs, components are data, systems are logic',
        'Use an existing ECS library like hecs or bevy_ecs',
      ],
    },
    {
      number: 8,
      title: 'Networking fundamentals',
      summary:
        'Networking basics for multiplayer games: TCP, UDP, and protocols.',
      keyLessons: [
        'UDP is preferred for real-time game data',
        'TCP is suitable for reliable metadata',
        'Design your protocol for minimal latency',
      ],
    },
    {
      number: 9,
      title: 'Building a game server',
      summary:
        'Creating an authoritative game server with Rust.',
      keyLessons: [
        'Server authority prevents cheating',
        'Use client-side prediction for responsiveness',
        'Reconcile server and client state',
      ],
    },
    {
      number: 10,
      title: 'Client-server communication',
      summary:
        'Implementing client-server protocols and state synchronization.',
      keyLessons: [
        'Send only what changed to minimize bandwidth',
        'Use delta compression for state updates',
        'Handle packet loss and out-of-order delivery',
      ],
    },
    {
      number: 11,
      title: 'Advanced networking',
      summary:
        'Lag compensation, interpolation, and advanced multiplayer techniques.',
      keyLessons: [
        'Interpolation smooths remote player movement',
        'Extrapolation handles temporary packet loss',
        'Lag compensation makes hit detection fair',
      ],
    },
    {
      number: 12,
      title: 'Putting it all together',
      summary:
        'Integrating all systems into a complete multiplayer game.',
      keyLessons: [
        'Integration is where the real challenges emerge',
        'Test with real network conditions',
        'Profile and optimize for performance',
      ],
    },
  ],
  goldenNuggets: [
    {
      id: 'mgr-n1',
      title: 'Entity-Component-System Architecture',
      content:
        'ECS separates entities (IDs), components (data), and systems (logic). This enables efficient cache-friendly processing, flexible composition over inheritance, and makes multiplayer state synchronization much simpler — you only need to sync component state.',
      chapter: 7,
      chapterTitle: 'Entity management',
    },
  ],
  skillTracks: [
    {
      id: 'mgr-s1',
      name: 'Game Architecture',
      description: 'Design game systems and architecture',
      level: 1,
      maxLevel: 5,
      color: '#F43F5E',
    },
    {
      id: 'mgr-s2',
      name: 'Network Programming',
      description: 'Build real-time multiplayer networking',
      level: 1,
      maxLevel: 5,
      color: '#F43F5E',
    },
  ],
  reflectionQuestions: [
    {
      id: 'mgr-r1',
      question: 'Why is ECS particularly well-suited for multiplayer games?',
      context: 'Think about state synchronization and cache efficiency',
      difficulty: 'medium',
    },
  ],
  practiceExercises: [
    {
      id: 'mgr-e1',
      title: 'Game Loop Implementation',
      description:
        'Implement a fixed-timestep game loop with variable rendering. Add frame rate display and handle lag spikes gracefully.',
      difficulty: 'intermediate',
      estimatedMinutes: 60,
      type: 'coding',
    },
  ],
};

// ─── Book and Path Arrays ───

export const books: Book[] = [
  programmersBrain,
  designForMind,
  elasticLeadership,
  ownYourTechCareer,
  thinkLikeCTO,
  skillsSuccessfulEngineer,
  softwareTradeoffs,
  rustInAction,
  rustWebDev,
  multiplayerGameRust,
];

export const paths: LearningPath[] = [
  {
    slug: 'mindset-mastery',
    name: 'Mindset & Mastery',
    color: '#8B5CF6',
    glowColor: '#A78BFA',
    cardBg: 'rgba(139, 92, 246, 0.15)',
    description:
      'Understand how your brain learns. Master cognitive load, deliberate practice, and the psychology of expertise.',
    icon: 'Brain',
    books: [programmersBrain, designForMind],
  },
  {
    slug: 'leadership-career',
    name: 'Leadership & Career',
    color: '#22D3EE',
    glowColor: '#67E8F9',
    cardBg: 'rgba(34, 211, 238, 0.15)',
    description:
      'Lead teams with empathy, navigate your career strategically, and think like a technology executive.',
    icon: 'Crown',
    books: [elasticLeadership, ownYourTechCareer, thinkLikeCTO],
  },
  {
    slug: 'code-craft',
    name: 'Code Craft',
    color: '#E8A838',
    glowColor: '#F5D08A',
    cardBg: 'rgba(232, 168, 56, 0.15)',
    description:
      'Write code that lasts. Learn tradeoff analysis, testing strategies, and the habits of great engineers.',
    icon: 'Code2',
    books: [skillsSuccessfulEngineer, softwareTradeoffs],
  },
  {
    slug: 'rust-mastery',
    name: 'Rust Mastery',
    color: '#F43F5E',
    glowColor: '#FB7185',
    cardBg: 'rgba(244, 63, 94, 0.15)',
    description:
      'Go deep on Rust. From systems programming and memory safety to async web apps and multiplayer games.',
    icon: 'Box',
    books: [rustInAction, rustWebDev, multiplayerGameRust],
  },
];

// ─── Helper Functions ───

export function getBookBySlug(slug: string): Book | undefined {
  return books.find((b) => b.slug === slug);
}

export function getPathBySlug(slug: string): LearningPath | undefined {
  return paths.find((p) => p.slug === slug);
}

export function getBooksByPath(pathSlug: string): Book[] {
  return books.filter((b) => b.pathSlug === pathSlug);
}
