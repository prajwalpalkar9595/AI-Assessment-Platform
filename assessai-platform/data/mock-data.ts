export type AppView =
  | "dashboard"
  | "tests"
  | "analytics"
  | "leaderboard"
  | "admin"
  | "exam"
  | "result";

export type QuestionStatus = "notVisited" | "notAnswered" | "answered" | "review";

export interface ExamQuestion {
  id: number;
  subject: string;
  topic: string;
  difficulty: "Easy" | "Medium" | "Hard";
  prompt: string;
  options: { id: string; label: string }[];
  answer: string;
}

export const performanceData = [
  { name: "Jan", score: 62, peer: 58 },
  { name: "Feb", score: 69, peer: 61 },
  { name: "Mar", score: 67, peer: 63 },
  { name: "Apr", score: 76, peer: 65 },
  { name: "May", score: 81, peer: 68 },
  { name: "Jun", score: 86, peer: 71 },
];

export const subjectData = [
  { subject: "Physics", score: 82, fill: "#15b887" },
  { subject: "Chemistry", score: 74, fill: "#7b5cf0" },
  { subject: "Mathematics", score: 68, fill: "#159be8" },
];

export const accuracyData = [
  { name: "Correct", value: 72, fill: "#15b887" },
  { name: "Incorrect", value: 18, fill: "#ff8b68" },
  { name: "Skipped", value: 10, fill: "#dce3ec" },
];

export const tests = [
  {
    id: 1,
    title: "JEE Main Full Mock 12",
    category: "JEE Main",
    questions: 90,
    duration: 180,
    marks: 300,
    level: "Advanced",
    accent: "from-sky-500 to-cyan-400",
    date: "Today, 6:00 PM",
    attendees: "4,281",
  },
  {
    id: 2,
    title: "Physics: Electrostatics Sprint",
    category: "Chapter Test",
    questions: 25,
    duration: 45,
    marks: 100,
    level: "Medium",
    accent: "from-violet-500 to-indigo-400",
    date: "Open practice",
    attendees: "2,640",
  },
  {
    id: 3,
    title: "Organic Chemistry Mastery",
    category: "Topic Drill",
    questions: 30,
    duration: 40,
    marks: 120,
    level: "Adaptive",
    accent: "from-emerald-500 to-teal-400",
    date: "Open practice",
    attendees: "1,928",
  },
  {
    id: 4,
    title: "MHT-CET Mathematics Mock",
    category: "MHT-CET",
    questions: 50,
    duration: 90,
    marks: 100,
    level: "Medium",
    accent: "from-orange-400 to-rose-400",
    date: "Tomorrow, 11:00 AM",
    attendees: "3,102",
  },
];

export const examQuestions: ExamQuestion[] = [
  {
    id: 1,
    subject: "Physics",
    topic: "Electrostatics",
    difficulty: "Medium",
    prompt:
      "Two identical conducting spheres carrying charges +Q and -2Q are separated by a distance r. They are brought into contact and separated again to the same distance. What is the ratio of the magnitudes of forces before and after contact?",
    options: [
      { id: "A", label: "8 : 1" },
      { id: "B", label: "4 : 1" },
      { id: "C", label: "2 : 1" },
      { id: "D", label: "1 : 1" },
    ],
    answer: "A",
  },
  {
    id: 2,
    subject: "Physics",
    topic: "Kinematics",
    difficulty: "Easy",
    prompt:
      "A body starts from rest with a constant acceleration of 4 m/s². What distance does it cover during the fifth second?",
    options: [
      { id: "A", label: "16 m" },
      { id: "B", label: "18 m" },
      { id: "C", label: "20 m" },
      { id: "D", label: "22 m" },
    ],
    answer: "B",
  },
  {
    id: 3,
    subject: "Chemistry",
    topic: "Organic chemistry",
    difficulty: "Hard",
    prompt:
      "Which reagent sequence most selectively converts a primary alcohol into an aldehyde without further oxidation to a carboxylic acid?",
    options: [
      { id: "A", label: "KMnO₄, heat" },
      { id: "B", label: "PCC in CH₂Cl₂" },
      { id: "C", label: "K₂Cr₂O₇ / H₂SO₄" },
      { id: "D", label: "NaBH₄ in methanol" },
    ],
    answer: "B",
  },
  {
    id: 4,
    subject: "Mathematics",
    topic: "Coordinate geometry",
    difficulty: "Medium",
    prompt:
      "The equation of the circle having the line segment joining (2, 3) and (6, 7) as its diameter is:",
    options: [
      { id: "A", label: "x² + y² - 8x - 10y + 29 = 0" },
      { id: "B", label: "x² + y² - 4x - 5y + 13 = 0" },
      { id: "C", label: "x² + y² + 8x + 10y + 29 = 0" },
      { id: "D", label: "x² + y² - 8x - 10y + 25 = 0" },
    ],
    answer: "A",
  },
  {
    id: 5,
    subject: "Mathematics",
    topic: "Calculus",
    difficulty: "Hard",
    prompt:
      "If f(x) = xˣ for x > 0, then the value of f'(1) is:",
    options: [
      { id: "A", label: "0" },
      { id: "B", label: "1" },
      { id: "C", label: "e" },
      { id: "D", label: "2" },
    ],
    answer: "B",
  },
  {
    id: 6,
    subject: "Chemistry",
    topic: "Chemical bonding",
    difficulty: "Easy",
    prompt:
      "Which molecule has a trigonal pyramidal molecular geometry according to VSEPR theory?",
    options: [
      { id: "A", label: "BF₃" },
      { id: "B", label: "CO₂" },
      { id: "C", label: "NH₃" },
      { id: "D", label: "CH₄" },
    ],
    answer: "C",
  },
  {
    id: 7,
    subject: "Physics",
    topic: "Modern physics",
    difficulty: "Medium",
    prompt:
      "The de Broglie wavelength of a particle is inversely proportional to which physical quantity?",
    options: [
      { id: "A", label: "Velocity only" },
      { id: "B", label: "Momentum" },
      { id: "C", label: "Kinetic energy" },
      { id: "D", label: "Mass only" },
    ],
    answer: "B",
  },
  {
    id: 8,
    subject: "Mathematics",
    topic: "Probability",
    difficulty: "Medium",
    prompt:
      "Two fair dice are thrown simultaneously. What is the probability that the sum of the numbers shown is 8?",
    options: [
      { id: "A", label: "1 / 6" },
      { id: "B", label: "5 / 36" },
      { id: "C", label: "1 / 9" },
      { id: "D", label: "7 / 36" },
    ],
    answer: "B",
  },
  {
    id: 9,
    subject: "Chemistry",
    topic: "Thermodynamics",
    difficulty: "Hard",
    prompt:
      "For a spontaneous process at constant temperature and pressure, which thermodynamic quantity must decrease?",
    options: [
      { id: "A", label: "Enthalpy" },
      { id: "B", label: "Internal energy" },
      { id: "C", label: "Gibbs free energy" },
      { id: "D", label: "Entropy of system" },
    ],
    answer: "C",
  },
  {
    id: 10,
    subject: "Physics",
    topic: "Current electricity",
    difficulty: "Easy",
    prompt:
      "A wire of resistance R is stretched to twice its original length while its volume remains constant. Its new resistance is:",
    options: [
      { id: "A", label: "R / 2" },
      { id: "B", label: "2R" },
      { id: "C", label: "3R" },
      { id: "D", label: "4R" },
    ],
    answer: "D",
  },
  {
    id: 11,
    subject: "Mathematics",
    topic: "Algebra",
    difficulty: "Easy",
    prompt:
      "If the roots of x² - 7x + 10 = 0 are α and β, then α² + β² is:",
    options: [
      { id: "A", label: "19" },
      { id: "B", label: "29" },
      { id: "C", label: "39" },
      { id: "D", label: "49" },
    ],
    answer: "B",
  },
  {
    id: 12,
    subject: "Chemistry",
    topic: "Periodic table",
    difficulty: "Medium",
    prompt:
      "Which element has the highest first ionization enthalpy among the following?",
    options: [
      { id: "A", label: "Li" },
      { id: "B", label: "Be" },
      { id: "C", label: "B" },
      { id: "D", label: "C" },
    ],
    answer: "D",
  },
];

export const leaderboard = [
  { rank: 1, name: "Aarav Mehta", points: 2848, accuracy: "94.8%", avatar: "AM", trend: "+2" },
  { rank: 2, name: "Ananya Rao", points: 2810, accuracy: "93.5%", avatar: "AR", trend: "+1" },
  { rank: 3, name: "Vihaan Shah", points: 2764, accuracy: "92.9%", avatar: "VS", trend: "-1" },
  { rank: 4, name: "Ishita Nair", points: 2692, accuracy: "91.2%", avatar: "IN", trend: "+4" },
  { rank: 5, name: "Rohan Patil", points: 2648, accuracy: "90.6%", avatar: "RP", trend: "+2" },
  { rank: 6, name: "You", points: 2584, accuracy: "89.8%", avatar: "PS", trend: "+12", highlight: true },
  { rank: 7, name: "Meera Singh", points: 2541, accuracy: "88.7%", avatar: "MS", trend: "-2" },
];
