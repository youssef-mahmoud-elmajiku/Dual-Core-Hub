import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:percent_indicator/circular_percent_indicator.dart';
import '../core/theme/app_colors.dart';
import '../providers/app_state_provider.dart';

class DeepWorkTimerScreen extends ConsumerWidget {
  const DeepWorkTimerScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final state = ref.watch(appStateProvider);

    return Scaffold(
      backgroundColor: AppColors.background,
      appBar: AppBar(
        backgroundColor: AppColors.background,
        elevation: 0,
        leading: IconButton(
          icon: const Icon(LucideIcons.chevronLeft, color: AppColors.textPrimary),
          onPressed: () => Navigator.pop(context),
        ),
        title: const Text('Deep Work Session', style: TextStyle(fontSize: 14, fontStyle: FontStyle.italic)),
      ),
      body: Center(
        child: Padding(
          padding: const EdgeInsets.all(24),
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              CircularPercentIndicator(
                radius: 120,
                lineWidth: 10,
                percent: 0.75,
                progressColor: AppColors.accentOrange,
                backgroundColor: Colors.white10,
                circularStrokeCap: CircularStrokeCap.round,
                center: Column(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    const Text('25:00', style: TextStyle(fontSize: 42, fontWeight: FontWeight.w300, color: AppColors.textPrimary)),
                    const SizedBox(height: 4),
                    Text(state.isTimerRunning ? 'FOCUSING' : 'READY', style: const TextStyle(fontSize: 10, letterSpacing: 2, color: AppColors.accentOrange)),
                  ],
                ),
              ),
              const SizedBox(height: 36),
              Row(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  ElevatedButton.icon(
                    style: ElevatedButton.styleFrom(
                      backgroundColor: state.isTimerRunning ? AppColors.accentRose : AppColors.accentOrange,
                      foregroundColor: Colors.black,
                      padding: const EdgeInsets.symmetric(horizontal: 28, vertical: 14),
                      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
                    ),
                    onPressed: () {
                      ref.read(appStateProvider.notifier).toggleTimer();
                    },
                    icon: Icon(state.isTimerRunning ? LucideIcons.pause : LucideIcons.play, size: 18),
                    label: Text(state.isTimerRunning ? 'Pause Session' : 'Start Focus', style: const TextStyle(fontWeight: FontWeight.bold)),
                  ),
                ],
              ),
            ],
          ),
        ),
      ),
    );
  }
}
