import { useState } from "react";
import { Sparkles, RefreshCw, PenTool, Download, Trash, Check, AlertCircle, FileText } from "lucide-react";
import { ScreenplayScene, ActName } from "../types";

interface WriterDeskProps {
  currentSceneCount: number;
  activeScene: ScreenplayScene | null;
  onSceneGenerated: (newScene: any) => void;
  onUpdateActiveDialogue: (elementId: string, newText: string) => void;
  onResetToDefault: () => void;
  onExportScript: () => void;
}

export default function WriterDesk({
  currentSceneCount,
  activeScene,
  onSceneGenerated,
  onUpdateActiveDialogue,
  onResetToDefault,
  onExportScript
}: WriterDeskProps) {
  // Scene generation states
  const [scenePrompt, setScenePrompt] = useState<string>("");
  const [sceneMood, setSceneMood] = useState<string>("Tense & Psychological");
  const [selectedChars, setSelectedChars] = useState<string[]>(["AVINASH"]);
  const [isGeneratingScene, setIsGeneratingScene] = useState<boolean>(false);
  const [sceneGenError, setSceneGenError] = useState<string | null>(null);

  // Dialogue refiner states
  const [activeElementId, setActiveElementId] = useState<string>("");
  const [dialogueToRefine, setDialogueToRefine] = useState<string>("");
  const [refinementInstruction, setRefinementInstruction] = useState<string>("");
  const [isRefiningDialogue, setIsRefiningDialogue] = useState<boolean>(false);
  const [refinedOutput, setRefinedOutput] = useState<{
    refinedDialogue: string;
    parenthetical: string;
    explanation: string;
  } | null>(null);
  const [dialogueRefineError, setDialogueRefineError] = useState<string | null>(null);

  // Character list for checkboxes
  const AVAILABLE_CHARACTERS = ["AVINASH", "ALEX", "RUKMINI", "BHAVANA", "RAO"];

  // Populate dialogue block if active scene elements are clicked
  const handleLoadActiveDialogue = () => {
    if (!activeScene) return;
    const dialogueElements = activeScene.elements.filter((e) => e.type === "dialogue");
    if (dialogueElements.length > 0) {
      setActiveElementId(dialogueElements[0].id);
      setDialogueToRefine(dialogueElements[0].text);
    }
  };

  const handleToggleChar = (char: string) => {
    setSelectedChars((prev) => 
      prev.includes(char) 
        ? prev.filter((c) => c !== char) 
        : [...prev, char]
    );
  };

  const handleGenerateScene = async () => {
    if (!scenePrompt.trim()) return;
    setIsGeneratingScene(true);
    setSceneGenError(null);

    try {
      const response = await fetch("/api/generate-scene", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: scenePrompt,
          mood: sceneMood,
          characters: selectedChars,
          currentSceneCount,
          context: activeScene ? `We are currently viewing the scene under "${activeScene.act}" where ${activeScene.slugline} is active.` : ""
        })
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Failed to generate scene.");
      }

      const sceneData = await response.json();
      onSceneGenerated(sceneData);
      setScenePrompt(""); // reset
    } catch (err: any) {
      console.error(err);
      setSceneGenError(err.message || "Failed to draft scene. Please ensure server has API key.");
    } finally {
      setIsGeneratingScene(false);
    }
  };

  const handleRefineDialogue = async () => {
    if (!dialogueToRefine.trim()) return;
    setIsRefiningDialogue(true);
    setDialogueRefineError(null);
    setRefinedOutput(null);

    const characterName = activeScene?.elements.find((e) => e.id === activeElementId)?.character || "AVINASH";

    try {
      const response = await fetch("/api/refine-dialogue", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          character: characterName,
          dialogue: dialogueToRefine,
          instruction: refinementInstruction
        })
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Failed to refine dialogue.");
      }

      const refineData = await response.json();
      setRefinedOutput(refineData);
    } catch (err: any) {
      console.error(err);
      setDialogueRefineError(err.message || "Failed to edit dialogue.");
    } finally {
      setIsRefiningDialogue(false);
    }
  };

  const handleApplyRefined = () => {
    if (!refinedOutput || !activeElementId) return;
    onUpdateActiveDialogue(activeElementId, refinedOutput.refinedDialogue);
    // Clear state
    setDialogueToRefine("");
    setRefinementInstruction("");
    setRefinedOutput(null);
    setActiveElementId("");
  };

  return (
    <div className="flex flex-col gap-5 bg-slate-900 rounded-xl p-5 border border-slate-800 text-slate-200">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
        <h2 className="font-sans font-bold text-sm text-white tracking-wide uppercase flex items-center gap-2">
          <PenTool size={16} className="text-indigo-400" />
          Writer's Desk & Script Doctor
        </h2>
        <span className="font-sans text-[10px] text-slate-500 bg-slate-950 px-2 py-0.5 rounded">
          CO-WRITER
        </span>
      </div>

      {/* Screenplay Exporter / Reset */}
      <div className="grid grid-cols-2 gap-2.5">
        <button
          onClick={onExportScript}
          className="font-sans text-xs font-semibold bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white py-2 px-3 rounded-lg transition-all border border-indigo-500/10 flex items-center justify-center gap-1.5 shadow"
        >
          <Download size={13} />
          Export Script
        </button>
        <button
          onClick={onResetToDefault}
          className="font-sans text-xs font-semibold bg-slate-950/40 hover:bg-slate-800 text-slate-400 py-2 px-3 rounded-lg transition-all border border-slate-800/80 flex items-center justify-center gap-1.5"
        >
          <Trash size={13} />
          Reset Draft
        </button>
      </div>

      {/* 1. Scene Generator Box */}
      <div className="flex flex-col gap-3 bg-slate-950/40 border border-slate-800/60 rounded-xl p-4">
        <h3 className="font-sans font-bold text-xs text-white flex items-center gap-1.5">
          <Sparkles size={13} className="text-indigo-400" />
          AI Scene Draft Generator
        </h3>
        
        <p className="font-sans text-[11px] text-slate-400 leading-normal">
          Describe a scenario and append a brand-new professional scene into the timeline:
        </p>

        {/* Input */}
        <div className="flex flex-col gap-2.5">
          <textarea
            value={scenePrompt}
            onChange={(e) => setScenePrompt(e.target.value)}
            placeholder="e.g., Avinash and Rao are sitting on the porch as the evening rain starts. Rao hands him his grandfather's soccer cleats..."
            className="w-full h-18 font-sans text-xs bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-indigo-500 resize-none"
          />

          {/* Mood Select */}
          <div className="flex flex-col gap-1.5">
            <label className="font-sans text-[10px] text-slate-500 font-bold uppercase tracking-wider">Scene Mood</label>
            <select
              value={sceneMood}
              onChange={(e) => setSceneMood(e.target.value)}
              className="font-sans text-xs bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-slate-200 focus:outline-none focus:border-indigo-500"
            >
              <option value="Tense & Psychological">Tense & Psychological</option>
              <option value="Melancholic & Reflective">Melancholic & Reflective</option>
              <option value="Triumphant & Motivating">Triumphant & Motivating</option>
              <option value="Intimate & Guarded">Intimate & Guarded</option>
              <option value="Shattering Betrayal">Shattering Betrayal</option>
            </select>
          </div>

          {/* Characters checkbox */}
          <div className="flex flex-col gap-1.5">
            <label className="font-sans text-[10px] text-slate-500 font-bold uppercase tracking-wider">Cast in Scene</label>
            <div className="flex flex-wrap gap-1.5">
              {AVAILABLE_CHARACTERS.map((char) => {
                const isSelected = selectedChars.includes(char);
                return (
                  <button
                    key={char}
                    onClick={() => handleToggleChar(char)}
                    className={`font-sans text-[9px] font-bold px-2 py-1 rounded transition-all border ${
                      isSelected
                        ? "bg-indigo-600/20 text-indigo-300 border-indigo-500/30"
                        : "bg-slate-900 border-slate-800/40 text-slate-500"
                    }`}
                  >
                    {char}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            onClick={handleGenerateScene}
            disabled={isGeneratingScene || !scenePrompt.trim()}
            className="w-full font-sans text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white py-2 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-1.5 shadow mt-1"
          >
            {isGeneratingScene ? (
              <>
                <RefreshCw size={13} className="animate-spin" />
                Drafting Scene Elements...
              </>
            ) : (
              <>
                <Sparkles size={13} />
                Compile Scene & Append
              </>
            )}
          </button>
        </div>

        {sceneGenError && (
          <div className="font-sans text-[10px] text-rose-400 bg-rose-950/20 border border-rose-900/30 p-2 rounded-lg mt-1 flex gap-1.5 items-start">
            <AlertCircle size={12} className="shrink-0 mt-0.5" />
            <span>{sceneGenError}</span>
          </div>
        )}
      </div>

      {/* 2. Dialogue Refiner */}
      <div className="flex flex-col gap-3 bg-slate-950/40 border border-slate-800/60 rounded-xl p-4">
        <h3 className="font-sans font-bold text-xs text-white flex items-center gap-1.5">
          <PenTool size={13} className="text-cyan-400" />
          Dialogue Refiner & Script Doctor
        </h3>
        
        <p className="font-sans text-[11px] text-slate-400 leading-normal">
          Select dialogue from the active scene to polish subtext and physical beats:
        </p>

        {activeScene ? (
          <div className="flex flex-col gap-2.5">
            {/* Quick selector of active dialogue elements */}
            <div className="flex flex-col gap-1">
              <label className="font-sans text-[9px] text-slate-500 font-bold uppercase tracking-wider">Active Lines to Polish</label>
              {activeScene.elements.filter((e) => e.type === "dialogue").length > 0 ? (
                <div className="flex flex-col gap-1 border border-slate-800/50 rounded-lg max-h-24 overflow-y-auto bg-slate-900/30 p-1">
                  {activeScene.elements
                    .filter((e) => e.type === "dialogue")
                    .map((element) => {
                      const isSelected = element.id === activeElementId;
                      return (
                        <button
                          key={element.id}
                          onClick={() => {
                            setActiveElementId(element.id);
                            setDialogueToRefine(element.text);
                            setRefinedOutput(null);
                          }}
                          className={`w-full text-left font-mono text-[10px] p-1.5 rounded transition-all truncate ${
                            isSelected
                              ? "bg-indigo-950/45 text-indigo-300 font-semibold"
                              : "text-slate-400 hover:bg-slate-800/50"
                          }`}
                        >
                          <span className="font-bold text-indigo-400">{element.character}:</span> "{element.text}"
                        </button>
                      );
                    })}
                </div>
              ) : (
                <span className="text-[10px] text-slate-500 font-sans italic">No dialogues present in this scene.</span>
              )}
            </div>

            {/* Editing field */}
            {activeElementId && (
              <div className="flex flex-col gap-2 bg-slate-900/20 p-2.5 rounded-lg border border-slate-800/40 mt-0.5">
                <div className="flex flex-col gap-1">
                  <span className="font-sans text-[9px] text-slate-500">ORIGINAL DIALOGUE</span>
                  <p className="font-mono text-[11px] text-slate-300 leading-normal italic pl-2 border-l-2 border-slate-800">
                    "{dialogueToRefine}"
                  </p>
                </div>

                <div className="flex flex-col gap-1 mt-1.5">
                  <label className="font-sans text-[9px] text-slate-500 font-bold uppercase tracking-wider">Refinement Directives</label>
                  <input
                    type="text"
                    value={refinementInstruction}
                    onChange={(e) => setRefinementInstruction(e.target.value)}
                    placeholder="e.g., Make it sound incredibly cold and final."
                    className="font-sans text-xs bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <button
                  onClick={handleRefineDialogue}
                  disabled={isRefiningDialogue || !refinementInstruction.trim()}
                  className="font-sans text-xs font-semibold bg-cyan-700/80 hover:bg-cyan-600 text-white py-1.5 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-1.5 mt-1"
                >
                  {isRefiningDialogue ? (
                    <>
                      <RefreshCw size={12} className="animate-spin" />
                      Polishing Dialogue...
                    </>
                  ) : (
                    "Apply Script Doctor"
                  )}
                </button>
              </div>
            )}

            {dialogueRefineError && (
              <div className="font-sans text-[10px] text-rose-400 bg-rose-950/20 border border-rose-900/30 p-2 rounded-lg mt-1">
                {dialogueRefineError}
              </div>
            )}

            {refinedOutput && (
              <div className="flex flex-col gap-2.5 bg-slate-900/80 border border-slate-800 p-3 rounded-lg mt-1 animate-fade-in text-xs">
                <div className="flex flex-col gap-1">
                  <span className="font-mono text-[9px] font-bold text-cyan-400 uppercase tracking-wider">
                    DOCTOR'S REVISION
                  </span>
                  
                  {refinedOutput.parenthetical && (
                    <span className="font-sans italic text-[10px] text-slate-500">
                      ({refinedOutput.parenthetical})
                    </span>
                  )}
                  
                  <p className="font-mono text-[11px] text-amber-200 leading-normal font-semibold mt-1">
                    "{refinedOutput.refinedDialogue}"
                  </p>
                </div>

                <div className="bg-slate-950/40 p-2 rounded text-[10px] text-slate-400 leading-relaxed border-t border-slate-800/40">
                  <span className="font-bold text-slate-300">Analysis:</span> {refinedOutput.explanation}
                </div>

                <button
                  onClick={handleApplyRefined}
                  className="w-full font-sans text-[11px] font-bold bg-emerald-600 hover:bg-emerald-500 text-white py-1.5 rounded-md transition-all flex items-center justify-center gap-1.5"
                >
                  <Check size={12} />
                  Overwrite Original Dialogue
                </button>
              </div>
            )}
          </div>
        ) : (
          <span className="text-[10px] text-slate-500 font-sans italic">Select a scene to activate the dialogue refiner.</span>
        )}
      </div>
    </div>
  );
}
