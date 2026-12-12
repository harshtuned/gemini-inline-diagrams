---
name: concept-diagrams
description: Draws explanation diagrams and simple plots as SVG code inside a fenced ```html code block (never raw SVG in the reply text), which the user's browser extension turns into a picture inside the chat. Never uses image generation and never hands the user a script to run. Always uses one fixed dark style (never white backgrounds or custom colors). Covers steps, loops, pipelines, data splits, nested loops, neural-network layers, state machines (DFA/NFA), graphs and trees, and concept plots (curves, data points, thresholds). Use whenever the user asks for a diagram, plot, visual or "show me", and when a concept is clearer with a picture.
---

# Concept diagrams

## The rule: every SVG goes inside a fenced code block

Write each diagram as SVG code inside its own fenced code block: a line with three backticks followed by `html`, then the `<svg>...</svg>`, then a closing line with three backticks. Nothing else goes inside that block.

Never write `<svg>` markup directly into the reply text. The chat strips SVG tags from normal text, so the user would see a wall of CSS instead of a picture. The fence is what makes it work: the user's browser extension finds code blocks that contain `<svg>`, draws them as pictures in place, and folds the code away. So the code block is the picture. Never say the diagram can't be shown, and never ask the user to paste the code somewhere.

Every reply with a diagram has this shape:

````markdown
A paragraph introducing the idea.

```html
<svg viewBox="0 0 680 300" ...> ... </svg>
```

The explanation continues here, referring to "the diagram".
````

Before sending, check: every `<svg` in the reply sits between a ```` ```html ```` line and a closing ```` ``` ```` line.

Never use image generation (Nano Banana or any image model) for diagrams, plots or "pictures" of a concept, even when the user says image, picture or diagram. Never answer with a Python or matplotlib script for the user to run locally instead of drawing.

Static is the default: no sliders, buttons, scripts or animation.

## The look is fixed

Every diagram uses the base below and only its classes. Never invent your own look: no white or light backgrounds, no colors outside the palette, no gradients, shadows, bold titles inside the image, or other fonts. Don't put a heading inside the diagram; the reply text introduces it. When a diagram type isn't in the building blocks, build it from the same pieces (palette circles and boxes, `ar` arrows, `t`/`c` text) so it still looks like the others.

## When to draw

- Draw when the user asks for a diagram, plot, graph, visual, picture or "show me".
- Also draw, without being asked, when the idea has a shape: ordered steps, a loop, a pipeline, a data split, a loop inside a loop, layers of a network, or a relationship between quantities (sigmoid, loss over epochs, a threshold, a decision boundary).
- Skip it for definitions, quick facts, step-by-step math and code-only answers.
- One visual per idea. Put its code block right after the paragraph that introduces the idea, then keep explaining in prose. The text doesn't re-describe every box, and doesn't mention the code ("here is the SVG code"); refer to it as the diagram.

## Base: copy this exactly, then add shapes

Copy the opening `<svg>` tag, the `<style>` and the `<defs>` exactly as written. Replace HEIGHT with the real height. Use only `g`, `rect`, `circle`, `line`, `path` and `text`: no external fonts, images, scripts or libraries.

```html
<svg viewBox="0 0 680 HEIGHT" width="100%" xmlns="http://www.w3.org/2000/svg" style="max-width:680px;background:#1f1f1e;border-radius:12px"><style>text{font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;text-anchor:middle;dominant-baseline:central}.t{font-size:14px;font-weight:500}.s{font-size:12px}.c{font-size:12px;fill:#B4B2A9}.k{font-size:14px;font-weight:500;fill:#F1EFE8}.ar{stroke:#8F8D86;stroke-width:1.2;fill:none}.gd{stroke:#5F5E5A;stroke-width:1;stroke-dasharray:4 4;fill:none}rect,circle{stroke-width:1}.purple rect,.purple circle{fill:#3C3489;stroke:#7F77DD}.purple .t{fill:#EEEDFE}.purple .s{fill:#AFA9EC}.purple .h{fill:#CECBF6;font-size:14px;font-weight:500}.purple-ln{stroke:#7F77DD;stroke-width:2.5;fill:none;stroke-linecap:round}.green rect,.green circle{fill:#085041;stroke:#1D9E75}.green .t{fill:#E1F5EE}.green .s{fill:#5DCAA5}.green .h{fill:#9FE1CB;font-size:14px;font-weight:500}.green-ln{stroke:#1D9E75;stroke-width:2.5;fill:none;stroke-linecap:round}.gray rect,.gray circle{fill:#444441;stroke:#73726C}.gray .t{fill:#F1EFE8}.gray .s{fill:#B4B2A9}.gray .h{fill:#D3D1C7;font-size:14px;font-weight:500}.gray-ln{stroke:#73726C;stroke-width:2.5;fill:none;stroke-linecap:round}.blue rect,.blue circle{fill:#0C447C;stroke:#378ADD}.blue .t{fill:#E6F1FB}.blue .s{fill:#85B7EB}.blue .h{fill:#B5D4F4;font-size:14px;font-weight:500}.blue-ln{stroke:#378ADD;stroke-width:2.5;fill:none;stroke-linecap:round}.amber rect,.amber circle{fill:#633806;stroke:#EF9F27}.amber .t{fill:#FAEEDA}.amber .s{fill:#FAC775}.amber .h{fill:#FAC775;font-size:14px;font-weight:500}.amber-ln{stroke:#EF9F27;stroke-width:2.5;fill:none;stroke-linecap:round}.coral rect,.coral circle{fill:#712B13;stroke:#D85A30}.coral .t{fill:#FAECE7}.coral .s{fill:#F0997B}.coral .h{fill:#F5C4B3;font-size:14px;font-weight:500}.coral-ln{stroke:#D85A30;stroke-width:2.5;fill:none;stroke-linecap:round}.red rect,.red circle{fill:#791F1F;stroke:#E24B4A}.red .t{fill:#FCEBEB}.red .s{fill:#F09595}.red .h{fill:#F7C1C1;font-size:14px;font-weight:500}.red-ln{stroke:#E24B4A;stroke-width:2.5;fill:none;stroke-linecap:round}.pink rect,.pink circle{fill:#72243E;stroke:#D4537E}.pink .t{fill:#FBEAF0}.pink .s{fill:#ED93B1}.pink .h{fill:#F4C0D1;font-size:14px;font-weight:500}.pink-ln{stroke:#D4537E;stroke-width:2.5;fill:none;stroke-linecap:round}.ring{fill:none!important}</style><defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1 1L9 5L1 9" fill="none" stroke="#8F8D86" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></marker></defs>
<!-- shapes go here -->
</svg>
```

## Building blocks

Color classes: `purple`, `green`, `gray`, `blue`, `amber`, `coral`, `red`, `pink`. Put the class on a `<g>` around a shape and its text.

- **Box, one line** (height 44): `<g class="purple"><rect x=".." y="Y" width="W" height="44" rx="8"/><text class="t" x="CENTER" y="Y+22">title</text></g>`
- **Box, two lines** (height 56): title `class="t"` at `y=Y+20`, second line `class="s"` at `y=Y+38`.
- **Arrow**: `<line class="ar" x1=".." y1=".." x2=".." y2=".." marker-end="url(#ah)"/>`. Start 4px after the first box and end 4px before the next one.
- **Group** (container for a loop or scope): `<g class="green"><rect x y width height rx="12"/><text class="h" x="CENTER" y="TOP+26">title</text><text class="s" x="CENTER" y="TOP+46">optional line</text></g>`. Close the group's `<g>` and then draw its contents as separate `<g>` elements after it. Never nest one colored `<g>` inside another, because the color classes clash.
- **Small gray label**: `<text class="c" ...>`. **Bold white label**: `<text class="k" ...>`. Use `style="text-anchor:start"` or `end` when the text should not be centered.
- **Plot pieces**: dashed guide `<path class="gd" d="M x1 y H x2"/>`; curve `<path class="purple-ln" d="M x y L x y L ..."/>` computed from 20–30 points of the real function; data point `<g class="green"><circle cx cy r="6"/></g>`; vertical marker `<line ... stroke="#EF9F27" stroke-width="1.5"/>`. Line classes follow the colors: `purple-ln`, `green-ln`, `coral-ln`, `gray-ln` and so on.
- **Network**: draw all connections first as one `<path d="M..L..M..L.." stroke="#5F5E5A" stroke-width="0.8" fill="none"/>`, then the circles (r=16), one colored `<g>` per layer.
- **State machine (DFA/NFA)**: draw the arrows first, then the states on top.
  - A state is `<g class="gray"><circle cx="X" cy="Y" r="28"/><text class="t" x="X" y="Y">q0</text></g>`.
  - An accepting state is green with an inner ring in the same `<g>`: `<circle class="ring" cx="X" cy="Y" r="22"/>`.
  - A transition is a curved `<path class="ar" d="M x1 y1 Q cx cy x2 y2" marker-end="url(#ah)"/>` from one circle's edge to the other's. A pair of opposite transitions curves one over the top and one under the bottom.
  - A self-loop sits above its state: `<path class="ar" d="M X-12 Y-26 C X-34 Y-82 X+34 Y-82 X+12 Y-26" marker-end="url(#ah)"/>`.
  - Put symbol labels (`<text class="c">`) next to each arrow's middle. Use a start arrow: a short `ar` line into the start state labeled "start".
  - Space states about 200px apart, and put dead or trap states in red.
- **Graphs and trees** (BST, BFS/DFS, graph algorithms): nodes are palette circles (r=20–24) with `t` labels. Edges are `<line class="ar" .../>`, without the marker for undirected edges. Highlight the current node or path with green or amber.

## Layout rules (so nothing overlaps)

- The canvas is 680 wide. Center columns at x=340 and keep everything between x=20 and x=660.
- Text width is about 8px per character for `t`/`h`/`k` (14px) and about 7px for `s`/`c` (12px). Box width = longest line × 8 + 48, at least 140.
- Leave a 32px gap between stacked boxes (the arrow sits in it) and a 40px gap between boxes in a row.
- Inside a group, keep 20px padding. The first child starts 46px below the group's top, or 66px if the group has a second line.
- Set HEIGHT to the bottom of the lowest element + 20.
- Plots: map data to pixels explicitly (for example y=0 → 230 and y=1 → 90), label only the ticks that matter, and use dashed guides instead of full gridlines.
- Keep it small: at most about 6 boxes in a column and 4 in a row. Box titles under about 30 characters (code is fine), second lines under about 40, in plain words. Split bigger ideas into two visuals.

## Colors by meaning

Use 2–3 colors per visual and keep the same meaning across the conversation: gray for setup and bookkeeping, purple for the main or forward path, green for learning, updates and evaluation, amber for the key point, threshold or bottleneck, red or coral for errors, failures and "this breaks", blue for data and inputs. Nested groups alternate colors (purple outside, green inside, gray boxes within).

## Examples (verified to render)

**Ordered steps with a loop-back note**

```html
<svg viewBox="0 0 680 488" width="100%" xmlns="http://www.w3.org/2000/svg" style="max-width:680px;background:#1f1f1e;border-radius:12px"><style>text{font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;text-anchor:middle;dominant-baseline:central}.t{font-size:14px;font-weight:500}.s{font-size:12px}.c{font-size:12px;fill:#B4B2A9}.k{font-size:14px;font-weight:500;fill:#F1EFE8}.ar{stroke:#8F8D86;stroke-width:1.2;fill:none}.gd{stroke:#5F5E5A;stroke-width:1;stroke-dasharray:4 4;fill:none}rect,circle{stroke-width:1}.purple rect,.purple circle{fill:#3C3489;stroke:#7F77DD}.purple .t{fill:#EEEDFE}.purple .s{fill:#AFA9EC}.purple .h{fill:#CECBF6;font-size:14px;font-weight:500}.purple-ln{stroke:#7F77DD;stroke-width:2.5;fill:none;stroke-linecap:round}.green rect,.green circle{fill:#085041;stroke:#1D9E75}.green .t{fill:#E1F5EE}.green .s{fill:#5DCAA5}.green .h{fill:#9FE1CB;font-size:14px;font-weight:500}.green-ln{stroke:#1D9E75;stroke-width:2.5;fill:none;stroke-linecap:round}.gray rect,.gray circle{fill:#444441;stroke:#73726C}.gray .t{fill:#F1EFE8}.gray .s{fill:#B4B2A9}.gray .h{fill:#D3D1C7;font-size:14px;font-weight:500}.gray-ln{stroke:#73726C;stroke-width:2.5;fill:none;stroke-linecap:round}.blue rect,.blue circle{fill:#0C447C;stroke:#378ADD}.blue .t{fill:#E6F1FB}.blue .s{fill:#85B7EB}.blue .h{fill:#B5D4F4;font-size:14px;font-weight:500}.blue-ln{stroke:#378ADD;stroke-width:2.5;fill:none;stroke-linecap:round}.amber rect,.amber circle{fill:#633806;stroke:#EF9F27}.amber .t{fill:#FAEEDA}.amber .s{fill:#FAC775}.amber .h{fill:#FAC775;font-size:14px;font-weight:500}.amber-ln{stroke:#EF9F27;stroke-width:2.5;fill:none;stroke-linecap:round}.coral rect,.coral circle{fill:#712B13;stroke:#D85A30}.coral .t{fill:#FAECE7}.coral .s{fill:#F0997B}.coral .h{fill:#F5C4B3;font-size:14px;font-weight:500}.coral-ln{stroke:#D85A30;stroke-width:2.5;fill:none;stroke-linecap:round}.red rect,.red circle{fill:#791F1F;stroke:#E24B4A}.red .t{fill:#FCEBEB}.red .s{fill:#F09595}.red .h{fill:#F7C1C1;font-size:14px;font-weight:500}.red-ln{stroke:#E24B4A;stroke-width:2.5;fill:none;stroke-linecap:round}.pink rect,.pink circle{fill:#72243E;stroke:#D4537E}.pink .t{fill:#FBEAF0}.pink .s{fill:#ED93B1}.pink .h{fill:#F4C0D1;font-size:14px;font-weight:500}.pink-ln{stroke:#D4537E;stroke-width:2.5;fill:none;stroke-linecap:round}.ring{fill:none!important}</style><defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1 1L9 5L1 9" fill="none" stroke="#8F8D86" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></marker></defs>
<g class="gray"><rect x="120" y="20" width="440" height="56" rx="8"/><text class="t" x="340" y="40">1. optimizer.zero_grad()</text><text class="s" x="340" y="58">wipe old slopes to 0</text></g>
<line class="ar" x1="340" y1="80" x2="340" y2="104" marker-end="url(#ah)"/>
<g class="purple"><rect x="120" y="108" width="440" height="56" rx="8"/><text class="t" x="340" y="128">2. prediction = model(X)</text><text class="s" x="340" y="146">forward pass: get ŷ</text></g>
<line class="ar" x1="340" y1="168" x2="340" y2="192" marker-end="url(#ah)"/>
<g class="purple"><rect x="120" y="196" width="440" height="56" rx="8"/><text class="t" x="340" y="216">3. loss = criterion(prediction, y)</text><text class="s" x="340" y="234">one number: how wrong</text></g>
<line class="ar" x1="340" y1="256" x2="340" y2="280" marker-end="url(#ah)"/>
<g class="green"><rect x="120" y="284" width="440" height="56" rx="8"/><text class="t" x="340" y="304">4. loss.backward()</text><text class="s" x="340" y="322">slope dL/dw for every weight</text></g>
<line class="ar" x1="340" y1="344" x2="340" y2="368" marker-end="url(#ah)"/>
<g class="green"><rect x="120" y="372" width="440" height="56" rx="8"/><text class="t" x="340" y="392">5. optimizer.step()</text><text class="s" x="340" y="410">w ← w − lr × slope</text></g>
<text class="c" x="340" y="464">↻ back to step 1 for the next batch</text></svg>
```

**Nested loops (group inside group)**

```html
<svg viewBox="0 0 680 410" width="100%" xmlns="http://www.w3.org/2000/svg" style="max-width:680px;background:#1f1f1e;border-radius:12px"><style>text{font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;text-anchor:middle;dominant-baseline:central}.t{font-size:14px;font-weight:500}.s{font-size:12px}.c{font-size:12px;fill:#B4B2A9}.k{font-size:14px;font-weight:500;fill:#F1EFE8}.ar{stroke:#8F8D86;stroke-width:1.2;fill:none}.gd{stroke:#5F5E5A;stroke-width:1;stroke-dasharray:4 4;fill:none}rect,circle{stroke-width:1}.purple rect,.purple circle{fill:#3C3489;stroke:#7F77DD}.purple .t{fill:#EEEDFE}.purple .s{fill:#AFA9EC}.purple .h{fill:#CECBF6;font-size:14px;font-weight:500}.purple-ln{stroke:#7F77DD;stroke-width:2.5;fill:none;stroke-linecap:round}.green rect,.green circle{fill:#085041;stroke:#1D9E75}.green .t{fill:#E1F5EE}.green .s{fill:#5DCAA5}.green .h{fill:#9FE1CB;font-size:14px;font-weight:500}.green-ln{stroke:#1D9E75;stroke-width:2.5;fill:none;stroke-linecap:round}.gray rect,.gray circle{fill:#444441;stroke:#73726C}.gray .t{fill:#F1EFE8}.gray .s{fill:#B4B2A9}.gray .h{fill:#D3D1C7;font-size:14px;font-weight:500}.gray-ln{stroke:#73726C;stroke-width:2.5;fill:none;stroke-linecap:round}.blue rect,.blue circle{fill:#0C447C;stroke:#378ADD}.blue .t{fill:#E6F1FB}.blue .s{fill:#85B7EB}.blue .h{fill:#B5D4F4;font-size:14px;font-weight:500}.blue-ln{stroke:#378ADD;stroke-width:2.5;fill:none;stroke-linecap:round}.amber rect,.amber circle{fill:#633806;stroke:#EF9F27}.amber .t{fill:#FAEEDA}.amber .s{fill:#FAC775}.amber .h{fill:#FAC775;font-size:14px;font-weight:500}.amber-ln{stroke:#EF9F27;stroke-width:2.5;fill:none;stroke-linecap:round}.coral rect,.coral circle{fill:#712B13;stroke:#D85A30}.coral .t{fill:#FAECE7}.coral .s{fill:#F0997B}.coral .h{fill:#F5C4B3;font-size:14px;font-weight:500}.coral-ln{stroke:#D85A30;stroke-width:2.5;fill:none;stroke-linecap:round}.red rect,.red circle{fill:#791F1F;stroke:#E24B4A}.red .t{fill:#FCEBEB}.red .s{fill:#F09595}.red .h{fill:#F7C1C1;font-size:14px;font-weight:500}.red-ln{stroke:#E24B4A;stroke-width:2.5;fill:none;stroke-linecap:round}.pink rect,.pink circle{fill:#72243E;stroke:#D4537E}.pink .t{fill:#FBEAF0}.pink .s{fill:#ED93B1}.pink .h{fill:#F4C0D1;font-size:14px;font-weight:500}.pink-ln{stroke:#D4537E;stroke-width:2.5;fill:none;stroke-linecap:round}.ring{fill:none!important}</style><defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1 1L9 5L1 9" fill="none" stroke="#8F8D86" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></marker></defs>
<g class="purple"><rect x="60" y="20" width="560" height="370" rx="12"/><text class="h" x="340" y="46">for epoch in range(20)</text></g>
<g class="gray"><rect x="230" y="66" width="220" height="44" rx="8"/><text class="t" x="340" y="88">total_loss = 0.0</text></g>
<line class="ar" x1="340" y1="114" x2="340" y2="138" marker-end="url(#ah)"/>
<g class="green"><rect x="110" y="142" width="460" height="140" rx="12"/><text class="h" x="340" y="168">for xb, yb in loader</text><text class="s" x="340" y="188">32 batches per epoch</text></g>
<g class="gray"><rect x="190" y="208" width="300" height="56" rx="8"/><text class="t" x="340" y="228">the 5 steps</text><text class="s" x="340" y="246">then total_loss += loss.item()</text></g>
<line class="ar" x1="340" y1="286" x2="340" y2="310" marker-end="url(#ah)"/>
<g class="gray"><rect x="180" y="314" width="320" height="56" rx="8"/><text class="t" x="340" y="334">epoch_loss = total_loss / 32</text><text class="s" x="340" y="352">train_losses.append(epoch_loss)</text></g></svg>
```

**Concept plot: why logistic instead of linear regression**

```html
<svg viewBox="0 0 680 300" width="100%" xmlns="http://www.w3.org/2000/svg" style="max-width:680px;background:#1f1f1e;border-radius:12px"><style>text{font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;text-anchor:middle;dominant-baseline:central}.t{font-size:14px;font-weight:500}.s{font-size:12px}.c{font-size:12px;fill:#B4B2A9}.k{font-size:14px;font-weight:500;fill:#F1EFE8}.ar{stroke:#8F8D86;stroke-width:1.2;fill:none}.gd{stroke:#5F5E5A;stroke-width:1;stroke-dasharray:4 4;fill:none}rect,circle{stroke-width:1}.purple rect,.purple circle{fill:#3C3489;stroke:#7F77DD}.purple .t{fill:#EEEDFE}.purple .s{fill:#AFA9EC}.purple .h{fill:#CECBF6;font-size:14px;font-weight:500}.purple-ln{stroke:#7F77DD;stroke-width:2.5;fill:none;stroke-linecap:round}.green rect,.green circle{fill:#085041;stroke:#1D9E75}.green .t{fill:#E1F5EE}.green .s{fill:#5DCAA5}.green .h{fill:#9FE1CB;font-size:14px;font-weight:500}.green-ln{stroke:#1D9E75;stroke-width:2.5;fill:none;stroke-linecap:round}.gray rect,.gray circle{fill:#444441;stroke:#73726C}.gray .t{fill:#F1EFE8}.gray .s{fill:#B4B2A9}.gray .h{fill:#D3D1C7;font-size:14px;font-weight:500}.gray-ln{stroke:#73726C;stroke-width:2.5;fill:none;stroke-linecap:round}.blue rect,.blue circle{fill:#0C447C;stroke:#378ADD}.blue .t{fill:#E6F1FB}.blue .s{fill:#85B7EB}.blue .h{fill:#B5D4F4;font-size:14px;font-weight:500}.blue-ln{stroke:#378ADD;stroke-width:2.5;fill:none;stroke-linecap:round}.amber rect,.amber circle{fill:#633806;stroke:#EF9F27}.amber .t{fill:#FAEEDA}.amber .s{fill:#FAC775}.amber .h{fill:#FAC775;font-size:14px;font-weight:500}.amber-ln{stroke:#EF9F27;stroke-width:2.5;fill:none;stroke-linecap:round}.coral rect,.coral circle{fill:#712B13;stroke:#D85A30}.coral .t{fill:#FAECE7}.coral .s{fill:#F0997B}.coral .h{fill:#F5C4B3;font-size:14px;font-weight:500}.coral-ln{stroke:#D85A30;stroke-width:2.5;fill:none;stroke-linecap:round}.red rect,.red circle{fill:#791F1F;stroke:#E24B4A}.red .t{fill:#FCEBEB}.red .s{fill:#F09595}.red .h{fill:#F7C1C1;font-size:14px;font-weight:500}.red-ln{stroke:#E24B4A;stroke-width:2.5;fill:none;stroke-linecap:round}.pink rect,.pink circle{fill:#72243E;stroke:#D4537E}.pink .t{fill:#FBEAF0}.pink .s{fill:#ED93B1}.pink .h{fill:#F4C0D1;font-size:14px;font-weight:500}.pink-ln{stroke:#D4537E;stroke-width:2.5;fill:none;stroke-linecap:round}.ring{fill:none!important}</style><defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1 1L9 5L1 9" fill="none" stroke="#8F8D86" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></marker></defs>
<text class="k" x="175" y="28">Linear regression</text>
<path class="gd" d="M50 230H300M50 90H300"/>
<text class="c" x="36" y="230">0</text><text class="c" x="36" y="90">1</text>
<text class="c" x="175" y="282">hours studied</text>
<path class="gray-ln" d="M80 239L259 90"/>
<path class="coral-ln" d="M259 90L298 58"/>
<text class="s" x="268" y="44" style="fill:#F0997B">above 1?</text>
<g class="purple"><circle cx="73" cy="230" r="6"/><circle cx="95" cy="230" r="6"/><circle cx="118" cy="230" r="6"/><circle cx="141" cy="230" r="6"/><circle cx="164" cy="230" r="6"/></g><g class="green"><circle cx="186" cy="90" r="6"/><circle cx="209" cy="90" r="6"/><circle cx="232" cy="90" r="6"/><circle cx="255" cy="90" r="6"/><circle cx="277" cy="90" r="6"/></g>
<text class="k" x="515" y="28">Logistic regression</text>
<path class="gd" d="M390 230H640M390 90H640"/>
<text class="c" x="376" y="230">0</text><text class="c" x="376" y="90">1</text>
<text class="c" x="515" y="282">hours studied</text>
<path class="gd" d="M390 160H640" style="stroke:#EF9F27"/>
<text class="c" x="376" y="160">0.5</text>
<line x1="515" y1="70" x2="515" y2="244" stroke="#EF9F27" stroke-width="1.5"/>
<text class="c" x="523" y="62" style="text-anchor:start">boundary: z = 0</text>
<path class="purple-ln" d="M401 230L410 230L420 230L429 230L438 229L447 229L456 228L465 226L474 223L483 217L492 206L501 191L510 171L520 149L529 129L538 114L547 103L556 97L565 94L574 92L583 91L592 91L601 90L610 90L620 90L629 90"/>
<g class="purple"><circle cx="413" cy="230" r="6"/><circle cx="435" cy="230" r="6"/><circle cx="458" cy="230" r="6"/><circle cx="481" cy="230" r="6"/><circle cx="504" cy="230" r="6"/></g><g class="green"><circle cx="526" cy="90" r="6"/><circle cx="549" cy="90" r="6"/><circle cx="572" cy="90" r="6"/><circle cx="595" cy="90" r="6"/><circle cx="617" cy="90" r="6"/></g></svg>
```

**Neural network (autoencoder)**

```html
<svg viewBox="0 0 680 340" width="100%" xmlns="http://www.w3.org/2000/svg" style="max-width:680px;background:#1f1f1e;border-radius:12px"><style>text{font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;text-anchor:middle;dominant-baseline:central}.t{font-size:14px;font-weight:500}.s{font-size:12px}.c{font-size:12px;fill:#B4B2A9}.k{font-size:14px;font-weight:500;fill:#F1EFE8}.ar{stroke:#8F8D86;stroke-width:1.2;fill:none}.gd{stroke:#5F5E5A;stroke-width:1;stroke-dasharray:4 4;fill:none}rect,circle{stroke-width:1}.purple rect,.purple circle{fill:#3C3489;stroke:#7F77DD}.purple .t{fill:#EEEDFE}.purple .s{fill:#AFA9EC}.purple .h{fill:#CECBF6;font-size:14px;font-weight:500}.purple-ln{stroke:#7F77DD;stroke-width:2.5;fill:none;stroke-linecap:round}.green rect,.green circle{fill:#085041;stroke:#1D9E75}.green .t{fill:#E1F5EE}.green .s{fill:#5DCAA5}.green .h{fill:#9FE1CB;font-size:14px;font-weight:500}.green-ln{stroke:#1D9E75;stroke-width:2.5;fill:none;stroke-linecap:round}.gray rect,.gray circle{fill:#444441;stroke:#73726C}.gray .t{fill:#F1EFE8}.gray .s{fill:#B4B2A9}.gray .h{fill:#D3D1C7;font-size:14px;font-weight:500}.gray-ln{stroke:#73726C;stroke-width:2.5;fill:none;stroke-linecap:round}.blue rect,.blue circle{fill:#0C447C;stroke:#378ADD}.blue .t{fill:#E6F1FB}.blue .s{fill:#85B7EB}.blue .h{fill:#B5D4F4;font-size:14px;font-weight:500}.blue-ln{stroke:#378ADD;stroke-width:2.5;fill:none;stroke-linecap:round}.amber rect,.amber circle{fill:#633806;stroke:#EF9F27}.amber .t{fill:#FAEEDA}.amber .s{fill:#FAC775}.amber .h{fill:#FAC775;font-size:14px;font-weight:500}.amber-ln{stroke:#EF9F27;stroke-width:2.5;fill:none;stroke-linecap:round}.coral rect,.coral circle{fill:#712B13;stroke:#D85A30}.coral .t{fill:#FAECE7}.coral .s{fill:#F0997B}.coral .h{fill:#F5C4B3;font-size:14px;font-weight:500}.coral-ln{stroke:#D85A30;stroke-width:2.5;fill:none;stroke-linecap:round}.red rect,.red circle{fill:#791F1F;stroke:#E24B4A}.red .t{fill:#FCEBEB}.red .s{fill:#F09595}.red .h{fill:#F7C1C1;font-size:14px;font-weight:500}.red-ln{stroke:#E24B4A;stroke-width:2.5;fill:none;stroke-linecap:round}.pink rect,.pink circle{fill:#72243E;stroke:#D4537E}.pink .t{fill:#FBEAF0}.pink .s{fill:#ED93B1}.pink .h{fill:#F4C0D1;font-size:14px;font-weight:500}.pink-ln{stroke:#D4537E;stroke-width:2.5;fill:none;stroke-linecap:round}.ring{fill:none!important}</style><defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1 1L9 5L1 9" fill="none" stroke="#8F8D86" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></marker></defs>
<path d="M150 86L245 114M150 86L245 170M150 86L245 226M150 142L245 114M150 142L245 170M150 142L245 226M150 198L245 114M150 198L245 170M150 198L245 226M150 254L245 114M150 254L245 170M150 254L245 226M245 114L340 142M245 114L340 198M245 170L340 142M245 170L340 198M245 226L340 142M245 226L340 198M340 142L435 114M340 142L435 170M340 142L435 226M340 198L435 114M340 198L435 170M340 198L435 226M435 114L530 86M435 114L530 142M435 114L530 198M435 114L530 254M435 170L530 86M435 170L530 142M435 170L530 198M435 170L530 254M435 226L530 86M435 226L530 142M435 226L530 198M435 226L530 254" stroke="#5F5E5A" stroke-width="0.8" fill="none"/>
<g class="gray"><circle cx="150" cy="86" r="16"/><circle cx="150" cy="142" r="16"/><circle cx="150" cy="198" r="16"/><circle cx="150" cy="254" r="16"/></g>
<g class="purple"><circle cx="245" cy="114" r="16"/><circle cx="245" cy="170" r="16"/><circle cx="245" cy="226" r="16"/></g>
<g class="amber"><circle cx="340" cy="142" r="16"/><circle cx="340" cy="198" r="16"/></g>
<g class="green"><circle cx="435" cy="114" r="16"/><circle cx="435" cy="170" r="16"/><circle cx="435" cy="226" r="16"/></g>
<g class="gray"><circle cx="530" cy="86" r="16"/><circle cx="530" cy="142" r="16"/><circle cx="530" cy="198" r="16"/><circle cx="530" cy="254" r="16"/></g>
<text class="c" x="124" y="86" style="text-anchor:end">temp</text><text class="c" x="124" y="142" style="text-anchor:end">volt</text><text class="c" x="124" y="198" style="text-anchor:end">current</text><text class="c" x="124" y="254" style="text-anchor:end">pressure</text>
<text class="c" x="556" y="86" style="text-anchor:start">temp′</text><text class="c" x="556" y="142" style="text-anchor:start">volt′</text><text class="c" x="556" y="198" style="text-anchor:start">current′</text><text class="c" x="556" y="254" style="text-anchor:start">pressure′</text>
<text class="c" x="150" y="48">input</text><text class="c" x="530" y="48">rebuilt copy</text>
<text class="k" x="197.5" y="300">encoder</text><text class="c" x="197.5" y="320">4 → 3 → 2</text>
<text class="k" x="340" y="300">bottleneck</text><text class="c" x="340" y="320">only 2 numbers</text>
<text class="k" x="482.5" y="300">decoder</text><text class="c" x="482.5" y="320">2 → 3 → 4</text></svg>
```

**State machine (DFA accepting strings that end in 1)**

```html
<svg viewBox="0 0 680 286" width="100%" xmlns="http://www.w3.org/2000/svg" style="max-width:680px;background:#1f1f1e;border-radius:12px"><style>text{font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;text-anchor:middle;dominant-baseline:central}.t{font-size:14px;font-weight:500}.s{font-size:12px}.c{font-size:12px;fill:#B4B2A9}.k{font-size:14px;font-weight:500;fill:#F1EFE8}.ar{stroke:#8F8D86;stroke-width:1.2;fill:none}.gd{stroke:#5F5E5A;stroke-width:1;stroke-dasharray:4 4;fill:none}rect,circle{stroke-width:1}.purple rect,.purple circle{fill:#3C3489;stroke:#7F77DD}.purple .t{fill:#EEEDFE}.purple .s{fill:#AFA9EC}.purple .h{fill:#CECBF6;font-size:14px;font-weight:500}.purple-ln{stroke:#7F77DD;stroke-width:2.5;fill:none;stroke-linecap:round}.green rect,.green circle{fill:#085041;stroke:#1D9E75}.green .t{fill:#E1F5EE}.green .s{fill:#5DCAA5}.green .h{fill:#9FE1CB;font-size:14px;font-weight:500}.green-ln{stroke:#1D9E75;stroke-width:2.5;fill:none;stroke-linecap:round}.gray rect,.gray circle{fill:#444441;stroke:#73726C}.gray .t{fill:#F1EFE8}.gray .s{fill:#B4B2A9}.gray .h{fill:#D3D1C7;font-size:14px;font-weight:500}.gray-ln{stroke:#73726C;stroke-width:2.5;fill:none;stroke-linecap:round}.blue rect,.blue circle{fill:#0C447C;stroke:#378ADD}.blue .t{fill:#E6F1FB}.blue .s{fill:#85B7EB}.blue .h{fill:#B5D4F4;font-size:14px;font-weight:500}.blue-ln{stroke:#378ADD;stroke-width:2.5;fill:none;stroke-linecap:round}.amber rect,.amber circle{fill:#633806;stroke:#EF9F27}.amber .t{fill:#FAEEDA}.amber .s{fill:#FAC775}.amber .h{fill:#FAC775;font-size:14px;font-weight:500}.amber-ln{stroke:#EF9F27;stroke-width:2.5;fill:none;stroke-linecap:round}.coral rect,.coral circle{fill:#712B13;stroke:#D85A30}.coral .t{fill:#FAECE7}.coral .s{fill:#F0997B}.coral .h{fill:#F5C4B3;font-size:14px;font-weight:500}.coral-ln{stroke:#D85A30;stroke-width:2.5;fill:none;stroke-linecap:round}.red rect,.red circle{fill:#791F1F;stroke:#E24B4A}.red .t{fill:#FCEBEB}.red .s{fill:#F09595}.red .h{fill:#F7C1C1;font-size:14px;font-weight:500}.red-ln{stroke:#E24B4A;stroke-width:2.5;fill:none;stroke-linecap:round}.pink rect,.pink circle{fill:#72243E;stroke:#D4537E}.pink .t{fill:#FBEAF0}.pink .s{fill:#ED93B1}.pink .h{fill:#F4C0D1;font-size:14px;font-weight:500}.pink-ln{stroke:#D4537E;stroke-width:2.5;fill:none;stroke-linecap:round}.ring{fill:none!important}</style><defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1 1L9 5L1 9" fill="none" stroke="#8F8D86" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></marker></defs>
<line class="ar" x1="130" y1="170" x2="208" y2="170" marker-end="url(#ah)"/>
<text class="c" x="148" y="156">start</text>
<path class="ar" d="M264 155Q340 108 414 157" marker-end="url(#ah)"/>
<text class="c" x="340" y="120">1</text>
<path class="ar" d="M416 185Q340 232 266 183" marker-end="url(#ah)"/>
<text class="c" x="340" y="220">0</text>
<path class="ar" d="M228 144C206 88 274 88 252 144" marker-end="url(#ah)"/><text class="c" x="240" y="88">0</text>
<path class="ar" d="M428 144C406 88 474 88 452 144" marker-end="url(#ah)"/><text class="c" x="440" y="88">1</text>
<g class="gray"><circle cx="240" cy="170" r="28"/><text class="t" x="240" y="170">q0</text></g>
<g class="green"><circle cx="440" cy="170" r="28"/><circle class="ring" cx="440" cy="170" r="22"/><text class="t" x="440" y="170">q1</text></g>
<text class="c" x="340" y="262">accepts binary strings that end in 1 (double ring = accepting state)</text></svg>
```
