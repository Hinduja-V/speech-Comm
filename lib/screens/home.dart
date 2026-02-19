
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:lucide_icons/lucide_icons.dart';
import '../main.dart';
import '../data.dart';
import 'game.dart';
import 'therapy_music.dart';
import 'parent_dashboard.dart';
import 'progress_screen.dart';
import 'ai_motivator.dart';
import 'therapy/communication_board.dart';
import 'therapy/sketch_book.dart';
import 'therapy/speech_practice.dart';
import 'therapy/sentence_builder.dart';
import 'therapy/oral_motor.dart';
import 'therapy/stuttering.dart';
import 'therapy/chaining_therapy.dart';
import 'therapy/aphasia_therapy.dart';

class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final appState = context.watch<AppState>();
    final lang = appState.language;

    return Scaffold(
      backgroundColor: const Color(0xFFFFFBF6),
      appBar: AppBar(
        backgroundColor: Colors.transparent,
        elevation: 0,
        title: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text("Hello there!", style: TextStyle(color: Colors.grey[600], fontSize: 14, fontWeight: FontWeight.bold)),
            Text("TriLingual Tot", style: GoogleFonts.fredokaOne(color: Colors.black87, fontSize: 24)),
          ],
        ),
        actions: [
          IconButton(
            icon: const Icon(LucideIcons.userCircle, color: Colors.grey),
            onPressed: () => Navigator.push(context, MaterialPageRoute(builder: (_) => const ParentDashboardScreen())),
          ),
          Container(
            margin: const EdgeInsets.only(right: 16),
            padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
            decoration: BoxDecoration(
              color: Colors.white,
              borderRadius: BorderRadius.circular(20),
              border: Border.all(color: Colors.orange.shade100),
            ),
            child: Row(
              children: [
                const Icon(Icons.star, color: Colors.amber, size: 20),
                const SizedBox(width: 4),
                Text(
                  "${appState.progress.stars}",
                  style: const TextStyle(color: Colors.black87, fontWeight: FontWeight.bold),
                ),
              ],
            ),
          )
        ],
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(20),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // Quick Links
            Row(
              children: [
                Expanded(
                  child: _DashboardCard(
                    title: "My Progress",
                    icon: LucideIcons.trophy,
                    color: Colors.emerald,
                    onTap: () => Navigator.push(context, MaterialPageRoute(builder: (_) => const ProgressScreen())),
                  ),
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: _DashboardCard(
                    title: "AI Motivator",
                    icon: LucideIcons.sparkles,
                    color: Colors.amber,
                    onTap: () => Navigator.push(context, MaterialPageRoute(builder: (_) => const AIMotivatorScreen())),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 24),

            // Games Section
            Text("Learning Levels", style: GoogleFonts.fredokaOne(fontSize: 20, color: Colors.grey[800])),
            const SizedBox(height: 16),
            GridView.builder(
              shrinkWrap: true,
              physics: const NeverScrollableScrollPhysics(),
              gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
                crossAxisCount: 2,
                childAspectRatio: 0.85,
                crossAxisSpacing: 16,
                mainAxisSpacing: 16,
              ),
              itemCount: AppData.levels.length,
              itemBuilder: (context, index) {
                final level = AppData.levels[index];
                final isLocked = level.id > appState.progress.levelsUnlocked;
                final color = Color(int.parse(level.colorHex));
                
                return InkWell(
                  onTap: isLocked ? null : () {
                    Navigator.push(context, MaterialPageRoute(builder: (_) => GameScreen(levelId: level.id)));
                  },
                  child: Container(
                    decoration: BoxDecoration(
                      color: isLocked ? Colors.grey[200] : color.withOpacity(0.1),
                      borderRadius: BorderRadius.circular(30),
                      border: Border.all(
                        color: isLocked ? Colors.transparent : color.withOpacity(0.3),
                        width: 2,
                      ),
                    ),
                    padding: const EdgeInsets.all(16),
                    child: Column(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        Container(
                          padding: const EdgeInsets.all(16),
                          decoration: BoxDecoration(
                            color: isLocked ? Colors.grey[300] : Colors.white,
                            shape: BoxShape.circle,
                          ),
                          child: Icon(
                            isLocked ? LucideIcons.lock : LucideIcons.play,
                            color: isLocked ? Colors.grey : color,
                          ),
                        ),
                        const SizedBox(height: 12),
                        Text(
                          level.title.get(lang),
                          textAlign: TextAlign.center,
                          style: TextStyle(
                            fontWeight: FontWeight.bold,
                            fontSize: 16,
                            color: isLocked ? Colors.grey : color.withOpacity(1.0),
                          ),
                        ),
                      ],
                    ),
                  ),
                );
              },
            ),

            const SizedBox(height: 32),
            
            // Therapy Tools Section
            Text("Therapy Tools", style: GoogleFonts.fredokaOne(fontSize: 20, color: Colors.grey[800])),
            const SizedBox(height: 16),
            
            // Grid of tools
            LayoutBuilder(builder: (context, constraints) {
               return Wrap(
                 spacing: 12,
                 runSpacing: 12,
                 children: [
                    _TherapyTile(
                      title: "Therapy Music",
                      icon: LucideIcons.music,
                      color: Colors.purple,
                      width: (constraints.maxWidth / 2) - 6,
                      onTap: () => Navigator.push(context, MaterialPageRoute(builder: (_) => const TherapyMusicScreen())),
                    ),
                    _TherapyTile(
                      title: "Speech Practice",
                      icon: LucideIcons.mic,
                      color: Colors.pink,
                      width: (constraints.maxWidth / 2) - 6,
                      onTap: () => Navigator.push(context, MaterialPageRoute(builder: (_) => const SpeechPracticeScreen())),
                    ),
                    _TherapyTile(
                      title: "Comm. Board",
                      icon: LucideIcons.layoutGrid,
                      color: Colors.teal,
                      width: (constraints.maxWidth / 2) - 6,
                      onTap: () => Navigator.push(context, MaterialPageRoute(builder: (_) => const CommunicationBoardScreen())),
                    ),
                    _TherapyTile(
                      title: "Sketch Book",
                      icon: LucideIcons.palette,
                      color: Colors.blue,
                      width: (constraints.maxWidth / 2) - 6,
                      onTap: () => Navigator.push(context, MaterialPageRoute(builder: (_) => const SketchBookScreen())),
                    ),
                    _TherapyTile(
                      title: "Sentence Builder",
                      icon: LucideIcons.hammer,
                      color: Colors.orange,
                      width: (constraints.maxWidth / 2) - 6,
                      onTap: () => Navigator.push(context, MaterialPageRoute(builder: (_) => const SentenceBuilderScreen())),
                    ),
                     _TherapyTile(
                      title: "Oral Motor",
                      icon: LucideIcons.smile,
                      color: Colors.green,
                      width: (constraints.maxWidth / 2) - 6,
                      onTap: () => Navigator.push(context, MaterialPageRoute(builder: (_) => const OralMotorScreen())),
                    ),
                     _TherapyTile(
                      title: "Stuttering",
                      icon: LucideIcons.wind,
                      color: Colors.cyan,
                      width: (constraints.maxWidth / 2) - 6,
                      onTap: () => Navigator.push(context, MaterialPageRoute(builder: (_) => const StutteringTherapyScreen())),
                    ),
                    _TherapyTile(
                      title: "Chaining",
                      icon: LucideIcons.link,
                      color: Colors.deepPurple,
                      width: (constraints.maxWidth / 2) - 6,
                      onTap: () => Navigator.push(context, MaterialPageRoute(builder: (_) => const ChainingTherapyScreen())),
                    ),
                    _TherapyTile(
                      title: "Naming",
                      icon: LucideIcons.brainCircuit,
                      color: Colors.pinkAccent,
                      width: (constraints.maxWidth / 2) - 6,
                      onTap: () => Navigator.push(context, MaterialPageRoute(builder: (_) => const AphasiaTherapyScreen())),
                    ),
                 ],
               );
            }),
            
            const SizedBox(height: 40),
          ],
        ),
      ),
    );
  }
}

class _DashboardCard extends StatelessWidget {
  final String title;
  final IconData icon;
  final Color color;
  final VoidCallback onTap;

  const _DashboardCard({required this.title, required this.icon, required this.color, required this.onTap});

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: onTap,
      child: Container(
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(color: color.withOpacity(0.1), borderRadius: BorderRadius.circular(20)),
        child: Row(
          children: [
            Icon(icon, color: color, size: 28),
            const SizedBox(width: 8),
            Text(title, style: TextStyle(fontWeight: FontWeight.bold, color: color)),
          ],
        ),
      ),
    );
  }
}

class _TherapyTile extends StatelessWidget {
  final String title;
  final IconData icon;
  final Color color;
  final VoidCallback onTap;
  final double width;

  const _TherapyTile({
    required this.title,
    required this.icon,
    required this.color,
    required this.onTap,
    required this.width,
  });

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(20),
      child: Container(
        width: width,
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(20),
          border: Border.all(color: Colors.grey.shade100),
          boxShadow: [
            BoxShadow(
              color: color.withOpacity(0.1),
              blurRadius: 10,
              offset: const Offset(0, 4),
            )
          ],
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Container(
              padding: const EdgeInsets.all(10),
              decoration: BoxDecoration(
                color: color.withOpacity(0.1),
                borderRadius: BorderRadius.circular(12),
              ),
              child: Icon(icon, color: color, size: 24),
            ),
            const SizedBox(height: 12),
            Text(title, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 14, color: Colors.black87)),
          ],
        ),
      ),
    );
  }
}
