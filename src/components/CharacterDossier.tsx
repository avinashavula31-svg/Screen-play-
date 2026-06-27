import { useState } from "react";
import { Shield, Sparkles, MessageSquare, Award, User, Target, HelpCircle, Heart, Zap, UserCheck } from "lucide-react";
import { CharacterProfile, CharacterTrait } from "../types";
import { CHARACTER_PROFILES } from "../data/screenplayData";

interface CharacterDossierProps {
  onRefineDialogueApply?: (characterName: string, text: string) => void;
}

export default function CharacterDossier({ onRefineDialogueApply }: CharacterDossierProps) {
  const [selectedCharId, setSelectedCharId] = useState<string>("avinash");
  const [dialoguePrompt, setDialoguePrompt] = useState<string>("");
  const [generatedDialogue, setGeneratedDialogue] = useState<string>("");
  const [parentheticalSuggestion, setParentheticalSuggestion] = useState<string>("");
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const activeChar = CHARACTER_PROFILES.find((c) => c.id === selectedCharId) || CHARACTER_PROFILES[0];

  const handleGenerateDialogue = async () => {
    if (!dialoguePrompt.trim()) return;
    setIsGenerating(true);
    setApiError(null);
    setGeneratedDialogue("");
    setParentheticalSuggestion("");

    try {
      const response = await fetch("/api/refine-dialogue", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          character: activeChar.name,
          dialogue: "Generate a custom line of dialogue.",
          instruction: `Write a brand-new, powerful, highly subtextual screenplay dialogue line for ${activeChar.fullName} (${activeChar.role}) based on this situational prompt: "${dialoguePrompt}". Keep it true to their motivation which is: "${activeChar.motivation}".`
        })
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Failed to generate dialogue.");
      }

      const data = await response.json();
      setGeneratedDialogue(data.refinedDialogue);
      setParentheticalSuggestion(data.parenthetical);
    } catch (err: any) {
      console.error(err);
      setApiError(err.message || "Could not connect to AI service. Please confirm your GEMINI_API_KEY is active.");
    } finally {
      setIsGenerating(false);
    }
  };

  const getIcon = (iconName: string, colorClass: string) => {
    switch (iconName) {
      case "shield-alert": return <Shield className={colorClass} size={18} />;
      case "zap": return <Zap className={colorClass} size={18} />;
      case "heart": return <Heart className={colorClass} size={18} />;
      case "help-circle": return <HelpCircle className={colorClass} size={18} />;
      case "user-check": return <UserCheck className={colorClass} size={18} />;
      default: return <User className={colorClass} size={18} />;
    }
  };

  const getBorderColor = (color: string) => {
    switch (color) {
      case "indigo": return "border-indigo-500/35 bg-indigo-950/20 text-indigo-400";
      case "rose": return "border-rose-500/35 bg-rose-950/20 text-rose-400";
      case "emerald": return "border-emerald-500/35 bg-emerald-950/20 text-emerald-400";
      case "amber": return "border-amber-500/35 bg-amber-950/20 text-amber-400";
      case "cyan": return "border-cyan-500/35 bg-cyan-950/20 text-cyan-400";
      default: return "border-slate-800 bg-slate-900/40 text-slate-400";
    }
  };

  const getAccentBg = (color: string) => {
    switch (color) {
      case "indigo": return "bg-indigo-500";
      case "rose": return "bg-rose-500";
      case "emerald": return "bg-emerald-500";
      case "amber": return "bg-amber-500";
      case "cyan": return "bg-cyan-500";
      default: return "bg-slate-500";
    }
  };

  return (
    <div className="flex flex-col gap-5 bg-slate-900 rounded-xl p-5 border border-slate-800 text-slate-200">
      {/* Dossier Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
        <h2 className="font-sans font-bold text-sm text-white tracking-wide uppercase flex items-center gap-2">
          <User size={16} className="text-indigo-400" />
          Character Profiles & Subtext
        </h2>
        <span className="font-sans text-[10px] text-slate-500 bg-slate-950 px-2 py-0.5 rounded">
          PSYCH-FILE
        </span>
      </div>

      {/* Tabs list */}
      <div className="flex flex-wrap gap-1.5">
        {CHARACTER_PROFILES.map((c) => {
          const isActive = c.id === selectedCharId;
          const statusColors = getBorderColor(c.accentColor);
          
          return (
            <button
              key={c.id}
              onClick={() => {
                setSelectedCharId(c.id);
                setDialoguePrompt("");
                setGeneratedDialogue("");
                setParentheticalSuggestion("");
                setApiError(null);
              }}
              className={`font-sans text-[11px] font-medium py-1.5 px-3 rounded-lg transition-all border ${
                isActive 
                  ? `${statusColors} font-semibold border-current` 
                  : "bg-slate-950/40 border-slate-800/50 hover:bg-slate-800 hover:border-slate-700 text-slate-400"
              }`}
            >
              {c.name}
            </button>
          );
        })}
      </div>

      {/* Character Profile details */}
      <div className="flex flex-col gap-4 bg-slate-950/40 border border-slate-800/50 rounded-xl p-4">
        {/* Header Block */}
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="flex items-center gap-1.5">
              {getIcon(activeChar.avatarIcon, `text-${activeChar.accentColor}-400`)}
              <h3 className="font-sans font-bold text-base text-white tracking-tight leading-none">
                {activeChar.fullName}
              </h3>
            </div>
            <span className="font-sans text-[10px] text-slate-400 mt-1.5 inline-block bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
              {activeChar.role}
            </span>
          </div>

          <div className="flex items-center gap-1">
            <Award size={13} className="text-amber-400" />
            <span className="font-mono text-[9px] text-slate-400 uppercase">Primary Target</span>
          </div>
        </div>

        {/* Casting / Vibe */}
        <div className="flex flex-col gap-1.5 bg-slate-900/40 p-2.5 rounded-lg border border-slate-800/30">
          <span className="font-sans text-[10px] font-semibold text-indigo-400 uppercase tracking-wider">
            Actor Guidance (The Vibe)
          </span>
          <p className="font-sans text-xs italic text-slate-300 leading-normal">
            "{activeChar.actorVibe}"
          </p>
        </div>

        {/* Narrative Motivation */}
        <div className="flex flex-col gap-1">
          <span className="font-sans text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
            <Target size={11} className="text-rose-400" />
            Core Psychological Motivation
          </span>
          <p className="font-sans text-xs text-slate-300 leading-relaxed">
            {activeChar.motivation}
          </p>
        </div>

        {/* Full Bio */}
        <div className="flex flex-col gap-1">
          <span className="font-sans text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
            Background Overview
          </span>
          <p className="font-sans text-xs text-slate-400 leading-relaxed">
            {activeChar.description}
          </p>
        </div>

        {/* Traits with value progress bars */}
        <div className="flex flex-col gap-2.5 pt-2 border-t border-slate-800/60">
          <span className="font-sans text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            Psychological Metrics
          </span>

          <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
            {activeChar.traits.map((t) => (
              <div key={t.name} className="flex flex-col gap-1">
                <div className="flex justify-between text-[10px]">
                  <span className="text-slate-400 font-sans">{t.name}</span>
                  <span className="text-slate-200 font-mono font-semibold">{t.value}%</span>
                </div>
                <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
                  <div 
                    className={`${getAccentBg(activeChar.accentColor)} h-full rounded-full`}
                    style={{ width: `${t.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Dynamic Dialogue Generator with Gemini */}
      <div className="flex flex-col gap-3 bg-slate-950/60 border border-slate-800 rounded-xl p-4 mt-1">
        <h3 className="font-sans font-semibold text-xs text-white flex items-center gap-1.5">
          <Sparkles size={13} className="text-indigo-400" />
          AI Dialogue Sandbox
        </h3>
        
        <p className="font-sans text-[11px] text-slate-400 leading-normal">
          Prompt the character to say something in character based on your scenario:
        </p>

        <div className="flex gap-2">
          <input
            type="text"
            value={dialoguePrompt}
            onChange={(e) => setDialoguePrompt(e.target.value)}
            placeholder={`e.g., How does ${activeChar.name} react if they find out about the trap?`}
            className="flex-grow font-sans text-xs bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-indigo-500"
            onKeyDown={(e) => {
              if (e.key === "Enter") handleGenerateDialogue();
            }}
          />
          <button
            onClick={handleGenerateDialogue}
            disabled={isGenerating || !dialoguePrompt.trim()}
            className="font-sans text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1 shrink-0"
          >
            {isGenerating ? "Thinking..." : "Generate"}
          </button>
        </div>

        {apiError && (
          <div className="font-sans text-[10px] text-rose-400 bg-rose-950/20 border border-rose-900/30 p-2 rounded-lg mt-1 leading-normal">
            {apiError}
          </div>
        )}

        {generatedDialogue && (
          <div className="flex flex-col gap-2 bg-slate-900/80 border border-slate-800 p-3 rounded-lg mt-1 animate-fade-in">
            <div className="flex justify-between items-center border-b border-slate-800/40 pb-1.5">
              <span className="font-mono text-[9px] font-bold text-indigo-400 tracking-wider">
                {activeChar.name} SCREENPLAY EXCERPT
              </span>
              {parentheticalSuggestion && (
                <span className="font-sans italic text-[10px] text-slate-500">
                  ({parentheticalSuggestion})
                </span>
              )}
            </div>

            <p className="font-mono text-xs text-amber-200 leading-relaxed italic py-1 pl-2 border-l-2 border-indigo-500/40">
              "{generatedDialogue}"
            </p>

            {onRefineDialogueApply && (
              <div className="flex justify-end pt-1">
                <button
                  onClick={() => onRefineDialogueApply(activeChar.name, generatedDialogue)}
                  className="font-sans text-[10px] font-bold bg-slate-800 hover:bg-slate-700 text-indigo-300 border border-indigo-500/20 px-2 py-1 rounded transition-all flex items-center gap-1"
                >
                  <MessageSquare size={10} />
                  Inject into active scene
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
