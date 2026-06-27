import { useState, useEffect } from "react";
import { 
  Eye, 
  Edit2, 
  Sparkles, 
  BookOpen, 
  Award, 
  Settings, 
  Undo, 
  FileText, 
  HelpCircle, 
  Download, 
  User, 
  PlusCircle, 
  Trophy, 
  Heart, 
  CheckCircle,
  AlertCircle
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ScreenplayScene, ActName, SceneElement } from "./types";
import { INITIAL_SCENES } from "./data/screenplayData";
import SidebarRoadmap from "./components/SidebarRoadmap";
import CharacterDossier from "./components/CharacterDossier";
import WriterDesk from "./components/WriterDesk";

export default function App() {
  // Screenplay State (loaded from localStorage or initialized with defaults)
  const [scenes, setScenes] = useState<ScreenplayScene[]>([]);
  const [activeSceneId, setActiveSceneId] = useState<string>("scene_1");
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [highlightedChar, setHighlightedChar] = useState<string | null>(null);
  
  // Right sidebar tab state
  const [activeRightTab, setActiveRightTab] = useState<"writer" | "profiles">("writer");

  // Inline element editing state
  const [editingElementId, setEditingElementId] = useState<string | null>(null);
  const [editingElementValue, setEditingElementValue] = useState<string>("");

  // Notifications or toast alerts
  const [alertMessage, setAlertMessage] = useState<{ type: "success" | "error" | "info"; text: string } | null>(null);

  // Initialize draft from LocalStorage on mount
  useEffect(() => {
    const savedDraft = localStorage.getItem("true_victory_screenplay_draft");
    if (savedDraft) {
      try {
        setScenes(JSON.parse(savedDraft));
      } catch (e) {
        console.error("Failed to parse saved script draft:", e);
        setScenes(INITIAL_SCENES);
      }
    } else {
      setScenes(INITIAL_SCENES);
    }
  }, []);

  // Save screenplay draft to LocalStorage whenever it changes
  const saveDraft = (updatedScenes: ScreenplayScene[]) => {
    setScenes(updatedScenes);
    localStorage.setItem("true_victory_screenplay_draft", JSON.stringify(updatedScenes));
  };

  // Toast Helper
  const triggerToast = (text: string, type: "success" | "error" | "info" = "success") => {
    setAlertMessage({ type, text });
    setTimeout(() => {
      setAlertMessage(null);
    }, 4500);
  };

  // Handlers for active scene
  const activeScene = scenes.find((s) => s.id === activeSceneId) || scenes[0] || null;

  const handleSelectScene = (sceneId: string) => {
    setActiveSceneId(sceneId);
    setEditingElementId(null);
  };

  // Reset script draft to default sequence
  const handleResetDraft = () => {
    if (window.confirm("Are you sure you want to reset your draft? This will erase all custom scenes and dialogue changes.")) {
      saveDraft(INITIAL_SCENES);
      setActiveSceneId("scene_1");
      setEditingElementId(null);
      triggerToast("Screenplay restored to official default draft.", "info");
    }
  };

  // Add a newly generated AI scene
  const handleSceneGenerated = (newSceneData: any) => {
    // Structure scene data into ScreenplayScene
    const newSceneNumber = scenes.length + 1;
    const sceneElements: SceneElement[] = newSceneData.elements.map((el: any, index: number) => ({
      id: `gen_el_${Date.now()}_${index}`,
      type: el.type,
      character: el.character ? el.character.toUpperCase() : undefined,
      text: el.text
    }));

    const formattedScene: ScreenplayScene = {
      id: `custom_scene_${Date.now()}`,
      sceneNumber: newSceneNumber,
      act: "Act 4: Rise & Rebuilding", // Default group for added custom blocks
      slugline: newSceneData.slugline,
      actionIntro: newSceneData.actionIntro,
      elements: sceneElements,
      writerNotes: newSceneData.writerNotes,
      pageNumber: Math.round(scenes[scenes.length - 1].pageNumber + 2.5),
      isCustom: true
    };

    const updated = [...scenes, formattedScene];
    saveDraft(updated);
    setActiveSceneId(formattedScene.id);
    triggerToast(`Scene ${newSceneNumber} successfully compiled and appended!`, "success");
  };

  // Edit screenplay element text inline
  const handleStartInlineEdit = (elementId: string, currentValue: string) => {
    if (!isEditing) return;
    setEditingElementId(elementId);
    setEditingElementValue(currentValue);
  };

  const handleSaveInlineEdit = (sceneId: string, elementId: string) => {
    if (!editingElementValue.trim()) return;
    
    const updated = scenes.map((scene) => {
      if (scene.id === sceneId) {
        // Check if modifying slugline
        if (elementId === "slugline") {
          return { ...scene, slugline: editingElementValue.toUpperCase() };
        }
        // Check if modifying actionIntro
        if (elementId === "actionIntro") {
          return { ...scene, actionIntro: editingElementValue };
        }
        // Check if modifying writerNotes
        if (elementId === "writerNotes") {
          return { ...scene, writerNotes: editingElementValue };
        }
        // Modifying sequence elements
        const updatedElements = scene.elements.map((el) => {
          if (el.id === elementId) {
            return { ...el, text: editingElementValue };
          }
          return el;
        });
        return { ...scene, elements: updatedElements };
      }
      return scene;
    });

    saveDraft(updated);
    setEditingElementId(null);
    triggerToast("Element updated successfully.", "success");
  };

  // Replace active dialogue block from doctor refinements
  const handleUpdateActiveDialogue = (elementId: string, newText: string) => {
    const updated = scenes.map((scene) => {
      if (scene.id === activeSceneId) {
        const updatedElements = scene.elements.map((el) => {
          if (el.id === elementId) {
            return { ...el, text: newText };
          }
          return el;
        });
        return { ...scene, elements: updatedElements };
      }
      return scene;
    });

    saveDraft(updated);
    triggerToast("Dialogue line updated via script doctor.", "success");
  };

  // Export fully formatted Screenplay draft as a beautifully indented text document
  const handleExportScript = () => {
    let output = "";
    output += "=========================================================================\n";
    output += "                               TRUE VICTORY                              \n";
    output += "                                                                         \n";
    output += "                      A Sports Drama & Psychological Thriller            \n";
    output += "                               Screenplay                                \n";
    output += "=========================================================================\n\n";
    output += "THEME: True strength is not physical power, but emotional self-respect.\n\n";

    scenes.forEach((scene) => {
      output += `\n\nSCENE ${scene.sceneNumber} - ${scene.act.toUpperCase()}\n`;
      output += "-------------------------------------------------------------------------\n";
      output += `${scene.slugline}\n\n`;
      output += `${scene.actionIntro}\n\n`;

      scene.elements.forEach((el) => {
        if (el.type === "action") {
          output += `${el.text}\n\n`;
        } else if (el.type === "character") {
          output += `                          ${el.text.toUpperCase()}\n`;
        } else if (el.type === "parenthetical") {
          output += `                        (${el.text})\n`;
        } else if (el.type === "dialogue") {
          if (el.character) {
            output += `                          ${el.character.toUpperCase()}\n`;
          }
          output += `                  "${el.text}"\n\n`;
        }
      });

      if (scene.writerNotes) {
        output += `[DIRECTOR'S ANALYSIS: ${scene.writerNotes}]\n\n`;
      }
      output += `\n                                                        [Page ${scene.pageNumber}]\n\n`;
    });

    const blob = new Blob([output], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "True_Victory_Screenplay_Draft.txt");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    triggerToast("Screenplay draft (.txt) successfully downloaded!", "success");
  };

  // Trigger from character dossier to inject dialogue line into the active scene
  const handleInjectDossierDialogue = (characterName: string, text: string) => {
    if (!activeScene) {
      triggerToast("Please select an active scene to inject dialogue into.", "error");
      return;
    }

    const newElement: SceneElement = {
      id: `injected_el_${Date.now()}`,
      type: "dialogue",
      character: characterName,
      text: text
    };

    const updated = scenes.map((scene) => {
      if (scene.id === activeSceneId) {
        return {
          ...scene,
          elements: [...scene.elements, newElement]
        };
      }
      return scene;
    });

    saveDraft(updated);
    triggerToast(`Injected dialogue line into ${activeScene.slugline}`, "success");
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col font-sans select-none overflow-x-hidden antialiased text-slate-100">
      
      {/* Toast Alert Banner */}
      <AnimatePresence>
        {alertMessage && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 py-2.5 px-4 rounded-xl shadow-2xl border text-xs font-semibold ${
              alertMessage.type === "success" 
                ? "bg-emerald-950/90 text-emerald-300 border-emerald-500/30" 
                : alertMessage.type === "error"
                  ? "bg-rose-950/90 text-rose-300 border-rose-500/30"
                  : "bg-indigo-950/90 text-indigo-300 border-indigo-500/30"
            }`}
          >
            {alertMessage.type === "success" ? <CheckCircle size={15} /> : <AlertCircle size={15} />}
            <span>{alertMessage.text}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Screenplay Workspace Header */}
      <header className="h-16 border-b border-slate-900 bg-slate-950 px-6 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg bg-gradient-to-tr from-indigo-600 to-indigo-500 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
            <Trophy size={18} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display font-bold text-sm tracking-wide uppercase text-white">
                TRUE VICTORY
              </span>
              <span className="font-sans text-[9px] bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded-full px-2 py-0.5">
                ACTIVE PRODUCTION DRAFT
              </span>
            </div>
            <p className="font-sans text-[10px] text-slate-500">
              Interactive Screenplay Reader & AI Writer Console
            </p>
          </div>
        </div>

        {/* Global Controls */}
        <div className="flex items-center gap-4">
          
          {/* Table Read character highlighter */}
          <div className="hidden sm:flex items-center gap-1 bg-slate-900/50 p-1 rounded-lg border border-slate-800">
            <span className="font-sans text-[10px] text-slate-500 px-2 font-bold uppercase tracking-wider">Highlight Role:</span>
            <button
              onClick={() => setHighlightedChar(null)}
              className={`font-sans text-[10px] px-2.5 py-1 rounded-md transition-all ${
                highlightedChar === null 
                  ? "bg-slate-800 text-white font-medium" 
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              All
            </button>
            <button
              onClick={() => setHighlightedChar("AVINASH")}
              className={`font-sans text-[10px] px-2.5 py-1 rounded-md transition-all ${
                highlightedChar === "AVINASH" 
                  ? "bg-indigo-950 text-indigo-300 font-semibold border border-indigo-500/20" 
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Avinash
            </button>
            <button
              onClick={() => setHighlightedChar("ALEX")}
              className={`font-sans text-[10px] px-2.5 py-1 rounded-md transition-all ${
                highlightedChar === "ALEX" 
                  ? "bg-rose-950 text-rose-300 font-semibold border border-rose-500/20" 
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Alex
            </button>
            <button
              onClick={() => setHighlightedChar("RUKMINI")}
              className={`font-sans text-[10px] px-2.5 py-1 rounded-md transition-all ${
                highlightedChar === "RUKMINI" 
                  ? "bg-emerald-950 text-emerald-300 font-semibold border border-emerald-500/20" 
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Rukmini
            </button>
          </div>

          {/* Mode Switcher: Reader vs Editor */}
          <div className="flex items-center bg-slate-900 rounded-lg p-1 border border-slate-800">
            <button
              onClick={() => {
                setIsEditing(false);
                setEditingElementId(null);
              }}
              className={`flex items-center gap-1 font-sans text-xs font-semibold py-1.5 px-3 rounded-md transition-all ${
                !isEditing 
                  ? "bg-indigo-600 text-white shadow-md" 
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <Eye size={13} />
              Read
            </button>
            <button
              onClick={() => setIsEditing(true)}
              className={`flex items-center gap-1 font-sans text-xs font-semibold py-1.5 px-3 rounded-md transition-all ${
                isEditing 
                  ? "bg-indigo-600 text-white shadow-md" 
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <Edit2 size={13} />
              Edit
            </button>
          </div>
        </div>
      </header>

      {/* Main Workspace Frame */}
      <div className="flex-grow flex flex-col lg:flex-row overflow-hidden">
        
        {/* Left column: roadmap timeline & mixer */}
        <SidebarRoadmap 
          scenes={scenes}
          activeSceneId={activeSceneId}
          onSelectScene={handleSelectScene}
          onAddCustomScene={() => {}}
        />

        {/* Center column: Screenplay Sheet paper reader */}
        <main className="flex-grow bg-slate-950 overflow-y-auto px-4 py-8 flex flex-col items-center">
          
          {activeScene ? (
            <div className="w-full max-w-[700px] flex flex-col gap-6">
              
              {/* Act Header Label */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-2 px-1">
                <span className="font-display font-bold text-xs tracking-wider text-indigo-400 uppercase">
                  {activeScene.act}
                </span>
                <span className="font-mono text-xs text-slate-500">
                  Page {activeScene.pageNumber}
                </span>
              </div>

              {/* Dynamic instruction notice for Live-Edit */}
              {isEditing && (
                <div className="bg-amber-950/20 border border-amber-500/20 p-3 rounded-xl flex items-start gap-2.5">
                  <AlertCircle size={15} className="text-amber-400 shrink-0 mt-0.5" />
                  <p className="font-sans text-[11px] text-amber-300 leading-normal">
                    <strong>Script Editing Mode Active:</strong> Click any line, parenthetical, action, or slugline directly on the white sheet to rewrite the dialogue live!
                  </p>
                </div>
              )}

              {/* The Screenplay Paper Sheet */}
              <div id="screenplay-canvas" className="screenplay-paper w-full rounded-2xl p-8 sm:p-14 border border-slate-800 min-h-[750px] relative transition-all duration-300">
                
                {/* Scene Header/Slugline */}
                <div 
                  className={`slugline-format relative group ${isEditing ? "hover:bg-amber-100 cursor-pointer p-1 rounded border border-dashed border-amber-300" : ""}`}
                  onClick={() => handleStartInlineEdit("slugline", activeScene.slugline)}
                >
                  {editingElementId === "slugline" ? (
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={editingElementValue}
                        onChange={(e) => setEditingElementValue(e.target.value)}
                        className="font-mono text-sm uppercase bg-white border border-indigo-500 p-1 rounded flex-grow text-slate-900"
                        onKeyDown={(e) => e.key === "Enter" && handleSaveInlineEdit(activeScene.id, "slugline")}
                        autoFocus
                      />
                      <button 
                        onClick={() => handleSaveInlineEdit(activeScene.id, "slugline")}
                        className="bg-emerald-600 hover:bg-emerald-500 text-white px-2 py-0.5 rounded text-xs"
                      >
                        Save
                      </button>
                    </div>
                  ) : (
                    activeScene.slugline
                  )}
                  {isEditing && editingElementId !== "slugline" && (
                    <span className="absolute -top-4 right-1 text-[9px] text-amber-600 bg-amber-100 px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">Edit slugline</span>
                  )}
                </div>

                {/* Opening Scene Intro Action */}
                <div 
                  className={`action-format relative group ${isEditing ? "hover:bg-amber-100 cursor-pointer p-1 rounded border border-dashed border-amber-300" : ""}`}
                  onClick={() => handleStartInlineEdit("actionIntro", activeScene.actionIntro)}
                >
                  {editingElementId === "actionIntro" ? (
                    <div className="flex flex-col gap-2">
                      <textarea
                        value={editingElementValue}
                        onChange={(e) => setEditingElementValue(e.target.value)}
                        className="font-mono text-xs bg-white border border-indigo-500 p-1.5 rounded w-full text-slate-900 resize-none h-20"
                        autoFocus
                      />
                      <div className="flex justify-end gap-1.5">
                        <button 
                          onClick={() => setEditingElementId(null)}
                          className="bg-slate-300 hover:bg-slate-400 text-slate-700 px-2.5 py-0.5 rounded text-[10px]"
                        >
                          Cancel
                        </button>
                        <button 
                          onClick={() => handleSaveInlineEdit(activeScene.id, "actionIntro")}
                          className="bg-emerald-600 hover:bg-emerald-500 text-white px-2.5 py-0.5 rounded text-[10px]"
                        >
                          Save Action
                        </button>
                      </div>
                    </div>
                  ) : (
                    activeScene.actionIntro
                  )}
                  {isEditing && editingElementId !== "actionIntro" && (
                    <span className="absolute -top-4 right-1 text-[9px] text-amber-600 bg-amber-100 px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">Edit Intro</span>
                  )}
                </div>

                {/* Elements Flow (Dialogue & Actions) */}
                <div className="flex flex-col gap-1 mt-6">
                  {activeScene.elements.map((el) => {
                    const isElementEditing = editingElementId === el.id;
                    const isCharHighlighted = el.character && highlightedChar === el.character;

                    if (el.type === "action") {
                      return (
                        <div 
                          key={el.id}
                          className={`action-format relative group ${isEditing ? "hover:bg-amber-100 cursor-pointer p-1 rounded border border-dashed border-amber-300" : ""}`}
                          onClick={() => handleStartInlineEdit(el.id, el.text)}
                        >
                          {isElementEditing ? (
                            <div className="flex flex-col gap-2">
                              <textarea
                                value={editingElementValue}
                                onChange={(e) => setEditingElementValue(e.target.value)}
                                className="font-mono text-xs bg-white border border-indigo-500 p-1.5 rounded w-full text-slate-900 resize-none"
                                autoFocus
                              />
                              <div className="flex justify-end gap-1.5">
                                <button 
                                  onClick={() => setEditingElementId(null)}
                                  className="bg-slate-300 hover:bg-slate-400 text-slate-700 px-2.5 py-0.5 rounded text-[10px]"
                                >
                                  Cancel
                                </button>
                                <button 
                                  onClick={() => handleSaveInlineEdit(activeScene.id, el.id)}
                                  className="bg-emerald-600 hover:bg-emerald-500 text-white px-2.5 py-0.5 rounded text-[10px]"
                                >
                                  Save
                                </button>
                              </div>
                            </div>
                          ) : (
                            el.text
                          )}
                        </div>
                      );
                    }

                    if (el.type === "parenthetical") {
                      return (
                        <div 
                          key={el.id}
                          className={`parenthetical-format relative group ${isEditing ? "hover:bg-amber-100 cursor-pointer p-0.5 rounded border border-dashed border-amber-300" : ""}`}
                          onClick={() => handleStartInlineEdit(el.id, el.text)}
                        >
                          {isElementEditing ? (
                            <div className="flex gap-2 justify-center">
                              <input
                                type="text"
                                value={editingElementValue}
                                onChange={(e) => setEditingElementValue(e.target.value)}
                                className="font-mono text-xs bg-white border border-indigo-500 p-0.5 rounded text-slate-900 text-center"
                                autoFocus
                              />
                              <button 
                                onClick={() => handleSaveInlineEdit(activeScene.id, el.id)}
                                className="bg-emerald-600 hover:bg-emerald-500 text-white px-2 py-0.5 rounded text-[10px]"
                              >
                                Save
                              </button>
                            </div>
                          ) : (
                            `(${el.text})`
                          )}
                        </div>
                      );
                    }

                    if (el.type === "dialogue") {
                      return (
                        <div key={el.id} className="my-1.5">
                          {/* Character Speaking Title */}
                          {el.character && (
                            <div className={`character-format ${isCharHighlighted ? "text-indigo-600 font-bold scale-[1.02] underline decoration-indigo-400 decoration-2" : ""}`}>
                              {el.character}
                            </div>
                          )}
                          
                          {/* Dialogue Bubble text */}
                          <div 
                            className={`dialogue-format relative group transition-all rounded px-2.5 py-1 ${
                              isEditing 
                                ? "hover:bg-amber-100 cursor-pointer border border-dashed border-amber-300" 
                                : ""
                            } ${
                              isCharHighlighted 
                                ? "bg-indigo-50 border-l-4 border-indigo-400 py-1.5 font-medium shadow-sm scale-[1.01]" 
                                : ""
                            }`}
                            onClick={() => handleStartInlineEdit(el.id, el.text)}
                          >
                            {isElementEditing ? (
                              <div className="flex flex-col gap-2">
                                <textarea
                                  value={editingElementValue}
                                  onChange={(e) => setEditingElementValue(e.target.value)}
                                  className="font-mono text-xs bg-white border border-indigo-500 p-2 rounded w-full text-slate-900 resize-none"
                                  autoFocus
                                />
                                <div className="flex justify-end gap-1.5">
                                  <button 
                                    onClick={() => setEditingElementId(null)}
                                    className="bg-slate-300 hover:bg-slate-400 text-slate-700 px-2.5 py-0.5 rounded text-[10px]"
                                  >
                                    Cancel
                                  </button>
                                  <button 
                                    onClick={() => handleSaveInlineEdit(activeScene.id, el.id)}
                                    className="bg-emerald-600 hover:bg-emerald-500 text-white px-2.5 py-0.5 rounded text-[10px]"
                                  >
                                    Save Dialogue
                                  </button>
                                </div>
                              </div>
                            ) : (
                              `"${el.text}"`
                            )}
                          </div>
                        </div>
                      );
                    }

                    return null;
                  })}
                </div>

                {/* Page Number Footer stamp */}
                <div className="absolute bottom-6 right-10 text-[10px] tracking-wide text-slate-400">
                  Page {activeScene.pageNumber}
                </div>
              </div>

              {/* Director's Analysis & Subtext Panel */}
              {activeScene.writerNotes && (
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 flex flex-col gap-2.5 shadow-xl">
                  <h4 className="font-sans font-bold text-xs text-indigo-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Award size={14} className="text-amber-400 animate-pulse" />
                    Director's Subtext & Blocking Analysis
                  </h4>
                  
                  {isEditing && editingElementId === "writerNotes" ? (
                    <div className="flex flex-col gap-2">
                      <textarea
                        value={editingElementValue}
                        onChange={(e) => setEditingElementValue(e.target.value)}
                        className="font-mono text-xs bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-200 h-24"
                        autoFocus
                      />
                      <div className="flex justify-end gap-1.5">
                        <button onClick={() => setEditingElementId(null)} className="font-sans text-xs bg-slate-800 text-slate-400 px-3 py-1 rounded">Cancel</button>
                        <button onClick={() => handleSaveInlineEdit(activeScene.id, "writerNotes")} className="font-sans text-xs bg-indigo-600 text-white px-3 py-1 rounded">Save Notes</button>
                      </div>
                    </div>
                  ) : (
                    <p 
                      onClick={() => handleStartInlineEdit("writerNotes", activeScene.writerNotes)}
                      className={`font-sans text-xs text-slate-300 leading-relaxed italic ${isEditing ? "hover:bg-slate-850 cursor-pointer p-1 rounded" : ""}`}
                    >
                      "{activeScene.writerNotes}"
                    </p>
                  )}
                </div>
              )}

            </div>
          ) : (
            <div className="h-96 flex flex-col items-center justify-center text-slate-500">
              <FileText size={48} className="text-slate-700 animate-bounce mb-3" />
              <p className="font-sans text-sm">Loading Draft Screenplay. Please wait...</p>
            </div>
          )}

        </main>

        {/* Right column: Toggled Tab Workspace between AI desk and Character Dossier */}
        <section className="w-full lg:w-96 flex-shrink-0 flex flex-col border-l border-slate-900 bg-slate-950 max-h-screen overflow-y-auto p-5 gap-5">
          
          {/* Tab buttons */}
          <div className="flex bg-slate-900 rounded-lg p-1 border border-slate-800/85">
            <button
              onClick={() => setActiveRightTab("writer")}
              className={`flex-grow flex items-center justify-center gap-1.5 font-sans text-xs font-semibold py-2 rounded-md transition-all ${
                activeRightTab === "writer" 
                  ? "bg-slate-800 text-white shadow-sm" 
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <Sparkles size={13} className="text-indigo-400" />
              AI Writer's Desk
            </button>
            <button
              onClick={() => setActiveRightTab("profiles")}
              className={`flex-grow flex items-center justify-center gap-1.5 font-sans text-xs font-semibold py-2 rounded-md transition-all ${
                activeRightTab === "profiles" 
                  ? "bg-slate-800 text-white shadow-sm" 
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <User size={13} className="text-emerald-400" />
              Character Dossier
            </button>
          </div>

          <AnimatePresence mode="wait">
            {activeRightTab === "writer" ? (
              <motion.div
                key="writer_tab"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.15 }}
              >
                <WriterDesk 
                  currentSceneCount={scenes.length}
                  activeScene={activeScene}
                  onSceneGenerated={handleSceneGenerated}
                  onUpdateActiveDialogue={handleUpdateActiveDialogue}
                  onResetToDefault={handleResetDraft}
                  onExportScript={handleExportScript}
                />
              </motion.div>
            ) : (
              <motion.div
                key="profiles_tab"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.15 }}
              >
                <CharacterDossier 
                  onRefineDialogueApply={handleInjectDossierDialogue}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </section>

      </div>
    </div>
  );
}
