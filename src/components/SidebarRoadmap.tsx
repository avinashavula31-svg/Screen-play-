import { useState } from "react";
import { 
  Play, 
  Pause, 
  Volume2, 
  BookOpen, 
  TrendingUp, 
  Clock, 
  ListOrdered 
} from "lucide-react";
import { ScreenplayScene, AmbientTrack } from "../types";
import { DEFAULT_TRACKS, CHARACTER_PROFILES } from "../data/screenplayData";
import { synthManager } from "../utils/audioSynth";

interface SidebarRoadmapProps {
  scenes: ScreenplayScene[];
  activeSceneId: string;
  onSelectScene: (sceneId: string) => void;
  onAddCustomScene: () => void;
}

export default function SidebarRoadmap({
  scenes,
  activeSceneId,
  onSelectScene,
  onAddCustomScene
}: SidebarRoadmapProps) {
  const [activeTracks, setActiveTracks] = useState<{ [key: string]: boolean }>({});
  const [trackVolumes, setTrackVolumes] = useState<{ [key: string]: number }>({
    rain: 0.15,
    piano: 0.25,
    stadium: 0.1,
    training: 0.3
  });

  const handleToggleTrack = (trackId: string) => {
    const isActive = synthManager.toggleTrack(trackId);
    setActiveTracks((prev) => ({ ...prev, [trackId]: isActive }));
  };

  const handleVolumeChange = (trackId: string, value: number) => {
    synthManager.setVolume(trackId, value);
    setTrackVolumes((prev) => ({ ...prev, [trackId]: value }));
  };

  // Group scenes by act
  const acts: { [key: string]: ScreenplayScene[] } = {};
  scenes.forEach((scene) => {
    if (!acts[scene.act]) {
      acts[scene.act] = [];
    }
    acts[scene.act].push(scene);
  });

  // Calculate stats
  const totalPages = scenes.length * 10.5; // Roughly 10-11 pages per sequence
  const readingTime = Math.round(scenes.length * 11); // ~11 minutes per major beat represented
  const dialogCount = scenes.reduce((acc, s) => acc + s.elements.filter(e => e.type === "dialogue").length, 0);
  const actionCount = scenes.reduce((acc, s) => acc + s.elements.filter(e => e.type === "action").length, 0);
  const dialogRatio = Math.round((dialogCount / (dialogCount + actionCount || 1)) * 100);

  return (
    <aside className="w-full lg:w-80 flex-shrink-0 flex flex-col gap-6 bg-slate-900 border-r border-slate-800 p-5 text-slate-200 overflow-y-auto max-h-screen">
      {/* App Branding */}
      <div className="flex flex-col gap-1 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-2 text-indigo-400">
          <BookOpen size={20} className="animate-pulse" />
          <span className="font-sans font-bold tracking-wider text-xs uppercase">SCREENPLAY DESK</span>
        </div>
        <h1 className="font-sans text-xl font-bold tracking-tight text-white leading-tight">
          True Victory
        </h1>
        <p className="font-sans text-xs text-slate-400">
          Sports Drama | Emotional | Psychological
        </p>
      </div>

      {/* Atmospheric Audio Mixer */}
      <div className="flex flex-col gap-3 bg-slate-950/50 rounded-xl p-4 border border-slate-800/60">
        <div className="flex items-center justify-between">
          <h2 className="font-sans font-semibold text-sm text-slate-300 flex items-center gap-1.5">
            <Volume2 size={15} className="text-indigo-400" />
            Atmospheric Mixer
          </h2>
          <span className="font-mono text-[10px] text-slate-500 bg-slate-900 px-2 py-0.5 rounded">
            WEB SYNTH
          </span>
        </div>
        
        <p className="font-sans text-[11px] text-slate-400 leading-normal">
          Toggle real-time ambient tracks to set the mood while reading:
        </p>

        <div className="flex flex-col gap-2.5 mt-1">
          {DEFAULT_TRACKS.map((track) => {
            const isActive = activeTracks[track.id] || false;
            const currentVolume = trackVolumes[track.id];
            
            return (
              <div key={track.id} className="flex flex-col gap-1.5 bg-slate-900/40 p-2 rounded-lg border border-slate-800/40">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-base">{track.emoji}</span>
                    <div className="flex flex-col">
                      <span className="font-sans text-xs font-medium text-slate-300 leading-none">
                        {track.name}
                      </span>
                      <span className="font-sans text-[9px] text-slate-500 mt-0.5">
                        {track.description.substring(0, 42)}...
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleToggleTrack(track.id)}
                    className={`p-1.5 rounded-md transition-all ${
                      isActive 
                        ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30" 
                        : "bg-slate-800 hover:bg-slate-700 text-slate-400"
                    }`}
                    title={isActive ? "Mute Track" : "Play Track"}
                  >
                    {isActive ? <Pause size={12} /> : <Play size={12} />}
                  </button>
                </div>

                {isActive && (
                  <div className="flex items-center gap-2 px-1">
                    <span className="font-mono text-[9px] text-slate-500 w-4">VOL</span>
                    <input
                      type="range"
                      min="0.0"
                      max="1.0"
                      step="0.05"
                      value={currentVolume}
                      onChange={(e) => handleVolumeChange(track.id, parseFloat(e.target.value))}
                      className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-400"
                    />
                    <span className="font-mono text-[9px] text-slate-400 w-6 text-right">
                      {Math.round(currentVolume * 100)}%
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Screening & Production Stats */}
      <div className="flex flex-col gap-3 bg-slate-950/20 rounded-xl p-4 border border-slate-800/40">
        <h2 className="font-sans font-semibold text-sm text-slate-300 flex items-center gap-1.5">
          <TrendingUp size={15} className="text-cyan-400" />
          Metrics & Script Stats
        </h2>
        
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-slate-900/30 p-2 rounded-lg border border-slate-800/30">
            <div className="flex items-center gap-1 text-slate-400 mb-0.5">
              <Clock size={11} />
              <span className="font-sans text-[10px]">Movie Duration</span>
            </div>
            <p className="font-mono text-xs font-bold text-slate-200">~{readingTime} mins</p>
          </div>

          <div className="bg-slate-900/30 p-2 rounded-lg border border-slate-800/30">
            <div className="flex items-center gap-1 text-slate-400 mb-0.5">
              <ListOrdered size={11} />
              <span className="font-sans text-[10px]">Dialogue Ratio</span>
            </div>
            <p className="font-mono text-xs font-bold text-slate-200">{dialogRatio}% Vocal</p>
          </div>
        </div>

        {/* Linear progress bar for script depth */}
        <div className="flex flex-col gap-1 mt-1">
          <div className="flex justify-between text-[10px]">
            <span className="text-slate-500 font-sans">Story progression</span>
            <span className="text-indigo-400 font-mono font-medium">{scenes.length} sequence blocks</span>
          </div>
          <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
            <div 
              className="bg-gradient-to-r from-indigo-500 to-cyan-400 h-full rounded-full transition-all duration-500"
              style={{ width: `${Math.min((scenes.length / 15) * 100, 100)}%` }}
            />
          </div>
        </div>
      </div>

      {/* Screenplay Act & Sequence Navigation */}
      <div className="flex flex-col gap-3 flex-grow">
        <h2 className="font-sans font-semibold text-sm text-slate-300">
          Script Timeline
        </h2>

        <div className="flex flex-col gap-4 overflow-y-auto pr-1 max-h-[380px]">
          {Object.entries(acts).map(([actName, actScenes]) => (
            <div key={actName} className="flex flex-col gap-1.5">
              <h3 className="font-sans text-[10px] font-bold text-indigo-400 uppercase tracking-wider pl-1">
                {actName}
              </h3>
              
              <div className="flex flex-col gap-1 border-l-2 border-slate-800 ml-1.5 pl-3">
                {actScenes.map((scene) => {
                  const isActive = scene.id === activeSceneId;
                  return (
                    <button
                      key={scene.id}
                      onClick={() => onSelectScene(scene.id)}
                      className={`w-full text-left font-sans text-xs py-1.5 px-2.5 rounded-md transition-all truncate group relative flex items-center justify-between ${
                        isActive
                          ? "bg-indigo-600/20 text-indigo-200 font-medium border border-indigo-500/20"
                          : "text-slate-400 hover:bg-slate-800 hover:text-slate-200"
                      }`}
                    >
                      <div className="flex items-center gap-1.5 truncate">
                        <span className="font-mono text-[9px] text-slate-600 bg-slate-950 px-1.5 py-0.5 rounded">
                          S{scene.sceneNumber}
                        </span>
                        <span className="truncate">{scene.slugline}</span>
                      </div>
                      
                      {scene.isCustom && (
                        <span className="font-mono text-[8px] bg-indigo-500/30 text-indigo-300 px-1 rounded">
                          AI
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
