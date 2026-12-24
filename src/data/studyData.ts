export interface StudentProfile {
  name: string;
  email: string;
  studentId: string;
  program: string;
  semester: string;
  university: string;
  targetGpa: string;
  weeklyGoalHours: number;
  avatarUrl: string;
  bio: string;
}

export interface StudyMaterial {
  id: string;
  title: string;
  subject: string;
  fileType: 'PDF' | 'DOCX' | 'PPTX' | 'Notes';
  sizeLabel: string;
  uploadedAt: string;
  pages: number;
  status: 'Ready for preview' | 'Queued for later phase';
}

export interface SummaryItem {
  id: string;
  title: string;
  subject: string;
  sourceDoc: string;
  readTime: string;
  updatedAt: string;
  keyPoints: string[];
  excerpt: string;
  concepts: string[];
}

export interface FlashcardItem {
  id: string;
  deck: string;
  subject: string;
  front: string;
  back: string;
  difficulty: 'Core' | 'Intermediate' | 'Review';
  mastered: boolean;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizSet {
  id: string;
  title: string;
  subject: string;
  durationMinutes: number;
  difficulty: 'Foundational' | 'Intermediate' | 'Exam Prep';
  lastScore?: number;
  questions: QuizQuestion[];
}

export interface ScheduleSession {
  id: string;
  day: 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';
  timeRange: string;
  subject: string;
  topic: string;
  sessionType: 'Deep Study' | 'Quiz Review' | 'Flashcards' | 'Lecture Notes';
  durationHours: number;
  completed: boolean;
  priority: 'High' | 'Medium' | 'Low';
}

export interface ActivityItem {
  id: string;
  action: string;
  subject: string;
  detail: string;
  timestamp: string;
  route: string;
}

export interface SubjectPerformance {
  subject: string;
  code: string;
  mastery: number;
  quizzesCompleted: number;
  hoursLogged: number;
  trend: number;
  weakTopic: string;
}

export interface WeeklyStudyPoint {
  day: string;
  hours: number;
  target: number;
  quizScore: number;
}

export interface AppSettings {
  emailReminders: boolean;
  dailyDigest: boolean;
  spacedRepetitionAlerts: boolean;
  studySessionLength: '25' | '45' | '60';
  reminderTime: string;
  compactTables: boolean;
  accentTheme: 'cyan' | 'blue';
}

export const STUDENT_AVATAR_URL = '/src/assets/images/student_avatar_1798095977784.jpg';
export const AUTH_HERO_IMAGE_URL = '/src/assets/images/auth_hero_study_1798095977363.jpg';

export const initialStudentProfile: StudentProfile = {
  name: 'Ananya Rao',
  email: 'ananya.rao@campus.edu',
  studentId: 'CS-2026-0418',
  program: 'B.Tech Computer Science & Engineering',
  semester: 'Semester 6',
  university: 'National Institute of Engineering',
  targetGpa: '9.2 / 10',
  weeklyGoalHours: 24,
  avatarUrl: STUDENT_AVATAR_URL,
  bio: 'Final-year honors candidate focusing on machine learning systems, distributed databases, and computer networks.',
};

export const initialMaterials: StudyMaterial[] = [
  {
    id: 'mat-1',
    title: 'Operating Systems — Deadlocks & CPU Scheduling',
    subject: 'Operating Systems',
    fileType: 'PDF',
    sizeLabel: '4.2 MB',
    uploadedAt: 'Today, 09:40 AM',
    pages: 38,
    status: 'Ready for preview',
  },
  {
    id: 'mat-2',
    title: 'DBMS Lecture 11 — Normalization & B+ Trees',
    subject: 'Database Systems',
    fileType: 'PPTX',
    sizeLabel: '6.8 MB',
    uploadedAt: 'Yesterday, 06:15 PM',
    pages: 52,
    status: 'Ready for preview',
  },
  {
    id: 'mat-3',
    title: 'Computer Networks — TCP Congestion Control Notes',
    subject: 'Computer Networks',
    fileType: 'Notes',
    sizeLabel: '1.1 MB',
    uploadedAt: 'Dec 21, 2026',
    pages: 14,
    status: 'Ready for preview',
  },
  {
    id: 'mat-4',
    title: 'Machine Learning — Regularization & Bias-Variance',
    subject: 'Machine Learning',
    fileType: 'PDF',
    sizeLabel: '3.5 MB',
    uploadedAt: 'Dec 19, 2026',
    pages: 29,
    status: 'Queued for later phase',
  },
  {
    id: 'mat-5',
    title: 'Algorithms — Dynamic Programming Problem Set',
    subject: 'Algorithms',
    fileType: 'DOCX',
    sizeLabel: '890 KB',
    uploadedAt: 'Dec 17, 2026',
    pages: 19,
    status: 'Ready for preview',
  },
];

export const initialSummaries: SummaryItem[] = [
  {
    id: 'sum-1',
    title: 'Deadlock Conditions & Avoidance Strategies',
    subject: 'Operating Systems',
    sourceDoc: 'Operating Systems — Deadlocks & CPU Scheduling.pdf',
    readTime: '5 min read',
    updatedAt: 'Dec 23, 2026',
    excerpt:
      'Sample study outline covering the four Coffman conditions required for deadlock, how resource-allocation graphs reveal cycles, and how Banker’s algorithm evaluates safe states before granting resource requests.',
    keyPoints: [
      'Four necessary conditions: mutual exclusion, hold and wait, no preemption, and circular wait.',
      'Prevention removes at least one condition structurally, such as imposing strict resource ordering.',
      'Banker’s algorithm checks whether granting a request preserves a valid safe execution sequence.',
      'Recovery options balance process termination cost against resource preemption rollback overhead.',
    ],
    concepts: ['Coffman Conditions', 'Resource Graphs', 'Banker’s Algorithm', 'Safe State'],
  },
  {
    id: 'sum-2',
    title: 'Normalization Through BCNF & Indexing Trade-offs',
    subject: 'Database Systems',
    sourceDoc: 'DBMS Lecture 11 — Normalization & B+ Trees.pptx',
    readTime: '4 min read',
    updatedAt: 'Dec 22, 2026',
    excerpt:
      'Structured lecture digest summarizing functional dependency elimination from 1NF to BCNF alongside B+ tree fan-out properties for disk-resident range scans.',
    keyPoints: [
      '2NF removes partial dependencies on composite candidate keys; 3NF removes transitive dependencies.',
      'BCNF requires every non-trivial functional dependency determinant to be a superkey.',
      'B+ trees keep all data pointers in linked leaf nodes, accelerating sequential range queries.',
      'Higher node fan-out minimizes tree height and reduces random disk I/O operations.',
    ],
    concepts: ['Functional Dependency', '3NF vs BCNF', 'B+ Tree Leaf Links', 'Disk I/O'],
  },
  {
    id: 'sum-3',
    title: 'TCP Slow Start, AIMD & Fast Recovery',
    subject: 'Computer Networks',
    sourceDoc: 'Computer Networks — TCP Congestion Control Notes',
    readTime: '6 min read',
    updatedAt: 'Dec 21, 2026',
    excerpt:
      'Reference notes outlining how senders dynamically probe bottleneck link capacity using congestion windows, duplicate ACK detection, and multiplicative decrease on packet loss.',
    keyPoints: [
      'Slow start doubles cwnd each RTT until reaching the slow-start threshold (ssthresh).',
      'Congestion avoidance switches to linear growth (+1 MSS per RTT) using AIMD.',
      'Three duplicate ACKs trigger fast retransmit and halve cwnd without resetting to 1 MSS.',
      'Timeout events indicate severe congestion and collapse cwnd back to the initial window.',
    ],
    concepts: ['cwnd / ssthresh', 'AIMD', 'Triple Duplicate ACK', 'Fast Recovery'],
  },
];

export const initialFlashcards: FlashcardItem[] = [
  {
    id: 'fc-1',
    deck: 'Operating Systems Core',
    subject: 'Operating Systems',
    front: 'What are the four necessary conditions for a deadlock to occur?',
    back: 'Mutual exclusion, hold and wait, no preemption, and circular wait. Eliminating any one condition prevents deadlocks from forming.',
    difficulty: 'Core',
    mastered: true,
  },
  {
    id: 'fc-2',
    deck: 'Operating Systems Core',
    subject: 'Operating Systems',
    front: 'How does Preemptive Shortest Remaining Time First (SRTF) differ from SJF?',
    back: 'SRTF interrupts the running process whenever a newly arrived process has a shorter remaining CPU burst, minimizing average waiting time.',
    difficulty: 'Intermediate',
    mastered: false,
  },
  {
    id: 'fc-3',
    deck: 'Database Indexing',
    subject: 'Database Systems',
    front: 'Why are B+ trees preferred over standard B-trees for SQL range queries?',
    back: 'All records/pointers reside in leaf nodes connected as a doubly linked list, allowing sequential range scans without re-traversing internal nodes.',
    difficulty: 'Core',
    mastered: true,
  },
  {
    id: 'fc-4',
    deck: 'Database Indexing',
    subject: 'Database Systems',
    front: 'What distinguishes BCNF from Third Normal Form (3NF)?',
    back: 'In BCNF, for every non-trivial dependency X → Y, X must be a superkey. 3NF allows Y to be a prime attribute even if X is not a superkey.',
    difficulty: 'Review',
    mastered: false,
  },
  {
    id: 'fc-5',
    deck: 'Network Protocols',
    subject: 'Computer Networks',
    front: 'What triggers TCP Fast Retransmit before the retransmission timer expires?',
    back: 'Receiving three duplicate ACKs for the same sequence number signals a lost segment while subsequent packets are still arriving.',
    difficulty: 'Intermediate',
    mastered: false,
  },
  {
    id: 'fc-6',
    deck: 'Machine Learning',
    subject: 'Machine Learning',
    front: 'How does L1 (Lasso) regularization differ structurally from L2 (Ridge)?',
    back: 'L1 penalizes absolute weight magnitude, driving some coefficients strictly to zero (sparse feature selection). L2 penalizes squared weights, shrinking them smoothly.',
    difficulty: 'Core',
    mastered: true,
  },
];

export const initialQuizSets: QuizSet[] = [
  {
    id: 'quiz-os',
    title: 'Deadlocks & Scheduling Check',
    subject: 'Operating Systems',
    durationMinutes: 10,
    difficulty: 'Intermediate',
    lastScore: 88,
    questions: [
      {
        id: 'os-q1',
        prompt: 'Which scheduling policy is most vulnerable to indefinite starvation of long jobs?',
        options: ['Round Robin', 'First-Come, First-Served', 'Shortest Job First', 'FIFO Queue'],
        correctIndex: 2,
        explanation: 'In Shortest Job First, a steady stream of short jobs can continuously bypass waiting long processes.',
      },
      {
        id: 'os-q2',
        prompt: 'Imposing a strict global numbering order on lock acquisition prevents which Coffman condition?',
        options: ['Mutual exclusion', 'No preemption', 'Circular wait', 'Hold and wait'],
        correctIndex: 2,
        explanation: 'Acquiring locks strictly in ascending order makes it mathematically impossible to form a cycle.',
      },
      {
        id: 'os-q3',
        prompt: 'What does a safe state guarantee in Banker’s algorithm?',
        options: [
          'Zero context switches will occur',
          'At least one sequence exists where all processes can finish',
          'Every process holds maximum resources immediately',
          'CPU utilization stays strictly at 100%',
        ],
        correctIndex: 1,
        explanation: 'A safe state means the scheduler can order resource allocation so every process eventually completes.',
      },
    ],
  },
  {
    id: 'quiz-db',
    title: 'Normalization & Transactions',
    subject: 'Database Systems',
    durationMinutes: 12,
    difficulty: 'Exam Prep',
    lastScore: 92,
    questions: [
      {
        id: 'db-q1',
        prompt: 'Which isolation anomaly occurs when a transaction reads rows added by another committed transaction during a repeated range query?',
        options: ['Dirty read', 'Phantom read', 'Lost update', 'Write skew'],
        correctIndex: 1,
        explanation: 'Phantom reads appear when a range predicate matches new rows inserted and committed between two reads.',
      },
      {
        id: 'db-q2',
        prompt: 'Every relation in BCNF is guaranteed to also satisfy which normal form?',
        options: ['Only 1NF', '3NF', '4NF', '5NF'],
        correctIndex: 1,
        explanation: 'BCNF is strictly stronger than 3NF, so every BCNF relation satisfies 3NF as well.',
      },
    ],
  },
  {
    id: 'quiz-ml',
    title: 'Regularization & Evaluation',
    subject: 'Machine Learning',
    durationMinutes: 8,
    difficulty: 'Foundational',
    lastScore: 76,
    questions: [
      {
        id: 'ml-q1',
        prompt: 'Increasing the regularization strength lambda in Ridge regression typically has which effect?',
        options: [
          'Lowers bias and increases variance',
          'Increases bias and lowers variance',
          'Drives training error strictly to zero',
          'Doubles model parameter count',
        ],
        correctIndex: 1,
        explanation: 'Stronger L2 penalties constrain weight magnitudes, reducing overfitting (variance) at the cost of higher bias.',
      },
      {
        id: 'ml-q2',
        prompt: 'Which metric is most informative on a heavily imbalanced binary classification dataset where false negatives are costly?',
        options: ['Raw accuracy', 'Recall (Sensitivity)', 'Parameter count', 'Training wall time'],
        correctIndex: 1,
        explanation: 'Recall measures the fraction of actual positives correctly identified, directly capturing missed detections.',
      },
    ],
  },
];

export const initialSchedule: ScheduleSession[] = [
  {
    id: 'sch-1',
    day: 'Mon',
    timeRange: '08:30 – 10:00',
    subject: 'Operating Systems',
    topic: 'Banker’s Algorithm & Safe State Proofs',
    sessionType: 'Deep Study',
    durationHours: 1.5,
    completed: true,
    priority: 'High',
  },
  {
    id: 'sch-2',
    day: 'Tue',
    timeRange: '17:00 – 18:00',
    subject: 'Database Systems',
    topic: 'BCNF Decomposition Practice Sheet',
    sessionType: 'Lecture Notes',
    durationHours: 1.0,
    completed: true,
    priority: 'Medium',
  },
  {
    id: 'sch-3',
    day: 'Wed',
    timeRange: '19:00 – 20:30',
    subject: 'Machine Learning',
    topic: 'Bias-Variance Trade-off & Cross-Validation',
    sessionType: 'Deep Study',
    durationHours: 1.5,
    completed: false,
    priority: 'High',
  },
  {
    id: 'sch-4',
    day: 'Thu',
    timeRange: '18:00 – 18:45',
    subject: 'Computer Networks',
    topic: 'TCP Congestion Window Flashcard Drill',
    sessionType: 'Flashcards',
    durationHours: 0.75,
    completed: false,
    priority: 'Medium',
  },
  {
    id: 'sch-5',
    day: 'Fri',
    timeRange: '16:30 – 17:30',
    subject: 'Algorithms',
    topic: 'Dynamic Programming Timed Mini-Quiz',
    sessionType: 'Quiz Review',
    durationHours: 1.0,
    completed: false,
    priority: 'High',
  },
  {
    id: 'sch-6',
    day: 'Sat',
    timeRange: '10:00 – 11:30',
    subject: 'Machine Learning',
    topic: 'Weak Topic Remediation: L1 vs L2 Proofs',
    sessionType: 'Deep Study',
    durationHours: 1.5,
    completed: false,
    priority: 'High',
  },
  {
    id: 'sch-7',
    day: 'Sun',
    timeRange: '11:00 – 12:00',
    subject: 'Operating Systems',
    topic: 'Weekly Checkpoint & Notes Consolidation',
    sessionType: 'Quiz Review',
    durationHours: 1.0,
    completed: false,
    priority: 'Low',
  },
];

export const subjectPerformanceData: SubjectPerformance[] = [
  {
    subject: 'Database Systems',
    code: 'CS-302',
    mastery: 91,
    quizzesCompleted: 7,
    hoursLogged: 11.5,
    trend: 6,
    weakTopic: 'Multi-granularity locking',
  },
  {
    subject: 'Operating Systems',
    code: 'CS-301',
    mastery: 86,
    quizzesCompleted: 6,
    hoursLogged: 13.0,
    trend: 4,
    weakTopic: 'Thrashing & working-set windows',
  },
  {
    subject: 'Algorithms',
    code: 'CS-304',
    mastery: 82,
    quizzesCompleted: 5,
    hoursLogged: 9.5,
    trend: 3,
    weakTopic: 'Bitmask DP state transitions',
  },
  {
    subject: 'Computer Networks',
    code: 'CS-305',
    mastery: 74,
    quizzesCompleted: 4,
    hoursLogged: 7.0,
    trend: -2,
    weakTopic: 'BGP path selection attributes',
  },
  {
    subject: 'Machine Learning',
    code: 'CS-308',
    mastery: 68,
    quizzesCompleted: 3,
    hoursLogged: 6.5,
    trend: -4,
    weakTopic: 'Bias-variance & L1/L2 geometry',
  },
];

export const weeklyStudyData: WeeklyStudyPoint[] = [
  { day: 'Mon', hours: 3.2, target: 3.5, quizScore: 81 },
  { day: 'Tue', hours: 4.1, target: 3.5, quizScore: 85 },
  { day: 'Wed', hours: 2.8, target: 3.5, quizScore: 79 },
  { day: 'Thu', hours: 4.5, target: 3.5, quizScore: 88 },
  { day: 'Fri', hours: 3.6, target: 3.5, quizScore: 84 },
  { day: 'Sat', hours: 3.0, target: 3.0, quizScore: 90 },
  { day: 'Sun', hours: 2.3, target: 3.0, quizScore: 86 },
];

export const initialActivities: ActivityItem[] = [
  {
    id: 'act-1',
    action: 'Uploaded lecture PDF',
    subject: 'Operating Systems',
    detail: 'Deadlocks & CPU Scheduling (38 pages)',
    timestamp: '2 hours ago',
    route: '/materials',
  },
  {
    id: 'act-2',
    action: 'Completed practice quiz',
    subject: 'Database Systems',
    detail: 'Scored 92% on Normalization & Transactions',
    timestamp: 'Yesterday',
    route: '/quizzes',
  },
  {
    id: 'act-3',
    action: 'Reviewed flashcard deck',
    subject: 'Operating Systems',
    detail: 'Marked 4 of 6 core cards mastered',
    timestamp: 'Dec 21',
    route: '/flashcards',
  },
  {
    id: 'act-4',
    action: 'Saved outline preview',
    subject: 'Computer Networks',
    detail: 'TCP Congestion Control study digest',
    timestamp: 'Dec 21',
    route: '/summaries',
  },
];

export const initialSettings: AppSettings = {
  emailReminders: true,
  dailyDigest: false,
  spacedRepetitionAlerts: true,
  studySessionLength: '45',
  reminderTime: '19:00',
  compactTables: false,
  accentTheme: 'cyan',
};
