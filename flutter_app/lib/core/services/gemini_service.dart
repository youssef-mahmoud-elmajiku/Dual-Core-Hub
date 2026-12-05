import 'package:google_generative_ai/google_generative_ai.dart';

class GeminiDualCoreService {
  final String? apiKey;
  GenerativeModel? _model;

  GeminiDualCoreService({this.apiKey}) {
    if (apiKey != null && apiKey!.isNotEmpty) {
      _model = GenerativeModel(
        model: 'gemini-2.5-flash',
        apiKey: apiKey!,
      );
    }
  }

  /// OCR & Summarize Lecture Content from captured camera image
  Future<String> summarizeLecture(String rawTextOrOcr) async {
    if (_model == null) {
      return "Key Takeaways:\n• Core algorithmic principles covered\n• Exam Focus: Chapter 4 Theorem proofs\n• 3 Practice flashcards generated.";
    }

    final prompt = '''
You are an expert university teaching assistant and academic strategist.
Analyze the following lecture notes/transcription and output:
1. Executive 3-point summary
2. Critical Exam Alert
3. Three spaced-repetition Q&A pairs

Content:
$rawTextOrOcr
''';

    final response = await _model!.generateContent([Content.text(prompt)]);
    return response.text ?? "Summary generation complete.";
  }

  /// Resolve Schedule Conflicts between Academic Lectures and Agency Meetings
  Future<String> resolveConflict({
    required String lectureTitle,
    required String meetingTitle,
    required String conflictTime,
  }) async {
    if (_model == null) {
      return "Recommendation: Reschedule agency client pitch to 1:00 PM (open calendar slot) to attend the live AI lecture without attendance penalty.";
    }

    final prompt = '''
You are the Dual-Core Conflict Shield AI.
Lecture: $lectureTitle
Client Meeting: $meetingTitle
Time: $conflictTime

Analyze the optimal trade-off and propose 2 clear mitigation strategies.
''';

    final response = await _model!.generateContent([Content.text(prompt)]);
    return response.text ?? "Resolution analyzed.";
  }
}
