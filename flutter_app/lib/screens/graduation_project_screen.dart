import 'package:flutter/material.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:percent_indicator/linear_percent_indicator.dart';
import '../core/theme/app_colors.dart';

class GraduationProjectScreen extends StatelessWidget {
  const GraduationProjectScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppColors.background,
      appBar: AppBar(
        backgroundColor: AppColors.background,
        elevation: 0,
        leading: IconButton(
          icon: const Icon(LucideIcons.chevronLeft, color: AppColors.textPrimary),
          onPressed: () => Navigator.pop(context),
        ),
        title: const Text('Capstone Graduation Project', style: TextStyle(fontSize: 14, fontStyle: FontStyle.italic)),
      ),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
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
                const Text('AI Multi-Agent Distributed Orchestrator', style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold, color: AppColors.textPrimary)),
                const SizedBox(height: 4),
                const Text('Supervisor: Prof. Alexander Vance • Target: First Class Honors', style: TextStyle(fontSize: 11, color: AppColors.textMuted)),
                const SizedBox(height: 16),
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    const Text('Progress Overview', style: TextStyle(fontSize: 11, color: AppColors.textSecondary)),
                    const Text('68%', style: TextStyle(fontSize: 12, fontWeight: FontWeight.bold, color: AppColors.accentEmerald)),
                  ],
                ),
                const SizedBox(height: 6),
                LinearPercentIndicator(
                  lineHeight: 6,
                  percent: 0.68,
                  progressColor: AppColors.accentEmerald,
                  backgroundColor: Colors.white10,
                  barRadius: const Radius.circular(8),
                  padding: EdgeInsets.zero,
                ),
              ],
            ),
          ),
          const SizedBox(height: 20),
          Text('Key Project Milestones', style: Theme.of(context).textTheme.titleLarge),
          const SizedBox(height: 10),
          _buildMilestone('Literature Review & Proposal', 'Approved (Grade: A)', true),
          _buildMilestone('Architecture & Data Pipeline', 'Completed & Tested', true),
          _buildMilestone('Model Evaluation & Benchmarking', 'In Progress (Due Nov 15)', false),
          _buildMilestone('Final Thesis & Defense Presentation', 'Upcoming (Dec 10)', false),
        ],
      ),
    );
  }

  Widget _buildMilestone(String title, String status, bool isDone) {
    return Container(
      margin: const EdgeInsets.only(bottom: 10),
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(
        color: AppColors.surface,
        borderRadius: BorderRadius.circular(18),
        border: Border.all(color: AppColors.border),
      ),
      child: Row(
        children: [
          Icon(
            isDone ? LucideIcons.checkCircle2 : LucideIcons.clock,
            size: 18,
            color: isDone ? AppColors.accentEmerald : AppColors.accentOrange,
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(title, style: const TextStyle(fontSize: 12, fontWeight: FontWeight.bold, color: AppColors.textPrimary)),
                Text(status, style: const TextStyle(fontSize: 10, color: AppColors.textMuted)),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
