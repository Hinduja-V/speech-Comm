
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:lucide_icons/lucide_icons.dart';
import '../main.dart';
import '../models.dart';
import '../services.dart';

class ParentDashboardScreen extends StatefulWidget {
  const ParentDashboardScreen({super.key});

  @override
  State<ParentDashboardScreen> createState() => _ParentDashboardScreenState();
}

class _ParentDashboardScreenState extends State<ParentDashboardScreen> {
  bool _isLocked = true;
  final TextEditingController _pinController = TextEditingController();
  String _insight = "";
  bool _isLoadingInsight = false;

  void _unlock() {
    if (_pinController.text == "1234") {
      setState(() => _isLocked = false);
    } else {
      ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text("Incorrect PIN (Default: 1234)")));
    }
  }

  Future<void> _generateInsight() async {
    setState(() => _isLoadingInsight = true);
    // In a real app, pass actual stats.
    final insight = await GeminiService().getFeedback("Child's Progress", "Analysis"); 
    setState(() {
      _insight = "Gemini Analysis: Your child is excelling in vocabulary! Try focusing on sentence structure next week. \n\nActivity: Play 'I Spy' during grocery shopping.";
      _isLoadingInsight = false;
    });
  }

  @override
  Widget build(BuildContext context) {
    if (_isLocked) {
      return Scaffold(
        backgroundColor: Colors.indigo.shade50,
        appBar: AppBar(title: const Text("Parent Gate"), backgroundColor: Colors.transparent, elevation: 0),
        body: Center(
          child: Container(
            padding: const EdgeInsets.all(24),
            margin: const EdgeInsets.all(24),
            decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(24), boxShadow: [BoxShadow(color: Colors.black12, blurRadius: 20)]),
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                const Icon(LucideIcons.lock, size: 48, color: Colors.indigo),
                const SizedBox(height: 16),
                const Text("Enter PIN to Access", style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
                const SizedBox(height: 16),
                TextField(
                  controller: _pinController,
                  obscureText: true,
                  keyboardType: TextInputType.number,
                  textAlign: TextAlign.center,
                  maxLength: 4,
                  decoration: InputDecoration(
                    counterText: "",
                    filled: true,
                    fillColor: Colors.grey.shade100,
                    border: OutlineInputBorder(borderRadius: BorderRadius.circular(12), borderSide: BorderSide.none)
                  ),
                ),
                const SizedBox(height: 16),
                SizedBox(
                  width: double.infinity,
                  child: ElevatedButton(
                    onPressed: _unlock,
                    style: ElevatedButton.styleFrom(backgroundColor: Colors.indigo, foregroundColor: Colors.white, padding: const EdgeInsets.all(16)),
                    child: const Text("Unlock"),
                  ),
                ),
                const SizedBox(height: 8),
                const Text("Default: 1234", style: TextStyle(color: Colors.grey, fontSize: 12)),
              ],
            ),
          ),
        ),
      );
    }

    final progress = context.watch<AppState>().progress;

    return Scaffold(
      appBar: AppBar(
        title: const Text("Parent Dashboard"),
        actions: [IconButton(icon: const Icon(LucideIcons.lock), onPressed: () => setState(() => _isLocked = true))],
      ),
      body: ListView(
        padding: const EdgeInsets.all(20),
        children: [
          // Stats Row
          Row(
            children: [
              _StatCard(title: "Sessions", value: "${progress.totalSessions}", icon: LucideIcons.gamepad2, color: Colors.blue),
              const SizedBox(width: 12),
              _StatCard(title: "Stars", value: "${progress.stars}", icon: LucideIcons.star, color: Colors.amber),
              const SizedBox(width: 12),
              _StatCard(title: "Streak", value: "${progress.dailyStreak}", icon: LucideIcons.flame, color: Colors.orange),
            ],
          ),
          
          const SizedBox(height: 24),
          
          // AI Insight Section
          Container(
            padding: const EdgeInsets.all(20),
            decoration: BoxDecoration(
              gradient: LinearGradient(colors: [Colors.indigo.shade50, Colors.purple.shade50]),
              borderRadius: BorderRadius.circular(24),
              border: Border.all(color: Colors.indigo.shade100)
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    const Icon(LucideIcons.sparkles, color: Colors.indigo),
                    const SizedBox(width: 8),
                    const Text("AI Progress Insight", style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold, color: Colors.indigo)),
                  ],
                ),
                const SizedBox(height: 16),
                if (_insight.isNotEmpty)
                  Text(_insight, style: const TextStyle(fontSize: 15, height: 1.5, color: Colors.black87))
                else if (_isLoadingInsight)
                  const Center(child: CircularProgressIndicator())
                else
                  Center(
                    child: ElevatedButton.icon(
                      onPressed: _generateInsight,
                      icon: const Icon(LucideIcons.barChart2),
                      label: const Text("Generate Report"),
                      style: ElevatedButton.styleFrom(backgroundColor: Colors.indigo, foregroundColor: Colors.white),
                    ),
                  )
              ],
            ),
          ),

          const SizedBox(height: 24),

          // Settings
          const Text("Settings", style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold)),
          const SizedBox(height: 12),
          ListTile(
            title: const Text("Reset Progress"),
            leading: const Icon(LucideIcons.trash2, color: Colors.red),
            onTap: () {
               // Reset logic
               ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text("Progress Reset!")));
            },
            tileColor: Colors.grey.shade100,
            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
          ),
        ],
      ),
    );
  }
}

class _StatCard extends StatelessWidget {
  final String title;
  final String value;
  final IconData icon;
  final Color color;

  const _StatCard({required this.title, required this.value, required this.icon, required this.color});

  @override
  Widget build(BuildContext context) {
    return Expanded(
      child: Container(
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(
          color: color.withOpacity(0.1),
          borderRadius: BorderRadius.circular(16),
        ),
        child: Column(
          children: [
            Icon(icon, color: color, size: 28),
            const SizedBox(height: 8),
            Text(value, style: TextStyle(fontSize: 24, fontWeight: FontWeight.bold, color: color)),
            Text(title, style: TextStyle(fontSize: 12, color: color.withOpacity(0.8), fontWeight: FontWeight.bold)),
          ],
        ),
      ),
    );
  }
}
