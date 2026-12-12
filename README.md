# Gemini Inline Diagrams

Makes Gemini draw clean, Claude-style diagrams **inside the chat**, instead of generating slow Nano Banana images or dumping SVG code.

![DFA diagram](preview-dfa.png)

It has two parts:

| Part | What it does |
|---|---|
| `gemini-skill/SKILL.md` | A Gemini skill that makes Gemini write every diagram as SVG code in a fixed dark style (steps, loops, pipelines, data splits, neural nets, state machines, graphs, plots). |
| `extension/` | A Chrome/Brave extension that finds those SVG code blocks and draws them as pictures in place, with a "Show code" toggle. |

## Setup

### 1. Install the extension
1. Download or clone this repo.
2. Open `chrome://extensions` (or `brave://extensions`).
3. Turn on **Developer mode**.
4. Click **Load unpacked** and pick the `extension` folder.
5. Reload gemini.google.com.

### 2. Add the skill to Gemini
1. Zip the `gemini-skill` folder's `SKILL.md` (SKILL.md must be at the top of the zip).
2. In Gemini: **Skills → Create → Upload**, pick the zip.

### 3. Add this to "Instructions for Gemini"
```
For diagrams, plots or concept pictures: never use image generation. Write them as SVG inside an html code block (never raw SVG in the text) using the concept-diagrams skill and its dark style exactly (no white backgrounds or custom colors), between explanation paragraphs.
```

Then ask things like: *"explain PCA, draw the diagrams as SVG"*.

## How it stays safe
- Runs only on gemini.google.com and asks for no permissions.
- Each SVG is drawn in a sandboxed extension frame with its own origin, so it can't touch the Gemini page or your session.
- Scripts, network access, event handlers, links and external references are blocked or stripped before drawing.
- Nothing is sent anywhere.

## Limits
- Works in desktop Chrome/Brave (including Gemini installed as a web app from the browser), not in the native Gemini desktop or phone app.
- Gemini sometimes still picks Nano Banana; avoid the words "image"/"picture" and say "as SVG".

![Extension preview](preview-extension.png)
