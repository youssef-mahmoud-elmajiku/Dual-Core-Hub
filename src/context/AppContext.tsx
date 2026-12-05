import React, { createContext, useContext, useState, useEffect } from "react";
import {
  AgencyTask,
  AppLanguage,
  AppTheme,
  ClientMeeting,
  Course,
  Deck,
  Flashcard,
  Invoice,
  Milestone,
  NotificationSettings,
  ScheduleEvent,
  ScreenId,
  UserProfile,
} from "../types";
import { translations, Translations } from "../i18n/translations";
import {
  initialAgencyTasks,
  initialCourses,
  initialDecks,
  initialInvoices,
  initialMeetings,
  initialMilestones,
  initialNotificationSettings,
  initialProfile,
  initialScheduleEvents,
} from "../data/initialData";

interface ToastAlert {
  id: string;
  title: string;
  message: string;
  type?: "info" | "warning" | "success" | "conflict";
}

interface AppContextType {
  currentScreen: ScreenId;
  screenHistory: ScreenId[];
  navigateTo: (screen: ScreenId) => void;
  goBack: () => void;
  theme: AppTheme;
  setTheme: (theme: AppTheme) => void;
  language: AppLanguage;
  setLanguage: (lang: AppLanguage) => void;
  t: Translations;
  isFrameMode: boolean;
  setIsFrameMode: (val: boolean) => void;
  courses: Course[];
  decks: Deck[];
  invoices: Invoice[];
  scheduleEvents: ScheduleEvent[];
  tasks: AgencyTask[];
  meetings: ClientMeeting[];
  milestones: Milestone[];
  profile: UserProfile;
  settings: NotificationSettings;
  activeCourseId: string;
  setActiveCourseId: (id: string) => void;
  activeDeckId: string;
  setActiveDeckId: (id: string) => void;
  dailyGoalReviewed: number;
  dailyGoalTarget: number;
  toasts: ToastAlert[];
  showToast: (title: string, message: string, type?: "info" | "warning" | "success" | "conflict") => void;
  dismissToast: (id: string) => void;
  markAttendance: (courseId: string) => void;
  toggleTask: (taskId: string) => void;
  addTask: (task: Omit<AgencyTask, "id">) => void;
  addInvoice: (invoice: Omit<Invoice, "id">) => void;
  resolveConflict: (eventId: string, strategy: "reschedule_agency" | "async_lecture" | "split") => void;
  updateSettings: (newSettings: Partial<NotificationSettings>) => void;
  reviewFlashcard: (deckId: string, cardId: string, rating: "again" | "hard" | "good" | "easy") => void;
  addDeck: (newDeck: Deck) => void;
  updateMilestone: (id: string, status: "Completed" | "In Progress" | "Pending") => void;
  addMilestoneTask: (text: string) => void;
  milestoneTasks: { id: string; text: string; done: boolean }[];
  toggleMilestoneTask: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentScreen, setCurrentScreen] = useState<ScreenId>("daily_hub");
  const [screenHistory, setScreenHistory] = useState<ScreenId[]>(["daily_hub"]);
  const [theme, setThemeState] = useState<AppTheme>(() => {
    const saved = localStorage.getItem("dual_core_theme");
    return (saved as AppTheme) || "dark";
  });
  const [language, setLanguageState] = useState<AppLanguage>(() => {
    const saved = localStorage.getItem("dual_core_language");
    return (saved as AppLanguage) || "ar";
  });
  const [isFrameMode, setIsFrameMode] = useState<boolean>(true);

  const [courses, setCourses] = useState<Course[]>(() => {
    const saved = localStorage.getItem("dual_core_courses");
    return saved ? JSON.parse(saved) : initialCourses;
  });

  const [decks, setDecks] = useState<Deck[]>(() => {
    const saved = localStorage.getItem("dual_core_decks");
    return saved ? JSON.parse(saved) : initialDecks;
  });

  const [invoices, setInvoices] = useState<Invoice[]>(() => {
    const saved = localStorage.getItem("dual_core_invoices");
    return saved ? JSON.parse(saved) : initialInvoices;
  });

  const [scheduleEvents, setScheduleEvents] = useState<ScheduleEvent[]>(() => {
    const saved = localStorage.getItem("dual_core_events");
    return saved ? JSON.parse(saved) : initialScheduleEvents;
  });

  const [tasks, setTasks] = useState<AgencyTask[]>(() => {
    const saved = localStorage.getItem("dual_core_tasks");
    return saved ? JSON.parse(saved) : initialAgencyTasks;
  });

  const [meetings, setMeetings] = useState<ClientMeeting[]>(() => {
    const saved = localStorage.getItem("dual_core_meetings");
    return saved ? JSON.parse(saved) : initialMeetings;
  });

  const [milestones, setMilestones] = useState<Milestone[]>(() => {
    const saved = localStorage.getItem("dual_core_milestones");
    return saved ? JSON.parse(saved) : initialMilestones;
  });

  const [profile] = useState<UserProfile>(initialProfile);
  const [settings, setSettings] = useState<NotificationSettings>(initialNotificationSettings);
  const [activeCourseId, setActiveCourseId] = useState<string>("cs-101");
  const [activeDeckId, setActiveDeckId] = useState<string>("deck-cs");
  const [dailyGoalReviewed, setDailyGoalReviewed] = useState<number>(85);
  const [dailyGoalTarget] = useState<number>(120);
  const [toasts, setToasts] = useState<ToastAlert[]>([]);

  const [milestoneTasks, setMilestoneTasks] = useState<{ id: string; text: string; done: boolean }[]>([
    { id: "mt-1", text: "Prepare MVP demo presentation", done: false },
    { id: "mt-2", text: "Update literature review", done: false },
    { id: "mt-3", text: "Analyze research data", done: false },
  ]);

  useEffect(() => {
    localStorage.setItem("dual_core_theme", theme);
    const root = document.documentElement;
    if (theme === "dark" || theme === "code") {
      root.classList.add("dark");
      root.classList.remove("light");
    } else {
      root.classList.remove("dark");
      root.classList.add("light");
    }
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("dual_core_language", language);
    const root = document.documentElement;
    root.setAttribute("lang", language);
    root.setAttribute("dir", language === "ar" ? "rtl" : "ltr");
  }, [language]);

  const setLanguage = (newLang: AppLanguage) => {
    setLanguageState(newLang);
  };

  const t = translations[language] || translations.en;

  useEffect(() => {
    localStorage.setItem("dual_core_courses", JSON.stringify(courses));
  }, [courses]);

  useEffect(() => {
    localStorage.setItem("dual_core_decks", JSON.stringify(decks));
  }, [decks]);

  useEffect(() => {
    localStorage.setItem("dual_core_invoices", JSON.stringify(invoices));
  }, [invoices]);

  useEffect(() => {
    localStorage.setItem("dual_core_tasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem("dual_core_events", JSON.stringify(scheduleEvents));
  }, [scheduleEvents]);

  const setTheme = (newTheme: AppTheme) => {
    setThemeState(newTheme);
  };

  const navigateTo = (screen: ScreenId) => {
    if (screen === currentScreen) return;
    setScreenHistory((prev) => [...prev, screen]);
    setCurrentScreen(screen);
  };

  const goBack = () => {
    if (screenHistory.length > 1) {
      const newHistory = [...screenHistory];
      newHistory.pop();
      const prevScreen = newHistory[newHistory.length - 1];
      setScreenHistory(newHistory);
      setCurrentScreen(prevScreen);
    } else {
      setCurrentScreen("daily_hub");
    }
  };

  const showToast = (title: string, message: string, type: ToastAlert["type"] = "info") => {
    const id = "t_" + Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      dismissToast(id);
    }, 4500);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const markAttendance = (courseId: string) => {
    setCourses((prev) =>
      prev.map((c) => {
        if (c.id === courseId) {
          const newAttended = Math.min(c.totalLectures, c.attendanceAttended + 1);
          return {
            ...c,
            attendanceAttended: newAttended,
          };
        }
        return c;
      })
    );
    showToast("Attendance Recorded", "Today's lecture attendance marked successfully!", "success");
  };

  const toggleTask = (taskId: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, completed: !t.completed } : t))
    );
  };

  const addTask = (task: Omit<AgencyTask, "id">) => {
    const newTask: AgencyTask = {
      ...task,
      id: "task-" + Date.now(),
    };
    setTasks((prev) => [newTask, ...prev]);
    showToast("Task Added", `"${task.title}" added to Agency Board`, "success");
  };

  const addInvoice = (invoice: Omit<Invoice, "id">) => {
    const newInv: Invoice = {
      ...invoice,
      id: "inv-" + Date.now(),
    };
    setInvoices((prev) => [newInv, ...prev]);
    showToast("Invoice Created", `Invoice for ${invoice.clientName} generated ($${invoice.amount})`, "success");
  };

  const resolveConflict = (eventId: string, strategy: "reschedule_agency" | "async_lecture" | "split") => {
    setScheduleEvents((prev) =>
      prev.map((ev) => {
        if (ev.id === eventId || ev.id === "ev-2") {
          if (strategy === "reschedule_agency") {
            if (ev.id === "ev-2") {
              return {
                ...ev,
                startTime: "13:00",
                endTime: "14:00",
                hasConflict: false,
                conflictWithId: undefined,
              };
            }
            return { ...ev, hasConflict: false, conflictWithId: undefined };
          }
          return { ...ev, hasConflict: false, conflictWithId: undefined };
        }
        return ev;
      })
    );
    showToast("Conflict Resolved", "Calendar updated successfully with zero overlapping slots.", "success");
  };

  const updateSettings = (newSettings: Partial<NotificationSettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
  };

  const reviewFlashcard = (deckId: string, cardId: string, rating: "again" | "hard" | "good" | "easy") => {
    setDecks((prev) =>
      prev.map((deck) => {
        if (deck.id === deckId) {
          const updatedCards = deck.cards.map((card) =>
            card.id === cardId
              ? {
                  ...card,
                  difficulty: rating,
                  lastReviewed: new Date().toISOString(),
                  timesReviewed: (card.timesReviewed || 0) + 1,
                }
              : card
          );
          const scoreDelta = rating === "easy" ? 4 : rating === "good" ? 2 : rating === "hard" ? 0 : -2;
          return {
            ...deck,
            cards: updatedCards,
            masteryScore: Math.min(100, Math.max(0, deck.masteryScore + scoreDelta)),
          };
        }
        return deck;
      })
    );
    setDailyGoalReviewed((prev) => prev + 1);
  };

  const addDeck = (newDeck: Deck) => {
    setDecks((prev) => [newDeck, ...prev]);
    showToast("Deck Created", `Deck "${newDeck.title}" added to your library`, "success");
  };

  const updateMilestone = (id: string, status: "Completed" | "In Progress" | "Pending") => {
    setMilestones((prev) =>
      prev.map((m) => (m.id === id ? { ...m, status } : m))
    );
  };

  const addMilestoneTask = (text: string) => {
    setMilestoneTasks((prev) => [...prev, { id: "mt-" + Date.now(), text, done: false }]);
  };

  const toggleMilestoneTask = (id: string) => {
    setMilestoneTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  return (
    <AppContext.Provider
      value={{
        currentScreen,
        screenHistory,
        navigateTo,
        goBack,
        theme,
        setTheme,
        language,
        setLanguage,
        t,
        isFrameMode,
        setIsFrameMode,
        courses,
        decks,
        invoices,
        scheduleEvents,
        tasks,
        meetings,
        milestones,
        profile,
        settings,
        activeCourseId,
        setActiveCourseId,
        activeDeckId,
        setActiveDeckId,
        dailyGoalReviewed,
        dailyGoalTarget,
        toasts,
        showToast,
        dismissToast,
        markAttendance,
        toggleTask,
        addTask,
        addInvoice,
        resolveConflict,
        updateSettings,
        reviewFlashcard,
        addDeck,
        updateMilestone,
        addMilestoneTask,
        milestoneTasks,
        toggleMilestoneTask,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};
