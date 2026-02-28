/* ================================================================
   assessmentData.js — Psychometric & Aptitude test questions
   ================================================================ */

/* ── PERSONALITY TYPES (MBTI-inspired) ───────────────────────── */
export const PERSONALITY_TYPES = {
  ISTJ: { name: 'Inspector',    desc: 'Practical, fact-minded, reliable, decisive', careers: ['CA', 'Engineer', 'Scientist', 'Administrator'] },
  ISFJ: { name: 'Protector',    desc: 'Caring, loyal, warm, dedicated', careers: ['Nurse', 'Teacher', 'Counselor', 'Doctor'] },
  INFJ: { name: 'Counselor',    desc: 'Insightful, principled, compassionate', careers: ['Psychologist', 'Writer', 'Professor', 'Counselor'] },
  INTJ: { name: 'Mastermind',   desc: 'Strategic, analytical, independent', careers: ['Scientist', 'Engineer', 'Strategist', 'Researcher'] },
  ISTP: { name: 'Craftsman',    desc: 'Practical, reserved, analytical', careers: ['Mechanic', 'Engineer', 'Pilot', 'Surgeon'] },
  ISFP: { name: 'Composer',     desc: 'Gentle, sensitive, creative', careers: ['Artist', 'Designer', 'Veterinarian', 'Musician'] },
  INFP: { name: 'Healer',       desc: 'Idealistic, empathetic, creative', careers: ['Writer', 'Psychologist', 'Teacher', 'Social Worker'] },
  INTP: { name: 'Architect',    desc: 'Logical, objective, analytical', careers: ['Programmer', 'Mathematician', 'Researcher', 'Philosopher'] },
  ESTP: { name: 'Promoter',     desc: 'Energetic, pragmatic, observant', careers: ['Entrepreneur', 'Trader', 'Detective', 'Marketing'] },
  ESFP: { name: 'Performer',    desc: 'Spontaneous, energetic, fun', careers: ['Actor', 'Performer', 'Event Manager', 'Coach'] },
  ENFP: { name: 'Champion',     desc: 'Enthusiastic, creative, sociable', careers: ['Journalist', 'Counselor', 'Marketing', 'Entrepreneur'] },
  ENTP: { name: 'Visionary',    desc: 'Quick thinker, outspoken, innovative', careers: ['Entrepreneur', 'Lawyer', 'Inventor', 'Consultant'] },
  ESTJ: { name: 'Supervisor',   desc: 'Organized, loyal, systematic', careers: ['Manager', 'Lawyer', 'Judge', 'Financial Officer'] },
  ESFJ: { name: 'Provider',     desc: 'Caring, sociable, traditional', careers: ['Teacher', 'HR Manager', 'Nurse', 'Social Worker'] },
  ENFJ: { name: 'Teacher',      desc: 'Charismatic, empathetic, organized', careers: ['Teacher', 'Counselor', 'Manager', 'Politician'] },
  ENTJ: { name: 'Commander',    desc: 'Decisive, ambitious, strategic', careers: ['CEO', 'Lawyer', 'Consultant', 'Army Officer'] },
}

/* ── HOLLAND CODES ────────────────────────────────────────────── */
export const HOLLAND_CODES = {
  R: { name: 'Realistic',       key: 'R', color: 'green',  desc: 'Hands-on, practical, mechanical',  careers: ['Engineer', 'Mechanic', 'Farmer', 'Pilot'] },
  I: { name: 'Investigative',   key: 'I', color: 'blue',   desc: 'Analytical, intellectual, research', careers: ['Scientist', 'Doctor', 'Researcher', 'Analyst'] },
  A: { name: 'Artistic',        key: 'A', color: 'purple', desc: 'Creative, imaginative, expressive',  careers: ['Designer', 'Musician', 'Writer', 'Architect'] },
  S: { name: 'Social',          key: 'S', color: 'orange', desc: 'Helpful, empathetic, cooperative',   careers: ['Teacher', 'Counselor', 'Nurse', 'Social Worker'] },
  E: { name: 'Enterprising',    key: 'E', color: 'red',    desc: 'Ambitious, persuasive, energetic',   careers: ['Manager', 'Lawyer', 'Entrepreneur', 'Salesperson'] },
  C: { name: 'Conventional',    key: 'C', color: 'cyan',   desc: 'Organized, detail-oriented, systematic', careers: ['Accountant', 'Admin', 'Data Entry', 'Banker'] },
}

/* ── PSYCHOMETRIC QUESTIONS ───────────────────────────────────── */
export const PSYCHOMETRIC_QUESTIONS = [
  {
    id: 'p1',
    question: 'When working on a project, I prefer to:',
    category: 'work_style',
    options: [
      { id: 'a', text: 'Work independently at my own pace', tags: ['introvert', 'independent'] },
      { id: 'b', text: 'Collaborate closely with a team', tags: ['extrovert', 'social'] },
      { id: 'c', text: 'Lead and guide others', tags: ['leadership', 'extrovert'] },
      { id: 'd', text: 'Support others in achieving their goals', tags: ['supportive', 'social'] },
    ],
  },
  {
    id: 'p2',
    question: 'I find it most satisfying when I:',
    category: 'motivation',
    options: [
      { id: 'a', text: 'Solve a complex logical problem', tags: ['analytical', 'investigative'] },
      { id: 'b', text: 'Help someone overcome a challenge', tags: ['social', 'empathetic'] },
      { id: 'c', text: 'Create something new and original', tags: ['creative', 'artistic'] },
      { id: 'd', text: 'Complete a task with precision and accuracy', tags: ['systematic', 'conventional'] },
    ],
  },
  {
    id: 'p3',
    question: 'In my free time, I enjoy:',
    category: 'interests',
    options: [
      { id: 'a', text: 'Reading, researching or learning new things', tags: ['investigative', 'analytical'] },
      { id: 'b', text: 'Outdoor activities, sports or building things', tags: ['realistic', 'physical'] },
      { id: 'c', text: 'Art, music, writing or creative activities', tags: ['artistic', 'creative'] },
      { id: 'd', text: 'Socializing, helping people or volunteering', tags: ['social', 'empathetic'] },
    ],
  },
  {
    id: 'p4',
    question: 'When facing a problem, I typically:',
    category: 'problem_solving',
    options: [
      { id: 'a', text: 'Analyze data and research before deciding', tags: ['analytical', 'systematic'] },
      { id: 'b', text: 'Trust my gut feeling and act quickly', tags: ['intuitive', 'enterprising'] },
      { id: 'c', text: 'Seek input from others before deciding', tags: ['social', 'collaborative'] },
      { id: 'd', text: 'Follow established procedures and rules', tags: ['conventional', 'systematic'] },
    ],
  },
  {
    id: 'p5',
    question: 'I am most comfortable in environments that are:',
    category: 'environment',
    options: [
      { id: 'a', text: 'Structured and predictable', tags: ['systematic', 'conventional'] },
      { id: 'b', text: 'Dynamic and fast-paced', tags: ['enterprising', 'extrovert'] },
      { id: 'c', text: 'Creative and flexible', tags: ['artistic', 'creative'] },
      { id: 'd', text: 'Collaborative and people-focused', tags: ['social', 'empathetic'] },
    ],
  },
  {
    id: 'p6',
    question: 'My greatest strength is:',
    category: 'strengths',
    options: [
      { id: 'a', text: 'Logical thinking and analysis', tags: ['analytical', 'investigative'] },
      { id: 'b', text: 'Communication and leadership', tags: ['social', 'enterprising'] },
      { id: 'c', text: 'Creativity and innovation', tags: ['artistic', 'creative'] },
      { id: 'd', text: 'Organization and attention to detail', tags: ['systematic', 'conventional'] },
    ],
  },
  {
    id: 'p7',
    question: 'When it comes to risk-taking, I:',
    category: 'risk_attitude',
    options: [
      { id: 'a', text: 'Prefer calculated risks with data to back them', tags: ['analytical', 'systematic'] },
      { id: 'b', text: 'Am comfortable with high risk for high reward', tags: ['enterprising', 'ambitious'] },
      { id: 'c', text: 'Prefer stability and security over risk', tags: ['conventional', 'secure'] },
      { id: 'd', text: 'Take risks when it helps others', tags: ['social', 'altruistic'] },
    ],
  },
  {
    id: 'p8',
    question: 'In 10 years, I see myself:',
    category: 'aspirations',
    options: [
      { id: 'a', text: 'As an expert/specialist in my field', tags: ['investigative', 'mastery'] },
      { id: 'b', text: 'Running my own business or venture', tags: ['enterprising', 'entrepreneurial'] },
      { id: 'c', text: 'Making a positive social impact', tags: ['social', 'altruistic'] },
      { id: 'd', text: 'In a stable, secure professional role', tags: ['conventional', 'security'] },
    ],
  },
  {
    id: 'p9',
    question: 'My ideal work description is:',
    category: 'work_preference',
    options: [
      { id: 'a', text: 'Research, experiments and discovering new knowledge', tags: ['investigative', 'scientific'] },
      { id: 'b', text: 'Building, fixing or working with tools/machines', tags: ['realistic', 'hands-on'] },
      { id: 'c', text: 'Designing, writing or performing', tags: ['artistic', 'creative'] },
      { id: 'd', text: 'Advising, teaching or supporting people', tags: ['social', 'helping'] },
    ],
  },
  {
    id: 'p10',
    question: 'I believe success is best measured by:',
    category: 'values',
    options: [
      { id: 'a', text: 'Financial wealth and status', tags: ['enterprising', 'materialistic'] },
      { id: 'b', text: 'Knowledge and intellectual achievement', tags: ['investigative', 'academic'] },
      { id: 'c', text: 'Creative legacy and artistic impact', tags: ['artistic', 'legacy'] },
      { id: 'd', text: 'Service and positive impact on society', tags: ['social', 'purpose'] },
    ],
  },
]

/* ── APTITUDE QUESTIONS ───────────────────────────────────────── */
export const APTITUDE_QUESTIONS = [
  /* Quantitative */
  {
    id: 'a1', type: 'quantitative', difficulty: 'medium',
    question: 'If a train travels 240 km in 3 hours, how long will it take to travel 400 km at the same speed?',
    options: ['4 hours', '5 hours', '5.5 hours', '6 hours'],
    correct: 1,
    explanation: '240/3 = 80 km/hr. 400/80 = 5 hours.',
  },
  {
    id: 'a2', type: 'quantitative', difficulty: 'easy',
    question: 'What is 15% of 240?',
    options: ['32', '36', '38', '40'],
    correct: 1,
    explanation: '15/100 × 240 = 36',
  },
  {
    id: 'a3', type: 'quantitative', difficulty: 'hard',
    question: 'If 2x + 3y = 12 and x - y = 1, find x.',
    options: ['1', '2', '3', '4'],
    correct: 2,
    explanation: 'From x-y=1: x=y+1. Substituting: 2(y+1)+3y=12 → 5y=10 → y=2, x=3',
  },
  /* Logical */
  {
    id: 'a4', type: 'logical', difficulty: 'medium',
    question: 'Complete the series: 2, 6, 12, 20, 30, ?',
    options: ['38', '40', '42', '44'],
    correct: 2,
    explanation: 'Differences: 4, 6, 8, 10, 12. Next: 30+12=42',
  },
  {
    id: 'a5', type: 'logical', difficulty: 'easy',
    question: 'All roses are flowers. Some flowers fade quickly. Therefore:',
    options: [
      'All roses fade quickly',
      'Some roses may fade quickly',
      'No roses fade quickly',
      'All flowers are roses',
    ],
    correct: 1,
    explanation: 'This is a valid syllogism — some roses may belong to the set of flowers that fade quickly.',
  },
  /* Verbal */
  {
    id: 'a6', type: 'verbal', difficulty: 'medium',
    question: 'Choose the word most similar in meaning to "PERSPICACIOUS"',
    options: ['Dull', 'Perceptive', 'Confused', 'Arrogant'],
    correct: 1,
    explanation: 'Perspicacious means having a ready insight into things; shrewd.',
  },
  {
    id: 'a7', type: 'verbal', difficulty: 'easy',
    question: 'Identify the odd one out: Apple, Mango, Potato, Banana',
    options: ['Apple', 'Mango', 'Potato', 'Banana'],
    correct: 2,
    explanation: 'Potato is a vegetable (root), while others are fruits.',
  },
  /* Spatial */
  {
    id: 'a8', type: 'spatial', difficulty: 'medium',
    question: 'A cube is painted red on all faces, then cut into 27 equal smaller cubes. How many smaller cubes have exactly 2 red faces?',
    options: ['8', '12', '16', '6'],
    correct: 1,
    explanation: 'Edge cubes (not corners) have exactly 2 painted faces. There are 12 such cubes in a 3×3×3 cube.',
  },
  /* Technical aptitude */
  {
    id: 'a9', type: 'technical', difficulty: 'medium',
    question: 'What does HTML stand for?',
    options: [
      'Hyper Text Markup Language',
      'High Text Markup Language',
      'Hyper Transfer Markup Language',
      'Hyper Text Machine Language',
    ],
    correct: 0,
    explanation: 'HTML = HyperText Markup Language — the standard language for creating web pages.',
  },
  {
    id: 'a10', type: 'quantitative', difficulty: 'hard',
    question: 'Compound interest on ₹10,000 at 10% per annum for 2 years (compounded annually)?',
    options: ['₹2,000', '₹2,100', '₹2,200', '₹2,500'],
    correct: 1,
    explanation: 'A = 10000(1+0.1)² = 10000×1.21 = 12100. CI = 2100',
  },
]

/* ── INTEREST CATEGORIES ──────────────────────────────────────── */
export const INTEREST_CATEGORIES = [
  { id: 'technology',    label: 'Technology & Computers', icon: '💻', color: 'blue' },
  { id: 'medicine',      label: 'Medicine & Healthcare',  icon: '🏥', color: 'red' },
  { id: 'business',      label: 'Business & Finance',     icon: '💼', color: 'orange' },
  { id: 'science',       label: 'Science & Research',     icon: '🔬', color: 'purple' },
  { id: 'arts_design',   label: 'Arts & Design',          icon: '🎨', color: 'pink' },
  { id: 'law_policy',    label: 'Law & Policy',           icon: '⚖️', color: 'indigo' },
  { id: 'education',     label: 'Education & Teaching',   icon: '📚', color: 'green' },
  { id: 'media_comm',    label: 'Media & Communication',  icon: '📰', color: 'yellow' },
  { id: 'sports_fitness',label: 'Sports & Fitness',       icon: '⚽', color: 'emerald' },
  { id: 'environment',   label: 'Environment & Nature',   icon: '🌿', color: 'teal' },
  { id: 'social_work',   label: 'Social Work & NGO',      icon: '🤝', color: 'rose' },
  { id: 'government',    label: 'Government & Civil Serv',icon: '🏛️', color: 'slate' },
]
