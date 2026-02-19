
import 'package:flutter/material.dart';
import 'package:lucide_icons/lucide_icons.dart';

class AphasiaTherapyScreen extends StatelessWidget {
  const AphasiaTherapyScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.pink.shade50,
      appBar: AppBar(title: const Text("Naming Therapy"), backgroundColor: Colors.transparent, elevation: 0),
      body: Center(
        child: Padding(
          padding: const EdgeInsets.all(32.0),
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              const Icon(LucideIcons.brainCircuit, size: 64, color: Colors.pink),
              const SizedBox(height: 32),
              Container(
                padding: const EdgeInsets.all(40),
                decoration: BoxDecoration(
                  color: Colors.white,
                  borderRadius: BorderRadius.circular(32),
                  boxShadow: [BoxShadow(color: Colors.pink.withOpacity(0.1), blurRadius: 20)],
                ),
                child: const Text("⏰", style: TextStyle(fontSize: 100)),
              ),
              const SizedBox(height: 32),
              const Text("What is this?", style: TextStyle(fontSize: 24, fontWeight: FontWeight.bold)),
              const SizedBox(height: 8),
              const Text("It tells time. It goes tic-toc.", style: TextStyle(fontSize: 18, color: Colors.grey)),
              const SizedBox(height: 40),
              ElevatedButton.icon(
                onPressed: () {},
                icon: const Icon(LucideIcons.mic),
                label: const Text("I know it!"),
                style: ElevatedButton.styleFrom(
                  backgroundColor: Colors.pink,
                  foregroundColor: Colors.white,
                  padding: const EdgeInsets.symmetric(horizontal: 32, vertical: 16),
                  textStyle: const TextStyle(fontSize: 18),
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(20)),
                ),
              )
            ],
          ),
        ),
      ),
    );
  }
}
