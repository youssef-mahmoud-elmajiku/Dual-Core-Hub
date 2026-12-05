import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:lucide_icons/lucide_icons.dart';
import '../core/theme/app_colors.dart';
import '../providers/app_state_provider.dart';
import 'daily_hub_screen.dart';
import 'academic_hub_screen.dart';
import 'agency_dashboard_screen.dart';
import 'scheduler_screen.dart';
import 'profile_screen.dart';

class MainShell extends ConsumerWidget {
  const MainShell({super.key});

  final List<Widget> _screens = const [
    DailyHubScreen(),
    AcademicHubScreen(),
    AgencyDashboardScreen(),
    SchedulerScreen(),
    ProfileScreen(),
  ];

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final state = ref.watch(appStateProvider);

    return Scaffold(
      backgroundColor: AppColors.background,
      body: IndexedStack(
        index: state.activeNavIndex,
        children: _screens,
      ),
      bottomNavigationBar: Container(
        decoration: const BoxDecoration(
          color: AppColors.surface,
          border: Border(
            top: BorderSide(color: AppColors.border, width: 1),
          ),
        ),
        child: SafeArea(
          top: false,
          child: Padding(
            padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 6),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.spaceAround,
              children: [
                _buildNavItem(ref, 0, LucideIcons.layoutGrid, 'Daily', state.activeNavIndex == 0),
                _buildNavItem(ref, 1, LucideIcons.graduationCap, 'Academic', state.activeNavIndex == 1),
                _buildNavItem(ref, 2, LucideIcons.briefcase, 'Agency', state.activeNavIndex == 2),
                _buildNavItem(ref, 3, LucideIcons.calendar, 'Schedule', state.activeNavIndex == 3),
                _buildNavItem(ref, 4, LucideIcons.user, 'Profile', state.activeNavIndex == 4),
              ],
            ),
          ),
        ),
      ),
    );
  }

  Widget _buildNavItem(WidgetRef ref, int index, IconData icon, String label, bool isSelected) {
    return InkWell(
      onTap: () => ref.read(appStateProvider.notifier).setNavIndex(index),
      borderRadius: BorderRadius.circular(16),
      child: AnimatedContainer(
        duration: const Duration(milliseconds: 200),
        padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 8),
        decoration: BoxDecoration(
          color: isSelected ? AppColors.accentOrange.withOpacity(0.15) : Colors.transparent,
          borderRadius: BorderRadius.circular(16),
          border: isSelected
              ? Border.all(color: AppColors.accentOrange.withOpacity(0.3), width: 1)
              : null,
        ),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Icon(
              icon,
              size: 20,
              color: isSelected ? AppColors.accentOrange : AppColors.textMuted,
            ),
            const SizedBox(height: 4),
            Text(
              label,
              style: TextStyle(
                fontSize: 10,
                fontWeight: isSelected ? FontWeight.w600 : FontWeight.w400,
                color: isSelected ? AppColors.accentOrange : AppColors.textMuted,
              ),
            ),
          ],
        ),
      ),
    );
  }
}
