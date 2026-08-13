import React, { useState, useEffect, useRef } from 'react';
import { PLAYLIST_TRACKS, PLAYLIST_ID, Track } from '../data/bihariData';
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Volume2, 
  VolumeX, 
  ListMusic, 
  Disc, 
  X, 
  ExternalLink,
  Sparkles,
  Music,
  Radio
} from 'lucide-react';

declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady: () => void;
  }
}

interface AudioPlayerBarProps {
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
  albumArtSrc: string;
}

export const AudioPlayerBar: React.FC<AudioPlayerBarProps> = ({
  isPlaying,
  setIsPlaying,
  albumArtSrc,
}) => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState<number>(0);
  const [volume, setVolume] = useState<number>(80);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [showPlaylistDrawer, setShowPlaylistDrawer] = useState<boolean>(false);
  const [playerReady, setPlayerReady] = useState<boolean>(false);

  const playerRef = useRef<any>(null);
  const currentTrack: Track = PLAYLIST_TRACKS[currentTrackIndex];

  // Initialize YouTube iFrame API
  useEffect(() => {
    const loadYT = () => {
      if (window.YT && window.YT.Player) {
        initPlayer();
      } else {
        const tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        const firstScriptTag = document.getElementsByTagName('script')[0];
        firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);

        window.onYouTubeIframeAPIReady = () => {
          initPlayer();
        };
      }
    };

    const initPlayer = () => {
      if (playerRef.current) return;

      playerRef.current = new window.YT.Player('youtube-player-hidden', {
        height: '0',
        width: '0',
        videoId: currentTrack.youtubeId,
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          modestbranding: 1,
          rel: 0,
          listType: 'playlist',
          list: PLAYLIST_ID,
        },
        events: {
          onReady: (event: any) => {
            setPlayerReady(true);
            event.target.setVolume(volume);
          },
          onStateChange: (event: any) => {
            // YT.PlayerState.PLAYING = 1, PAUSED = 2, ENDED = 0
            if (event.data === 1) {
              setIsPlaying(true);
            } else if (event.data === 2) {
              setIsPlaying(false);
            } else if (event.data === 0) {
              handleNextTrack();
            }
          },
        },
      });
    };

    loadYT();
  }, []);

  // Sync Play / Pause state with YT Player
  useEffect(() => {
    if (!playerRef.current || !playerReady) return;
    try {
      if (isPlaying) {
        playerRef.current.playVideo();
      } else {
        playerRef.current.pauseVideo();
      }
    } catch (e) {
      console.warn('YT Play/Pause error', e);
    }
  }, [isPlaying, playerReady]);

  // Sync Track Change
  useEffect(() => {
    if (!playerRef.current || !playerReady) return;
    try {
      playerRef.current.loadVideoById(currentTrack.youtubeId);
      if (isPlaying) {
        playerRef.current.playVideo();
      }
    } catch (e) {
      console.warn('YT Load video error', e);
    }
  }, [currentTrackIndex]);

  // Progress Update Loop
  useEffect(() => {
    const interval = setInterval(() => {
      if (playerRef.current && playerReady && isPlaying) {
        try {
          const cur = playerRef.current.getCurrentTime() || 0;
          const dur = playerRef.current.getDuration() || 1;
          setCurrentTime(cur);
          setDuration(dur);
          setProgress((cur / dur) * 100);
        } catch (e) {
          // Ignore
        }
      }
    }, 500);
    return () => clearInterval(interval);
  }, [playerReady, isPlaying]);

  const handleTogglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleNextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % PLAYLIST_TRACKS.length);
  };

  const handlePrevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + PLAYLIST_TRACKS.length) % PLAYLIST_TRACKS.length);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value, 10);
    setVolume(val);
    if (playerRef.current && playerReady) {
      playerRef.current.setVolume(val);
    }
    if (val === 0) setIsMuted(true);
    else setIsMuted(false);
  };

  const handleMuteToggle = () => {
    if (!playerRef.current || !playerReady) return;
    if (isMuted) {
      playerRef.current.unMute();
      setIsMuted(false);
    } else {
      playerRef.current.mute();
      setIsMuted(true);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const seekPercent = parseFloat(e.target.value);
    if (playerRef.current && playerReady && duration > 0) {
      const seekTime = (seekPercent / 100) * duration;
      playerRef.current.seekTo(seekTime, true);
      setProgress(seekPercent);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <>
      {/* Hidden YouTube Iframe Mount Container */}
      <div className="hidden" id="youtube-player-hidden" />

      {/* Glassmorphism Bottom Player Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 px-3 py-2 sm:px-6 sm:py-3 bg-[#1a0f0a]/90 border-t-2 border-[#d97706]/50 backdrop-blur-xl shadow-[0_-10px_30px_rgba(0,0,0,0.9)] transition-all">
        
        {/* Progress Seeker Bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-[#2a1a12] cursor-pointer group">
          <input
            type="range"
            min="0"
            max="100"
            value={progress || 0}
            onChange={handleSeek}
            className="w-full h-full opacity-0 cursor-pointer absolute inset-0 z-10"
          />
          <div
            className="h-full bg-gradient-to-r from-[#d97706] via-[#f59e0b] to-[#fbbf24] relative"
            style={{ width: `${progress}%` }}
          >
            <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/2 w-3 h-3 rounded-full bg-amber-300 shadow-[0_0_8px_#fde047] opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        </div>

        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3 sm:gap-6 mt-1">
          
          {/* Left: Album Art & Track Info */}
          <div className="flex items-center gap-3 min-w-0 max-w-[220px] sm:max-w-xs">
            <div className="relative w-11 h-11 sm:w-14 sm:h-14 rounded-lg overflow-hidden border border-[#d97706]/40 shrink-0">
              <img
                src={albumArtSrc}
                alt="Bihari Sangeet Album Cover"
                className={`w-full h-full object-cover ${isPlaying ? 'animate-spin-slow' : ''}`}
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/20" />
            </div>

            <div className="min-w-0 text-left">
              <h4 className="font-rozha text-sm sm:text-base text-[#f4e4bc] truncate leading-tight">
                {currentTrack.title}
              </h4>
              <p className="font-kalam text-xs text-[#d97706] truncate">
                {currentTrack.artist}
              </p>
              <div className="hidden sm:flex items-center gap-1.5 mt-0.5">
                <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-[#2a1a12] text-[#f59e0b] border border-[#d97706]/30">
                  {currentTrack.category}
                </span>
                <span className="text-[10px] text-[#f4e4bc]/60 font-mono">
                  {formatTime(currentTime)} / {formatTime(duration)}
                </span>
              </div>
            </div>
          </div>

          {/* Center: Playback Controls */}
          <div className="flex flex-col items-center gap-1">
            <div className="flex items-center gap-3 sm:gap-5">
              
              <button
                onClick={handlePrevTrack}
                className="p-2 rounded-full hover:bg-[#2a1a12] text-[#d97706] hover:text-white transition cursor-pointer active:scale-90"
                title="Previous Track"
              >
                <SkipBack className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>

              <button
                onClick={handleTogglePlay}
                className="p-3 sm:p-4 rounded-full bg-gradient-to-r from-[#d97706] to-[#b45309] text-white shadow-[0_0_20px_rgba(217,119,6,0.6)] hover:brightness-110 active:scale-95 transition cursor-pointer"
                title={isPlaying ? 'Pause' : 'Play'}
              >
                {isPlaying ? (
                  <Pause className="w-5 h-5 sm:w-6 sm:h-6 fill-current" />
                ) : (
                  <Play className="w-5 h-5 sm:w-6 sm:h-6 fill-current ml-0.5" />
                )}
              </button>

              <button
                onClick={handleNextTrack}
                className="p-2 rounded-full hover:bg-[#2a1a12] text-[#d97706] hover:text-white transition cursor-pointer active:scale-90"
                title="Next Track"
              >
                <SkipForward className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>

            </div>

            {/* Audio Spectrum Visualizer Bars */}
            <div className="flex items-end gap-1 h-3">
              {[...Array(9)].map((_, i) => (
                <span
                  key={i}
                  className={`w-0.5 bg-[#d97706] rounded-full transition-all duration-300 ${
                    isPlaying ? 'animate-bounce' : 'h-1'
                  }`}
                  style={{
                    height: isPlaying ? `${Math.floor(Math.random() * 12) + 3}px` : '3px',
                    animationDelay: `${i * 0.12}s`,
                  }}
                />
              ))}
            </div>
          </div>

          {/* Right: Volume & Playlist Drawer Button */}
          <div className="flex items-center gap-2 sm:gap-4">
            
            {/* Volume Control */}
            <div className="hidden md:flex items-center gap-2">
              <button
                onClick={handleMuteToggle}
                className="text-[#d97706] hover:text-white transition cursor-pointer"
              >
                {isMuted || volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
              <input
                type="range"
                min="0"
                max="100"
                value={isMuted ? 0 : volume}
                onChange={handleVolumeChange}
                className="w-16 lg:w-24 h-1.5 bg-[#2a1a12] accent-[#d97706] rounded-lg cursor-pointer"
              />
            </div>

            {/* Playlist Drawer Button */}
            <button
              onClick={() => setShowPlaylistDrawer(true)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#2a1a12] hover:bg-[#3d2417] border border-[#d97706]/40 text-[#f59e0b] text-xs font-bold transition cursor-pointer active:scale-95 shadow-md"
            >
              <ListMusic className="w-4 h-4 text-[#d97706]" />
              <span className="hidden sm:inline">Playlist ({PLAYLIST_TRACKS.length})</span>
            </button>

          </div>

        </div>

      </div>

      {/* Playlist Modal / Drawer */}
      {showPlaylistDrawer && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="w-full max-w-2xl rounded-t-2xl sm:rounded-2xl bg-[#2a1a12] border-2 border-[#d97706] p-5 sm:p-6 shadow-[0_0_50px_rgba(217,119,6,0.5)] max-h-[85vh] flex flex-col justify-between text-left">
            
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-[#d97706]/30">
              <div className="flex items-center gap-2">
                <Music className="w-6 h-6 text-[#d97706]" />
                <div>
                  <h3 className="font-yatra text-2xl text-[#f4e4bc]">
                    बिहारी बाबू प्ले-लिस्ट • OFFICIAL PLAYLIST
                  </h3>
                  <p className="font-mono text-xs text-[#d97706]">
                    Curated YouTube Tracklist • {PLAYLIST_TRACKS.length} Classics
                  </p>
                </div>
              </div>

              <button
                onClick={() => setShowPlaylistDrawer(false)}
                className="p-2 rounded-full bg-[#1a0f0a] text-[#d97706] hover:bg-[#d97706] hover:text-white transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Track List */}
            <div className="my-4 overflow-y-auto space-y-2 pr-1 max-h-[50vh]">
              {PLAYLIST_TRACKS.map((track, idx) => {
                const isSelected = idx === currentTrackIndex;
                return (
                  <div
                    key={track.id}
                    onClick={() => {
                      setCurrentTrackIndex(idx);
                      setIsPlaying(true);
                    }}
                    className={`flex items-center justify-between p-3 rounded-xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#d97706] border-white text-white shadow-md'
                        : 'bg-[#1a0f0a] border-[#d97706]/30 hover:border-[#d97706] text-[#f4e4bc]'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="font-mono text-xs font-bold opacity-70 w-5">
                        {idx + 1}.
                      </span>
                      <div className="min-w-0">
                        <h4 className="font-rozha text-sm sm:text-base truncate">
                          {track.title}
                        </h4>
                        <p className="font-kalam text-xs opacity-90 truncate">
                          {track.artist} • {track.album}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="text-xs font-mono opacity-80">
                        {track.duration}
                      </span>
                      {isSelected && isPlaying ? (
                        <Disc className="w-4 h-4 text-yellow-300 animate-spin-slow" />
                      ) : (
                        <Play className="w-4 h-4 text-[#d97706]" />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Direct Link to Official YouTube Playlist */}
            <div className="pt-3 border-t border-[#d97706]/30 flex items-center justify-between">
              <span className="text-xs font-mono text-[#f4e4bc]/60">
                Source: YouTube Playlist PLmZzEd9Tg_lURc7Q1EP7PhYBapMGBiSsR
              </span>
              <a
                href={`https://youtube.com/playlist?list=${PLAYLIST_ID}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1a0f0a] hover:bg-[#3d2417] border border-[#d97706]/40 text-xs font-bold text-[#f59e0b] transition"
              >
                <span>Open in YouTube</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

          </div>
        </div>
      )}
    </>
  );
};
