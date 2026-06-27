import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Lazy initialization of Gemini client to prevent crash on startup if key is missing
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not configured. Please add it to your environment variables.");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// Health check API
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// Server-side route to generate a screen play scene using Gemini 3.5 Flash
app.post("/api/generate-scene", async (req, res) => {
  try {
    const { prompt, mood, characters, currentSceneCount, context } = req.body;
    
    if (!prompt) {
      return res.status(400).json({ error: "A prompt or scenario is required." });
    }

    const ai = getGeminiClient();

    const systemInstruction = `
You are an award-winning Sports Drama and Psychological Thriller screenwriter.
Your task is to write a highly compelling, emotionally intense scene for a 2-hour screenplay called "True Victory" based on the user's prompt.

Keep these story constraints in mind:
- Title: True Victory
- Main Characters:
  1. Avinash: Star football playmaker. Emotionally guarded, highly disciplined, wounded by past betrayal. Speaks concisely, avoids raw emotional vulnerability unless forced.
  2. Alex: Rival football star. Driven by insecurity, ego, and revenge. Smug, manipulative, uses psychological tricks.
  3. Bhavana: A girl Alex uses to emotionally bait/trap Avinash. She is conflicted but caught in the middle.
  4. Rukmini (Anjali): Avinash's past love. She returns with regret, hoping to mend things, but carries the guilt of past betrayal from their 10th-grade year.
  5. Parents (Rao and Sumati): Avinash's loving parents. Rao is wise and grounded, Sumati is warm and protective. They provide emotional truth and help him heal.
- Theme: True strength is emotional control and self-respect, not physical dominance.

Create a single complete scene that includes:
1. A professional screenplay slugline (e.g., "INT. STADIUM LOCKER ROOM - NIGHT" or "EXT. RAIN-SWEPT FOOTBALL PITCH - DAY").
2. Striking action descriptions that emphasize body language, micro-expressions, physical tension, and psychological atmosphere.
3. Dialogue that is sharp, highly subtextual, and emotionally resonant. Avoid on-the-nose explanations; let characters speak with guarded hearts or deliberate cruelty.
4. Professional parentheticals (e.g., "(guarded)", "(smirks)", "(fighting tears)") to guide the actors.
5. Writer's Notes detailing the underlying psychological subtext of the interaction.

Output strictly in JSON format matching the schema requested.
`;

    const userPrompt = `
Generate Scene ${currentSceneCount ? currentSceneCount + 1 : "X"} based on:
Scenario: ${prompt}
Mood / Aesthetic: ${mood || "Emotional / Tense"}
Characters present: ${characters ? characters.join(", ") : "Avinash, Rukmini"}
Previous Story Context: ${context || "Avinash is trying to keep his distance but Rukmini is trying to help him recover."}

Ensure the dialogue contains beautiful lines with deep subtext.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: userPrompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            slugline: {
              type: Type.STRING,
              description: "Screenplay slugline in uppercase. e.g., EXT. FOOTBALL FIELD - DAY"
            },
            actionIntro: {
              type: Type.STRING,
              description: "Opening descriptive action paragraph painting the atmosphere, weather, visual tension, and body language."
            },
            elements: {
              type: Type.ARRAY,
              description: "Sequential list of screenplay components (dialogues, parentheticals, or secondary actions) inside the scene.",
              items: {
                type: Type.OBJECT,
                properties: {
                  type: {
                    type: Type.STRING,
                    description: "Must be 'dialogue', 'parenthetical', or 'action'"
                  },
                  character: {
                    type: Type.STRING,
                    description: "Name of the character speaking (all-caps). Omit if element is action."
                  },
                  text: {
                    type: Type.STRING,
                    description: "Dialogue text, action paragraph, or parenthetical instruction."
                  }
                },
                required: ["type", "text"]
              }
            },
            writerNotes: {
              type: Type.STRING,
              description: "Directorial notes explaining the subtext, emotional tension, and psychological undertones of this scene."
            }
          },
          required: ["slugline", "actionIntro", "elements", "writerNotes"]
        }
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response received from the AI model.");
    }

    const sceneData = JSON.parse(text);
    res.json(sceneData);
  } catch (error: any) {
    console.error("Error generating scene:", error);
    res.status(500).json({
      error: error.message || "Failed to generate screenplay scene. Please check your API key."
    });
  }
});

// Server-side route to refine a dialogue block or generate script edits
app.post("/api/refine-dialogue", async (req, res) => {
  try {
    const { character, dialogue, instruction } = req.body;
    
    if (!dialogue || !character) {
      return res.status(400).json({ error: "Character and original dialogue are required." });
    }

    const ai = getGeminiClient();

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `
You are a script doctor. Refine this screenplay dialogue for the character ${character} based on the script request.

Original Dialogue: "${dialogue}"
Refinement Request: ${instruction || "Make it more emotionally guarded, subtextual, and powerful."}

Character Context:
${character === "AVINASH" ? "Avinash is extremely disciplined, emotionally distant, and speaks in short, guarded sentences because of a traumatic betrayal in 10th grade by Anjali." : ""}
${character === "RUKMINI" || character === "ANJALI" ? "Rukmini is carrying immense guilt. She is trying to help Avinash heal, but she is terrified that he will find out she is Anjali, the one who broke his heart." : ""}
${character === "ALEX" ? "Alex is a manipulative rival with an inflated ego. He loves to make backhanded remarks to disrupt Avinash's focus." : ""}

Respond with a JSON object containing:
- "refinedDialogue": The new dialogue string (beautifully written)
- "parenthetical": A recommended physical or emotional cue for the script (e.g., "fighting back tears" or "with cold finality")
- "explanation": Brief note explaining why this change makes the scene stronger.
`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            refinedDialogue: { type: Type.STRING },
            parenthetical: { type: Type.STRING },
            explanation: { type: Type.STRING }
          },
          required: ["refinedDialogue", "parenthetical", "explanation"]
        }
      }
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error("Failed to receive feedback from the AI model.");
    }

    res.json(JSON.parse(resultText));
  } catch (error: any) {
    console.error("Error refining dialogue:", error);
    res.status(500).json({
      error: error.message || "Failed to refine dialogue."
    });
  }
});

// Integrate Vite dev server middleware or serve static built files
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in development mode with Vite HMR middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in production mode...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server successfully started. Running on port ${PORT}`);
  });
}

startServer();
