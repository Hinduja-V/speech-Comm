
import 'package:flutter/material.dart';
import 'package:audioplayers/audioplayers.dart';
import 'package:lucide_icons/lucide_icons.dart';

class TherapyMusicScreen extends StatefulWidget {
  const TherapyMusicScreen({super.key});

  @override
  State<TherapyMusicScreen> createState() => _TherapyMusicScreenState();
}

class _TherapyMusicScreenState extends State<TherapyMusicScreen> with SingleTickerProviderStateMixin {
  final AudioPlayer _player = AudioPlayer();
  String? _playingId;
  bool _isLoading = false;
  
  // Fake visualizer animation controller
  late AnimationController _controller;

  final List<Map<String, dynamic>> _tracks = [
    {
      'id': 'rain',
      'title': 'Heavy Rain',
      'icon': LucideIcons.cloudRain,
      'color': Colors.blue,
      'url': 'https://actions.google.com/sounds/v1/weather/rain_heavy_loud.ogg',
    },
    {
      'id': 'forest',
      'title': 'Jungle Night',
      'icon': LucideIcons.trees,
      'color': Colors.green,
      'url': 'https://actions.google.com/sounds/v1/nature/jungle_atmosphere_late_night.ogg',
    },
    {
      'id': 'ocean',
      'title': 'Ocean Waves',
      'icon': LucideIcons.waves,
      'color': Colors.cyan,
      'url': 'https://actions.google.com/sounds/v1/water/waves_crashing_on_rock_beach.ogg',
    },
     {
      'id': 'piano',
      'title': 'Calm Piano',
      'icon': LucideIcons.music,
      'color': Colors.purple,
      'url': 'https://upload.wikimedia.org/wikipedia/commons/e/eb/Beethoven_Moonlight_1st_movement.ogg',
    },
  ];

  @override
  void initState() {
    super.initState();
    _player.setReleaseMode(ReleaseMode.loop); // Loop audio
    _controller = AnimationController(vsync: this, duration: const Duration(milliseconds: 1000));
  }

  @override
  void dispose() {
    _player.dispose();
    _controller.dispose();
    super.dispose();
  }

  Future<void> _toggleTrack(Map<String, dynamic> track) async {
    if (_playingId == track['id']) {
      await _player.stop();
      _controller.stop();
      setState(() {
        _playingId = null;
        _isLoading = false;
      });
    } else {
      setState(() {
        _isLoading = true;
        _playingId = track['id'];
      });
      
      try {
        await _player.play(UrlSource(track['url']));
        _controller.repeat(reverse: true);
        setState(() {
          _isLoading = false;
        });
      } catch (e) {
        debugPrint("Error playing audio: $e");
        setState(() {
          _isLoading = false;
          _playingId = null;
        });
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFFF5F6FA),
      appBar: AppBar(
        backgroundColor: Colors.white,
        elevation: 0,
        leading: const BackButton(color: Colors.black),
        title: const Text("Therapy Music", style: TextStyle(color: Colors.black, fontWeight: FontWeight.bold)),
      ),
      body: Column(
        children: [
          // Visualizer Area
          Expanded(
            flex: 4,
            child: Container(
              margin: const EdgeInsets.all(20),
              decoration: BoxDecoration(
                color: _playingId != null 
                  ? _tracks.firstWhere((t) => t['id'] == _playingId)['color'].withOpacity(0.1)
                  : Colors.grey[200],
                borderRadius: BorderRadius.circular(40),
              ),
              child: Center(
                child: _playingId != null
                  ? Column(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        Icon(
                          _tracks.firstWhere((t) => t['id'] == _playingId)['icon'],
                          size: 60,
                          color: _tracks.firstWhere((t) => t['id'] == _playingId)['color'],
                        ),
                        const SizedBox(height: 20),
                        // Fake visualizer bars
                        if (!_isLoading)
                          Row(
                            mainAxisAlignment: MainAxisAlignment.center,
                            children: List.generate(5, (index) {
                              return AnimatedBuilder(
                                animation: _controller,
                                builder: (context, child) {
                                  return Container(
                                    margin: const EdgeInsets.symmetric(horizontal: 4),
                                    width: 8,
                                    height: 30 + (Math.sin(_controller.value * 6.28 + index) * 20).abs(),
                                    decoration: BoxDecoration(
                                      color: _tracks.firstWhere((t) => t['id'] == _playingId)['color'],
                                      borderRadius: BorderRadius.circular(4),
                                    ),
                                  );
                                },
                              );
                            }),
                          ),
                        if (_isLoading)
                          const Padding(
                            padding: EdgeInsets.only(top: 20),
                            child: CircularProgressIndicator(),
                          ),
                      ],
                    )
                  : Column(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        Icon(LucideIcons.headphones, size: 60, color: Colors.grey[400]),
                        const SizedBox(height: 10),
                        Text("Select a track", style: TextStyle(color: Colors.grey[500], fontWeight: FontWeight.bold)),
                      ],
                    ),
              ),
            ),
          ),
          
          // Track List
          Expanded(
            flex: 5,
            child: ListView.separated(
              padding: const EdgeInsets.symmetric(horizontal: 20),
              itemCount: _tracks.length,
              separatorBuilder: (_, __) => const SizedBox(height: 12),
              itemBuilder: (context, index) {
                final track = _tracks[index];
                final isPlaying = _playingId == track['id'];
                
                return InkWell(
                  onTap: () => _toggleTrack(track),
                  child: AnimatedContainer(
                    duration: const Duration(milliseconds: 200),
                    padding: const EdgeInsets.all(16),
                    decoration: BoxDecoration(
                      color: isPlaying ? Colors.white : Colors.white.withOpacity(0.8),
                      borderRadius: BorderRadius.circular(20),
                      border: Border.all(
                        color: isPlaying ? track['color'] : Colors.transparent,
                        width: 2,
                      ),
                      boxShadow: isPlaying ? [
                        BoxShadow(
                          color: (track['color'] as Color).withOpacity(0.2),
                          blurRadius: 10,
                          offset: const Offset(0, 4),
                        )
                      ] : [],
                    ),
                    child: Row(
                      children: [
                        Container(
                          padding: const EdgeInsets.all(12),
                          decoration: BoxDecoration(
                            color: (track['color'] as Color).withOpacity(0.1),
                            borderRadius: BorderRadius.circular(12),
                          ),
                          child: Icon(track['icon'], color: track['color']),
                        ),
                        const SizedBox(width: 16),
                        Text(
                          track['title'],
                          style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 16),
                        ),
                        const Spacer(),
                        if (isPlaying && _isLoading)
                          const SizedBox(width: 20, height: 20, child: CircularProgressIndicator(strokeWidth: 2))
                        else
                          Icon(
                            isPlaying ? LucideIcons.pauseCircle : LucideIcons.playCircle,
                            color: isPlaying ? track['color'] : Colors.grey[400],
                            size: 28,
                          ),
                      ],
                    ),
                  ),
                );
              },
            ),
          ),
        ],
      ),
    );
  }
}
