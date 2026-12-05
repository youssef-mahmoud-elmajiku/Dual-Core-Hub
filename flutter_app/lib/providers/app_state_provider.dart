import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../models/course_model.dart';
import '../models/meeting_model.dart';
import '../models/schedule_event_model.dart';
import '../models/flashcard_model.dart';

class DualCoreState {
  final int activeNavIndex;
  final ThemeMode themeMode;
  final Locale locale;
  final List<ScheduleEvent> events;
  final List<Course> courses;
  final List<ClientMeeting> meetings;
  final List<FlashcardDeck> decks;
  final bool conflictShieldEnabled;
  final int deepWorkMinutesLeft;
  final bool isTimerRunning;

  const DualCoreState({
    required this.activeNavIndex,
    this.themeMode = ThemeMode.dark,
    this.locale = const Locale('ar'),
    required this.events,
    required this.courses,
    required this.meetings,
    required this.decks,
    required this.conflictShieldEnabled,
    this.deepWorkMinutesLeft = 25,
    this.isTimerRunning = false,
  });

  DualCoreState copyWith({
    int? activeNavIndex,
    ThemeMode? themeMode,
    Locale? locale,
    List<ScheduleEvent>? events,
    List<Course>? courses,
    List<ClientMeeting>? meetings,
    List<FlashcardDeck>? decks,
    bool? conflictShieldEnabled,
    int? deepWorkMinutesLeft,
    bool? isTimerRunning,
  }) {
    return DualCoreState(
      activeNavIndex: activeNavIndex ?? this.activeNavIndex,
      themeMode: themeMode ?? this.themeMode,
      locale: locale ?? this.locale,
      events: events ?? this.events,
      courses: courses ?? this.courses,
      meetings: meetings ?? this.meetings,
      decks: decks ?? this.decks,
      conflictShieldEnabled: conflictShieldEnabled ?? this.conflictShieldEnabled,
      deepWorkMinutesLeft: deepWorkMinutesLeft ?? this.deepWorkMinutesLeft,
      isTimerRunning: isTimerRunning ?? this.isTimerRunning,
    );
  }
}

class DualCoreNotifier extends StateNotifier<DualCoreState> {
  DualCoreNotifier()
      : super(DualCoreState(
          activeNavIndex: 0,
          themeMode: ThemeMode.dark,
          locale: const Locale('ar'),
          conflictShieldEnabled: true,
          events: const [
            ScheduleEvent(
              id: 'ev-1',
              title: 'Client Pitch: InnovateCorp',
              startTime: '11:00 AM',
              endTime: '12:00 PM',
              category: EventCategory.agency,
              location: 'Zoom Audio/Video',
              hasConflict: true,
            ),
            ScheduleEvent(
              id: 'ev-2',
              title: 'CS301: Advanced AI Algorithms',
              startTime: '11:00 AM',
              endTime: '12:30 PM',
              category: EventCategory.academic,
              location: 'Hall B',
              hasConflict: true,
            ),
            ScheduleEvent(
              id: 'ev-3',
              title: 'Weekly Retainer Check-in: TechFlow',
              startTime: '03:00 PM',
              endTime: '03:45 PM',
              category: EventCategory.agency,
              location: 'Google Meet',
            ),
          ],
          courses: const [
            Course(
              id: 'c-1',
              code: 'CS301',
              name: 'Advanced AI & Machine Learning',
              instructor: 'Dr. Sarah Mitchell',
              attendanceAttended: 12,
              attendanceTotal: 14,
              currentGradeStatus: 'A (94%)',
            ),
            Course(
              id: 'c-2',
              code: 'CS402',
              name: 'Distributed Cloud Systems',
              instructor: 'Prof. Harrison',
              attendanceAttended: 10,
              attendanceTotal: 12,
              currentGradeStatus: 'A- (89%)',
            ),
          ],
          meetings: const [
            ClientMeeting(
              id: 'm-1',
              clientName: 'Sarah Jenkins',
              projectName: 'Acme SaaS AI Revamp',
              timeString: '11:00 AM',
              meetingType: 'Product Discovery',
              keyNotes: [
                'Requires Gemini Multimodal integration',
                'Timeline: 4 weeks',
                'Budget: \$8,500'
              ],
            ),
          ],
          decks: const [
            FlashcardDeck(
              id: 'deck-ai',
              title: 'Transformer Architecture & Attention',
              subject: 'CS301',
              masteryScore: 82,
              cards: [
                Flashcard(
                  id: 'fc-1',
                  question: 'What is the mathematical formulation of Self-Attention?',
                  answer: 'Attention(Q, K, V) = softmax((Q * K^T) / sqrt(d_k)) * V',
                  aiInsight: 'Frequently tested in Midterm & Final proofs.',
                ),
                Flashcard(
                  id: 'fc-2',
                  question: 'Explain the role of Positional Encodings in Transformer architectures.',
                  answer: 'Since Transformer attention is permutation-invariant, positional encodings inject relative/absolute sequence order information.',
                  aiInsight: 'Connects with Lecture 5 token embeddings.',
                ),
              ],
            ),
          ],
        ));

  void setNavIndex(int index) {
    state = state.copyWith(activeNavIndex: index);
  }

  void toggleTheme() {
    state = state.copyWith(
      themeMode: state.themeMode == ThemeMode.dark ? ThemeMode.light : ThemeMode.dark,
    );
  }

  void setThemeMode(ThemeMode mode) {
    state = state.copyWith(themeMode: mode);
  }

  void toggleLanguage() {
    state = state.copyWith(
      locale: state.locale.languageCode == 'ar' ? const Locale('en') : const Locale('ar'),
    );
  }

  void setLocale(Locale loc) {
    state = state.copyWith(locale: loc);
  }

  void markAttendance(String courseId) {
    final updated = state.courses.map((c) {
      if (c.id == courseId) {
        return c.copyWith(attendanceAttended: c.attendanceAttended + 1);
      }
      return c;
    }).toList();
    state = state.copyWith(courses: updated);
  }

  void resolveConflict(String eventId, String strategy) {
    final updated = state.events.map((e) {
      if (e.id == eventId || e.id == 'ev-2') {
        return e.copyWith(hasConflict: false);
      }
      return e;
    }).toList();
    state = state.copyWith(events: updated);
  }

  void toggleTimer() {
    state = state.copyWith(isTimerRunning: !state.isTimerRunning);
  }
}

final appStateProvider = StateNotifierProvider<DualCoreNotifier, DualCoreState>(
  (ref) => DualCoreNotifier(),
);
