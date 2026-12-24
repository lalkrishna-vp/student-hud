export const PLAYER = {
  name: 'Meguru Bachira',
  firstName: 'Meguru',
  lastName: 'Bachira',
  id: 'STUD2026-D789',
  level: 28,
  xp: 6450,
  xpMax: 9000,
  rank: 'SILVER-III',
  topPercent: 'TOP 18%',
  title: 'DISCIPLINED LEARNER',
  attendance: 91,
  intelligence: 82,
  focus: 82,
  discipline: 91,
  consistency: 76,
};

export const NAV_ITEMS = [
  { id: 'dashboard', label: 'DASHBOARD', icon: 'dashboard' },
  { id: 'profile', label: 'PROFILE', icon: 'profile' },
  { id: 'stats', label: 'STATS', icon: 'stats' },
  { id: 'subjects', label: 'SUBJECTS', icon: 'subjects' },
  { id: 'quests', label: 'QUESTS', icon: 'quests' },
  { id: 'missions', label: 'MISSIONS', icon: 'missions' },
  { id: 'exams', label: 'EXAMS', icon: 'exams' },
  { id: 'attainment', label: 'ATTAINMENT', icon: 'attainment' },
  { id: 'inventory', label: 'INVENTORY', icon: 'inventory' },
  { id: 'settings', label: 'SETTINGS', icon: 'settings' },
];

/* Top bar taglines shown in the Figma frames (only some screens show one). */
export const TOPBAR_TAGLINES = {
  stats: ['EVERY STAT REPRESENT YOUR HARD WORK', 'KEEP LEVELING UP'],
  subjects: ['THE MORE YOU LEARN, THE STRONGER YOU BECOME', ''],
};

/* Player Profile frame: 5 stat rings with simple values. */
export const PLAYER_STATS = [
  { id: 'intelligence', label: 'INTELLIGENCE', value: 76, max: 100, tone: 'cyan', icon: 'brain' },
  { id: 'focus', label: 'FOCUS', value: 82, max: 100, tone: 'cyan', icon: 'focus' },
  { id: 'discipline', label: 'DISCIPLINE', value: 88, max: 100, tone: 'cyan', icon: 'shield' },
  { id: 'consistency', label: 'CONSISTENCY', value: 74, max: 100, tone: 'cyan', icon: 'timer' },
  { id: 'attendance', label: 'ATTENDANCE', value: 91, tone: 'cyan', icon: 'activity', suffix: '%' },
];

/* Stats Panel frame: OVERVIEW--- cards. */
export const DASHBOARD_STATS = [
  { id: 'intelligence', label: 'INTELLIGENCE', short: 'MARKS', value: 82, max: 100, tone: 'cyan', icon: 'brain', blurb: 'Measure of academic knowledge and performance.' },
  { id: 'discipline', label: 'DISCIPLINE', short: 'ATTENDANCE', value: 91, max: 100, tone: 'green', icon: 'shield', blurb: 'Reflects class attendance and punctuality.' },
  { id: 'consistency', label: 'CONSISTENCY', short: 'TASKS', value: 76, max: 100, tone: 'cyan', icon: 'target', blurb: 'Completing tasks and maintaining regular progress.' },
];

/* Subject Skills frame: level + XP per subject. */
export const SUBJECTS = [
  { id: 'mathematics', name: 'MATHEMATICS', icon: 'sigma', level: 7, xp: 1750, xpMax: 2500, tone: 'cyan' },
  { id: 'programming', name: 'PROGRAMMING', icon: 'code', level: 6, xp: 1200, xpMax: 2000, tone: 'green' },
  { id: 'physics', name: 'PHYSICS', icon: 'atom', level: 6, xp: 1320, xpMax: 2000, tone: 'purple' },
  { id: 'chemistry', name: 'CHEMISTRY', icon: 'flask', level: 5, xp: 950, xpMax: 1750, tone: 'yellow' },
  { id: 'english', name: 'ENGLISH', icon: 'book', level: 6, xp: 1350, xpMax: 2000, tone: 'blue' },
  { id: 'history', name: 'HISTORY', icon: 'landmark', level: 4, xp: 650, xpMax: 1500, tone: 'red' },
];

/* Daily Quests frame: 10 + 15 + 15 + 15 = 55 XP, plus +50 bonus. */
export const QUESTS = [
  { id: 'attend', title: 'ATTEND CLASS', desc: 'Attend all scheduled classes today.', reward: 10, icon: 'calendar' },
  { id: 'submit', title: 'SUBMIT ASSIGNMENT', desc: "Submit today's assignment on time.", reward: 15, icon: 'clipboard' },
  { id: 'revise', title: 'REVISE NOTES', desc: 'Revise at least one subject.', reward: 15, icon: 'book' },
  { id: 'practice', title: 'SOLVE PRACTICE QUESTIONS', desc: 'Solve at least 10 practical questions.', reward: 15, icon: 'target' },
];

export const QUEST_BONUS = 50;

/* Weekly Missions frame: reward total 570 XP. */
export const MISSIONS = [
  { id: 'attend-all', title: 'ATTEND ALL CLASSES', desc: 'Attend all classes for the entire week.', current: 5, target: 6, unit: 'CLASSES', deadline: '25 MAY 2026', daysLeft: 3, xp: 120, tone: 'cyan', icon: 'calendar' },
  { id: 'submit-all', title: 'SUBMIT ALL ASSIGNMENTS', desc: 'Submit all assignments before the deadline.', current: 3, target: 5, unit: 'ASSIGNMENTS', deadline: '27 MAY 2026', daysLeft: 5, xp: 150, tone: 'green', icon: 'clipboard' },
  { id: 'revise-three', title: 'COMPLETE 3 CHAPTER REVIEWS', desc: 'Review and summarize three chapters.', current: 1, target: 3, unit: 'CHAPTERS', deadline: '29 MAY 2026', daysLeft: 7, xp: 100, tone: 'purple', icon: 'book' },
  { id: 'solve-fifty', title: 'SOLVE 50 PRACTICAL QUESTIONS', desc: 'Solve at least 50 practical questions.', current: 35, target: 50, unit: 'QUESTIONS', deadline: '31 MAY 2026', daysLeft: 9, xp: 200, tone: 'amber', icon: 'target' },
];

/* Attainment frame: 8 badges, 1,250 XP in total. */
export const BADGES = [
  { id: 'topper', title: 'TOPPER', desc: 'Score 90% or above in any exam.', xp: 200, tone: 'yellow', icon: 'trophy' },
  { id: 'consistent', title: 'CONSISTENT', desc: 'Maintain a 7-day study streak.', xp: 150, tone: 'green', icon: 'flame' },
  { id: 'dedicated', title: 'DEDICATED', desc: 'Study for 20 hours in a week.', xp: 150, tone: 'blue', icon: 'book' },
  { id: 'focused', title: 'FOCUSED', desc: 'Complete 10 tasks in a day.', xp: 100, tone: 'purple', icon: 'focus' },
  { id: 'early-bird', title: 'EARLY BIRD', desc: 'Attend class before 8 AM.', xp: 100, tone: 'orange', icon: 'sunrise' },
  { id: 'on-time', title: 'ON TIME', desc: 'Submit 5 assignment on time.', xp: 100, tone: 'cyan', icon: 'clock' },
  { id: 'high-scorer', title: 'HIGH SCORER', desc: 'Score A grade in 5 subjects.', xp: 250, tone: 'red', icon: 'target' },
  { id: 'all-rounder', title: 'ALL ROUNDER', desc: 'Score above 80% in all subjects.', xp: 300, tone: 'yellow', icon: 'star' },
];

export const NOTES = [
  { id: 'n1', title: 'Calculus Short Notes', meta: 'PDF • 12 pages', tone: 'blue', icon: 'file' },
  { id: 'n2', title: 'Physics Formula', meta: 'PDF • 6 pages', tone: 'green', icon: 'file' },
  { id: 'n3', title: 'Organic Chemistry', meta: 'PDF • 14 pages', tone: 'purple', icon: 'file' },
  { id: 'n4', title: 'History Notes', meta: 'PDF • 9 pages', tone: 'yellow', icon: 'file' },
];

export const PDFS = [
  { id: 'p1', title: 'Physics Text Book', meta: 'PDF • 24 pages', tone: 'red', icon: 'pdf' },
  { id: 'p2', title: 'Mathematics imp notes', meta: 'PDF • 8 pages', tone: 'red', icon: 'pdf' },
  { id: 'p3', title: 'Chemistry quick revision', meta: 'PDF • 10 pages', tone: 'red', icon: 'pdf' },
  { id: 'p4', title: 'English guide', meta: 'PDF • 18 pages', tone: 'red', icon: 'pdf' },
];

/* Notification frame: ALL 4 / ALERTS 2 / REMINDERS 2 / UPDATES 0. */
export const NOTIFICATIONS = [
  {
    id: 'attendance',
    type: 'ALERTS',
    title: 'ATTENDANCE WARNING',
    time: '10 min ago',
    text: 'Your attendance is below 75% in Mathematics. Maintain at least 75% to avoid penalties.',
    action: 'VIEW SUBJECT',
    target: 'subjects',
    tone: 'red',
    icon: 'alert',
  },
  {
    id: 'assignment',
    type: 'REMINDERS',
    title: 'ASSIGNMENT DUE TOMORROW',
    time: '1 hour ago',
    text: "Mathematics assignment 'Quadratic Equations' is due tomorrow. Make sure to submit on time.",
    action: 'OPEN QUESTS',
    target: 'quests',
    tone: 'amber',
    icon: 'bell',
  },
  {
    id: 'exam',
    type: 'ALERTS',
    title: 'EXAM IN 3 DAYS',
    time: '3 hours ago',
    text: 'Mid Sem Exam Mathematics is scheduled for Monday at 09:00 AM in Hall B-12. Raise your stats before the gate opens.',
    action: 'VIEW EXAM',
    target: 'exams',
    tone: 'red',
    icon: 'alert',
  },
  {
    id: 'revision',
    type: 'REMINDERS',
    title: 'REVISE YOUR NOTES',
    time: '5 hours ago',
    text: 'You have not revised History Chapter 05 this week. Spend 20 minutes today to keep your streak alive.',
    action: 'OPEN INVENTORY',
    target: 'inventory',
    tone: 'amber',
    icon: 'bell',
  },
];

/* Dashboard chart: growth in XP, max 10K, last point 6450 XP on JUNE 10. */
export const CHART_DATA = {
  WEEKLY: [1650, 3200, 2800, 4500, 5200, 5900, 6450],
  MONTHLY: [900, 1650, 2400, 3100, 2800, 3700, 4400, 5100, 5800, 6450],
  SEMESTER: [400, 700, 1100, 1500, 2100, 2600, 3100, 3600, 4300, 5000, 5700, 6450],
};

export const CHART_LABELS = {
  WEEKLY: ['APR 29', 'MAY 6', 'MAY 13', 'MAY 20', 'MAY 27', 'JUN 3', 'JUN 10'],
  MONTHLY: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8', 'W9', 'W10'],
  SEMESTER: ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'],
};

export const CHART_LAST = {
  WEEKLY: ['6450 XP', 'JUNE 10'],
  MONTHLY: ['6450 XP', 'WEEK 10'],
  SEMESTER: ['6450 XP', 'DECEMBER'],
};

/* Attendance frame: This Week = MON/TUE/WED/FRI present, THU today, SAT absent. */
export const ATTENDANCE_DAYS = [
  { day: 'MON', status: 'present' },
  { day: 'TUE', status: 'present' },
  { day: 'WED', status: 'present' },
  { day: 'THU', status: 'today' },
  { day: 'FRI', status: 'present' },
  { day: 'SAT', status: 'absent' },
];

export const ATTENDANCE_CLASSES = { total: 120, attended: 109, missed: 11 };

/* Attendance History frame: 8 weeks, last week 91%. */
export const ATTENDANCE_HISTORY = [
  { label: 'W1', value: 70 },
  { label: 'W2', value: 80 },
  { label: 'W3', value: 82 },
  { label: 'W4', value: 78 },
  { label: 'W5', value: 70 },
  { label: 'W6', value: 76 },
  { label: 'W7', value: 72 },
  { label: 'W8', value: 91 },
];

export const FOCUS_TIPS = [
  { title: 'DEEP WORK', text: 'Study in 45-minute blocks with your phone face down.', icon: 'timer' },
  { title: 'ACTIVE RECALL', text: 'Close the notes and write what you remember.', icon: 'brain' },
  { title: 'SLEEP BUFF', text: '7+ hours of sleep boosts memory by up to 30%.', icon: 'moon' },
];
