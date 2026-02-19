
import 'package:flutter/material.dart';

class StutteringTherapyScreen extends StatefulWidget {
  const StutteringTherapyScreen({super.key});

  @override
  State<StutteringTherapyScreen> createState() => _StutteringTherapyScreenState();
}

class _StutteringTherapyScreenState extends State<StutteringTherapyScreen> with SingleTickerProviderStateMixin {
  late AnimationController _controller;
  late Animation<double> _animation;
  String _phase = "Breathe In";

  @override
  void initState() {
    super.initState();
    _controller = AnimationController(vsync: this, duration: const Duration(seconds: 4));
    _animation = Tween<double>(begin: 100, end: 300).animate(CurvedAnimation(parent: _controller, curve: Curves.easeInOut));

    _controller.addStatusListener((status) {
      if (status == AnimationStatus.completed) {
        setState(() => _phase = "Breathe Out");
        _controller.reverse();
      } else if (status == AnimationStatus.dismissed) {
        setState(() => _phase = "Breathe In");
        _controller.forward();
      }
    });

    _controller.forward();
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.cyan.shade50,
      appBar: AppBar(title: const Text("Breathing Pacer"), backgroundColor: Colors.transparent, elevation: 0),
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            AnimatedBuilder(
              animation: _animation,
              builder: (context, child) {
                return Container(
                  width: _animation.value,
                  height: _animation.value,
                  decoration: BoxDecoration(
                    color: Colors.cyan.withOpacity(0.3),
                    shape: BoxShape.circle,
                    border: Border.all(color: Colors.cyan, width: 2)
                  ),
                  child: Center(
                    child: Text(
                      _phase,
                      style: const TextStyle(fontSize: 24, fontWeight: FontWeight.bold, color: Colors.cyan),
                    ),
                  ),
                );
              },
            ),
            const SizedBox(height: 50),
            const Text(
              "Follow the circle size.\nBreathe deep to relax speech.",
              textAlign: TextAlign.center,
              style: TextStyle(fontSize: 18, color: Colors.grey),
            ),
            const SizedBox(height: 20),
            IconButton(
              icon: Icon(_controller.isAnimating ? Icons.pause_circle_filled : Icons.play_circle_filled, size: 60, color: Colors.cyan),
              onPressed: () {
                if (_controller.isAnimating) {
                  _controller.stop();
                } else {
                  _controller.forward();
                }
                setState(() {});
              },
            )
          ],
        ),
      ),
    );
  }
}
