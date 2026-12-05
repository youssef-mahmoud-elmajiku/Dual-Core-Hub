import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:lucide_icons/lucide_icons.dart';
import '../core/theme/app_colors.dart';
import '../models/schedule_event_model.dart';
import '../providers/app_state_provider.dart';

class SchedulerScreen extends ConsumerWidget {
  const SchedulerScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final state = ref.watch(appStateProvider);

    return Scaffold(
      backgroundColor: AppColors.background,
      body: SafeArea(
        child: ListView(
          padding: const EdgeInsets.all(16),
          children: [
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text('DUAL-STREAM TIMETABLE', style: Theme.of(context).textTheme.labelSmall?.copyWith(color: AppColors.accentOrange)),
                    const SizedBox(height: 2),
                    Text('Smart Scheduler', style: Theme.of(context).textTheme.displayMedium),
                  ],
                ),
                IconButton(
                  icon: const Icon(LucideIcons.plus, color: AppColors.accentOrange),
                  onPressed: () {},
                ),
              ],
            ),
            const SizedBox(height: 16),

            // Events List
            ...state.events.map((event) {
              final isAcademic = event.category == EventCategory.academic;
              return Container(
                margin: const EdgeInsets.only(bottom: 12),
                padding: const EdgeInsets.all(16),
                decoration: BoxDecoration(
                  color: AppColors.surface,
                  borderRadius: BorderRadius.circular(24),
                  border: Border.all(
                    color: event.hasConflict ? AppColors.accentAmber : AppColors.border,
                    width: event.hasConflict ? 1.5 : 1,
                  ),
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Container(
                          padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                          decoration: BoxDecoration(
                            color: isAcademic
                                ? AppColors.accentOrange.withOpacity(0.15)
                                : Colors.white.withOpacity(0.05),
                            borderRadius: BorderRadius.circular(8),
                          ),
                          child: Text(
                            isAcademic ? 'ACADEMIC' : 'AGENCY',
                            style: TextStyle(
                              fontSize: 9,
                              fontWeight: FontWeight.bold,
                              fontFamily: 'monospace',
                              color: isAcademic ? AppColors.accentOrange : AppColors.textPrimary,
                            ),
                          ),
                        ),
                        if (event.hasConflict)
                          Container(
                            padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                            decoration: BoxDecoration(
                              color: AppColors.accentAmber.withOpacity(0.2),
                              borderRadius: BorderRadius.circular(8),
                            ),
                            child: const Text(
                              'OVERLAP CONFLICT',
                              style: TextStyle(fontSize: 9, fontWeight: FontWeight.bold, color: AppColors.accentAmber),
                            ),
                          ),
                      ],
                    ),
                    const SizedBox(height: 8),
                    Text(event.title, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 13, color: AppColors.textPrimary)),
                    const SizedBox(height: 4),
                    Row(
                      children: [
                        const Icon(LucideIcons.clock, size: 12, color: AppColors.accentOrange),
                        const SizedBox(width: 4),
                        Text('${event.startTime} - ${event.endTime}', style: const TextStyle(fontSize: 11, color: AppColors.textMuted)),
                        if (event.location != null) ...[
                          const SizedBox(width: 12),
                          const Icon(LucideIcons.mapPin, size: 12, color: AppColors.textMuted),
                          const SizedBox(width: 4),
                          Text(event.location!, style: const TextStyle(fontSize: 11, color: AppColors.textMuted)),
                        ],
                      ],
                    ),
                  ],
                ),
              );
            }).toList(),
          ],
        ),
      ),
    );
  }
}
