import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:lucide_icons/lucide_icons.dart';
import '../core/theme/app_colors.dart';
import '../providers/app_state_provider.dart';

class AgencyDashboardScreen extends ConsumerWidget {
  const AgencyDashboardScreen({super.key});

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
                    Text('ELMAJIKU AI STUDIOS', style: Theme.of(context).textTheme.labelSmall?.copyWith(color: AppColors.accentEmerald)),
                    const SizedBox(height: 2),
                    Text('Agency Dashboard', style: Theme.of(context).textTheme.displayMedium),
                  ],
                ),
                Container(
                  padding: const EdgeInsets.all(8),
                  decoration: BoxDecoration(
                    color: AppColors.surface,
                    shape: BoxShape.circle,
                    border: Border.all(color: AppColors.border),
                  ),
                  child: const Icon(LucideIcons.trendingUp, size: 18, color: AppColors.accentEmerald),
                ),
              ],
            ),
            const SizedBox(height: 16),

            // Revenue Card
            Container(
              padding: const EdgeInsets.all(20),
              decoration: BoxDecoration(
                color: AppColors.surface,
                borderRadius: BorderRadius.circular(24),
                border: Border.all(color: AppColors.border),
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text('MONTHLY RECURRING REVENUE (MRR)', style: Theme.of(context).textTheme.labelSmall),
                  const SizedBox(height: 6),
                  Text('\$14,250', style: Theme.of(context).textTheme.displayLarge?.copyWith(color: AppColors.textPrimary)),
                  const SizedBox(height: 4),
                  Row(
                    children: [
                      const Icon(LucideIcons.arrowUpRight, size: 14, color: AppColors.accentEmerald),
                      const SizedBox(width: 4),
                      Text('+24% vs last month', style: TextStyle(fontSize: 12, color: AppColors.accentEmerald, fontWeight: FontWeight.bold)),
                    ],
                  ),
                ],
              ),
            ),
            const SizedBox(height: 20),

            Text('Client Discovery & Zoom Notes', style: Theme.of(context).textTheme.titleLarge),
            const SizedBox(height: 10),

            ...state.meetings.map((meeting) {
              return Container(
                margin: const EdgeInsets.only(bottom: 12),
                padding: const EdgeInsets.all(16),
                decoration: BoxDecoration(
                  color: AppColors.surface,
                  borderRadius: BorderRadius.circular(24),
                  border: Border.all(color: AppColors.border),
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Text(meeting.company, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 13, color: AppColors.textPrimary)),
                        Container(
                          padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                          decoration: BoxDecoration(
                            color: AppColors.accentEmerald.withOpacity(0.1),
                            borderRadius: BorderRadius.circular(8),
                            border: Border.all(color: AppColors.accentEmerald.withOpacity(0.3)),
                          ),
                          child: Text('\$${meeting.contractValue.toInt()}', style: const TextStyle(fontSize: 11, fontWeight: FontWeight.bold, color: AppColors.accentEmerald)),
                        ),
                      ],
                    ),
                    const SizedBox(height: 4),
                    Text(meeting.clientName, style: const TextStyle(fontSize: 11, color: AppColors.textMuted)),
                    const SizedBox(height: 10),
                    const Text('AI Action Items:', style: TextStyle(fontSize: 10, fontWeight: FontWeight.bold, color: AppColors.accentOrange)),
                    const SizedBox(height: 4),
                    ...meeting.extractedActionItems.map(
                      (item) => Padding(
                        padding: const EdgeInsets.only(bottom: 4),
                        child: Row(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            const Text('• ', style: TextStyle(color: AppColors.accentOrange)),
                            Expanded(child: Text(item, style: const TextStyle(fontSize: 11, color: AppColors.textSecondary))),
                          ],
                        ),
                      ),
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
