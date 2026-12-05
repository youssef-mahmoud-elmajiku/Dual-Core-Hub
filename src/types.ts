export type ScreenId =
  | "daily_hub"
  | "analytics"
  | "smart_summary"
  | "scanner"
  | "academic_hub"
  | "flashcards_home"
  | "flashcard_session"
  | "agency_dashboard"
  | "client_meetings"
  | "deep_work_timer"
  | "scheduler"
  | "graduation_project"
  | "attendance_tracker"
  | "conflict_settings"
  | "profile_settings";

export type AppTheme = "light" | "dark" | "code";
export type AppLanguage = "en" | "ar";

export interface KeyConcept {
  id: string;
  name: string;
  linkedLecture: string;
  importance: "high" | "medium" | "low";
}

export interface ExamQuestion {
  id: string;
  question: string;
  modelAnswer: string;
}

export interface Flashcard {
  id: string;
  deckId: string;
  question: string;
  answer: string;
  aiInsight?: string;
  difficulty?: "again" | "hard" | "good" | "easy";
  lastReviewed?: string;
  timesReviewed?: number;
}

export interface Deck {
  id: string;
  title: string;
  category: "Computer Science" | "Biology" | "Art History" | "History" | "Languages" | "Chemistry" | "General";
  cardCount: number;
  masteryScore: number;
  icon: string;
  isAiRecommended?: boolean;
  reason?: string;
  cards: Flashcard[];
}

export interface Course {
  id: string;
  code: string;
  name: string;
  instructor: string;
  totalLectures: number;
  completedLectures: number;
  attendanceAttended: number;
  attendanceTotal: number;
  warningThreshold: number;
  currentGradeStatus: string;
  currentLecture: {
    number: number;
    title: string;
    date: string;
    summary: string;
    actionChecklist: { id: string; text: string; done: boolean }[];
    cumulativeNote: {
      todayConcept: string;
      todayDesc: string;
      linkedConcept: string;
      linkedDesc: string;
    };
  };
}

export interface AgencyTask {
  id: string;
  title: string;
  project: string;
  priority: "High" | "Medium" | "Low";
  completed: boolean;
  dueDate?: string;
}

export interface ClientMeeting {
  id: string;
  clientName: string;
  projectName: string;
  meetingType: string;
  timeString: string;
  date: string;
  zoomUrl?: string;
  isRecording?: boolean;
  transcript?: string;
  extractedTasks?: AgencyTask[];
}

export interface Invoice {
  id: string;
  clientName: string;
  serviceDescription: string;
  amount: number;
  status: "PAID" | "PENDING" | "SENT" | "OVERDUE";
  date: string;
  dueDate: string;
}

export interface ScheduleEvent {
  id: string;
  title: string;
  category: "academic" | "agency";
  location?: string;
  startTime: string; // e.g. "10:00"
  endTime: string;   // e.g. "11:30"
  date: string;      // "2023-10-25"
  dayOfWeek: number; // 0=Sun, 1=Mon, ..., 6=Sat
  hasConflict?: boolean;
  conflictWithId?: string;
  color: string;
}

export interface Milestone {
  id: string;
  title: string;
  status: "Completed" | "In Progress" | "Pending";
  dateStr: string;
  assignees: { name: string; avatar: string }[];
}

export interface UserProfile {
  name: string;
  academicYear: string;
  academicMajor: string;
  agencyRole: string;
  agencyName: string;
  gpa: number;
  avatarUrl: string;
  driveConnected: boolean;
  geminiConnected: boolean;
  calendarSync: boolean;
  biometricLock: boolean;
  lastBackup: string;
}

export interface NotificationSettings {
  smartConflictShield: boolean;
  priorityContext: "Academic" | "Agency";
  conflictAlertStyle: "Immediate Popup" | "Daily Briefing";
  academicAlerts: {
    lectures: boolean;
    exams: boolean;
    flashcards: boolean;
  };
  agencyAlerts: {
    meetings: boolean;
    deadlines: boolean;
    paymentDue: boolean;
  };
}
