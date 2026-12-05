import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:lucide_icons/lucide_icons.dart';
import '../core/theme/app_colors.dart';

class ProfileScreen extends ConsumerWidget {
  const ProfileScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    return Scaffold(
      backgroundColor: AppColors.background,
      body: SafeArea(
        child: ListView(
          padding: const EdgeInsets.all(16),
          children: [
            Text('DUAL-CORE PROFILE', style: Theme.of(context).textTheme.labelSmall?.copyWith(color: AppColors.accentOrange)),
            const SizedBox(height: 2),
            Text('Account & Ecosystem', style: Theme.of(context).textTheme.displayMedium),
            const SizedBox(height: 16),

            // Profile Card
            Container(
              padding: const EdgeInsets.all(20),
              decoration: BoxDecoration(
                color: AppColors.surface,
                borderRadius: BorderRadius.circular(24),
                border: Border.all(color: AppColors.border),
              ),
              child: Column(
                children: [
                  const CircleAvatar(
                    radius: 36,
                    backgroundColor: AppColors.surfaceElevated,
                    child: Icon(LucideIcons.user, size: 36, color: AppColors.accentOrange),
                  ),
                  const SizedBox(height: 12),
                  Text('Youssef Mahmoud', style: Theme.of(context).textTheme.titleLarge),
                  const SizedBox(height: 2),
                  const Text('Computer Science Senior • Founder @ Elmajiku AI', style: TextStyle(fontSize: 11, color: AppColors.textMuted)),
                  const SizedBox(height: 16),
                  Row(
                    children: [
                      Expanded(
                        child: Container(
                          padding: const EdgeInsets.all(12),
                          decoration: BoxDecoration(
                            color: Colors.white.withOpacity(0.02),
                            borderRadius: BorderRadius.circular(16),
                            border: Border.all(color: AppColors.border),
                          ),
                          child: Column(
                            children: [
                              Text('GPA', style: Theme.of(context).textTheme.labelSmall),
                              const SizedBox(height: 4),
                              const Text('3.92', style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold, color: AppColors.textPrimary)),
                            ],
                          ),
                        ),
                      ),
                      const SizedBox(width: 8),
                      Expanded(
                        child: Container(
                          padding: const EdgeInsets.all(12),
                          decoration: BoxDecoration(
                            color: Colors.white.withOpacity(0.02),
                            borderRadius: BorderRadius.circular(16),
                            border: Border.all(color: AppColors.border),
                          ),
                          child: Column(
                            children: [
                              Text('VOLUME', style: Theme.of(context).textTheme.labelSmall),
                              const SizedBox(height: 4),
                              const Text('\$125k+', style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold, color: AppColors.textPrimary)),
                            ],
                          ),
                        ),
                      ),
                    ],
                  ),
                ],
              ),
            ),
            const SizedBox(height: 20),

            Text('Connected Systems', style: Theme.of(context).textTheme.titleLarge),
            const SizedBox(height: 10),

            _buildSettingTile(LucideIcons.cloud, 'Google Drive Sync', 'Lectures & Capstone Docs', 'Connected'),
            _buildSettingTile(LucideIcons.sparkles, 'Gemini 2.5 Flash', 'Autonomous OCR & Synthesis', 'Active'),
            _buildSettingTile(LucideIcons.database, 'Cloud Firestore', 'Real-time multi-device sync', 'Online'),
          ],
        ),
      ),
    );
  }

  Widget _buildSettingTile(IconData icon, String title, String subtitle, String status) {
    return Container(
      margin: const EdgeInsets.only(bottom: 10),
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(
        color: AppColors.surface,
        borderRadius: BorderRadius.circular(20),
        border: Border.all(color: AppColors.border),
      ),
      child: Row(
        children: [
          Icon(icon, size: 20, color: AppColors.accentOrange),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(title, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 12, color: AppColors.textPrimary)),
                Text(subtitle, style: const TextStyle(fontSize: 10, color: AppColors.textMuted)),
              ],
            ),
          ),
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
            decoration: BoxDecoration(
              color: AppColors.accentEmerald.withOpacity(0.1),
              borderRadius: BorderRadius.circular(8),
            ),
            child: Text(status, style: const TextStyle(fontSize: 10, fontWeight: FontWeight.bold, color: AppColors.accentEmerald)),
          ),
        ],
      ),
    );
  }
}
