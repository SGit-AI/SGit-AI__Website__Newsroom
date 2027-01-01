# Blender without a GPU: a debrief on what Blender is, how it works inside, what it can do that WebGL cannot, why it is not Unreal, and a test render in our own cloud container, with no GPU, in 45 seconds, sgit.ai

> ChatGPT proposed Blender for our 3D work, and I wanted to understand what that means for a team with no GPU, that runs on cloud containers and GitHub Actions, publishes static sites with WebGL, and cannot run Unreal. Blender is a free, GPL tool for making 3D: modelling, sculpting, simulation, animation, rendering, compositing and video editing, used for an Oscar-winning film. Underneath, every object lives in a self-describing data model, a dependency graph recomputes only what changed, and the whole of it is scriptable in Python. It has two main renderers: Cycles, a path tracer that runs on a CPU, and EEVEE, a real-time rasteriser that needs a graphics card. Unreal is a different thing, a game engine for real-time worlds, which needs a GPU and no longer exports to the web. So we tested the part that matters: Blender 5.3.1, installed with pip, in this newsroom's own cloud container with four CPU cores and no GPU, simulated a cloth for 45 frames in about 5 seconds and path-traced a 1400 by 700 frame in 45 seconds, then exported the scene as glTF, which three.js drew in a browser. The pattern is clear: Blender makes the asset and the still, WebGL shows it live, and anything the browser cannot compute is baked. And the AI angle is real: Blender is scriptable, and an MCP server with 39,000 stars lets a model drive it.

*Source: <https://newsroom.sgit.ai/articles/blender-without-a-gpu.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Blender without a GPU: a debrief on what Blender is, how it works inside, what it can do that WebGL cannot, why it is not Unreal, and a test render in our own cloud container, with no GPU, in 45 seconds

# Blender without a GPU: a debrief on what Blender is, how it works inside, what it can do that WebGL cannot, why it is not Unreal, and a test render in our own cloud container, with no GPU, in 45 seconds

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-14 · [article v1.0.0](versions/blender-without-a-gpu.md) · [newsroom v0.14.331](https://newsroom.sgit.ai/admin/versions.html) · blender3dwebglthreejsunrealrenderinggltfcimcpdebriefarticle

***Abstract:** ChatGPT proposed Blender for our 3D work, and I wanted to understand what that means for a team with no GPU, that runs on cloud containers and GitHub Actions, publishes static sites with WebGL, and cannot run Unreal. Blender is a free, GPL tool for making 3D: modelling, sculpting, simulation, animation, rendering, compositing and video editing, used for an Oscar-winning film. Underneath, every object lives in a self-describing data model, a dependency graph recomputes only what changed, and the whole of it is scriptable in Python. It has two main renderers: Cycles, a path tracer that runs on a CPU, and EEVEE, a real-time rasteriser that needs a graphics card. Unreal is a different thing, a game engine for real-time worlds, which needs a GPU and no longer exports to the web. So we tested the part that matters: Blender 5.3.1, installed with pip, in this newsroom's own cloud container with four CPU cores and no GPU, simulated a cloth for 45 frames in about 5 seconds and path-traced a 1400 by 700 frame in 45 seconds, then exported the scene as glTF, which three.js drew in a browser. The pattern is clear: Blender makes the asset and the still, WebGL shows it live, and anything the browser cannot compute is baked. And the AI angle is real: Blender is scriptable, and an MCP server with 39,000 stars lets a model drive it.*

The same scene path-traced by Blender on CPU, and drawn live by three.js from a glTF export.

## In short

- **The question.** ChatGPT proposed Blender; what can it do for a team with no GPU and static sites?
- **Blender makes 3D.** Model, sculpt, simulate, animate, render, composite and edit, free under the GPL.
- **Inside, it is data and Python.** A self-describing data model, a dependency graph, and a Python API over all of it.
- **Two renderers.** Cycles path-traces on a CPU; EEVEE is real time and needs a graphics card.
- **Unreal is a game engine.** It needs a GPU and no longer exports to the web.
- **We tested it.** In our own container, no GPU: a cloth simulation in about 5 seconds, a path-traced frame in 45.
- **Blender makes, the browser shows.** Export as glTF, bake what WebGL cannot compute.
- **Models can drive it.** Everything is Python, and an MCP server lets an agent work in Blender.

## The question

A ChatGPT agent proposed Blender for our 3D work, and I realised I did not know what that would mean for us. Our constraints are specific: our agents run in cloud containers and GitHub Actions, with no GPU; we publish static websites; our 3D today is WebGL in the browser, as on [Knee VR](knee-vr-in-a-day.md) and [the Galaxy](a-galaxy-of-agents.md); and we cannot run Unreal Engine. So this is a debrief: what Blender is, how it works, what it can do that WebGL cannot, how it compares with Unreal, and whether it runs where we run.

## What Blender is

Blender is a free, open-source program for making 3D, released under the GPL. Its manual is clear about what the licence covers: you may use it "for any purpose", modify it, copy it and distribute it, and the licence covers the program, not the artwork you make with it. It is developed by the Blender Foundation and Blender Institute, with [three stable releases a year](https://developer.blender.org/docs/handbook/release_process/release_cycle/), one of which is supported for two years. The [current release](https://developer.blender.org/docs/release_notes/) is Blender 5.3, from 10 November 2026; 5.2 is the long-term support version.

It is funded in large part by its users. On 14 December, the [Development Fund](https://fund.blender.org/) showed US$329,230 a month, from 7,925 individuals and 46 companies. In January 2026 Netflix Animation Studios became a patron at €240,000 a year, [CG Channel reported](https://www.cgchannel.com/2026/01/netflix-donates-e240000year-to-the-blender-development-fund/).

What it does is broad: modelling, sculpting, rigging and animation, physics simulation of cloth, fluids and smoke, geometry nodes for procedural modelling, 2D animation with Grease Pencil, rendering, compositing and a video editor. A studio can make a whole film in it, and some have.

## How it works inside

Three ideas explain how Blender works.

**The data model.** Everything in a scene, every mesh, material, camera and keyframe, is a data block, and a `.blend` file stores them in a format that describes itself, so a file carries the definition of its own structures. Blender calls this layer [DNA](https://developer.blender.org/docs/features/core/dna/).

**The access layer.** On top of DNA sits [RNA](https://developer.blender.org/docs/features/core/rna/), which is "used to drive the UI, animation system, library overrides, and the Python API (bpy)." The practical consequence: anything you can click in the interface, a Python script can do. That is why an agent can work in Blender at all.

**The dependency graph.** When you move an object or change a modifier, Blender's [depsgraph](https://developer.blender.org/docs/features/core/depsgraph/) "only updates what was dependent on the modified value." Modifiers, constraints, simulations and drivers form a graph, and only the affected part is recomputed.

Then the renderers. **Cycles** is a path tracer: it follows rays of light as they bounce, refract and scatter, which is why glass bends what is behind it and light bleeds colour from one surface onto the next. It runs on a CPU, or on NVIDIA, AMD, Intel or Apple graphics. **EEVEE** is a rasteriser, like a game engine; its manual says it "is not a path tracer", and that "Cycles will always provide more physically accurate renders." It is fast, it was rewritten in Blender 4.2, and it needs a graphics card.

## What it can do that WebGL cannot

WebGL, through libraries such as three.js, draws 3D in the browser, live, on any device. That is its strength, and it is the opposite job. Each frame must be ready in about 16 milliseconds, so it cannot follow light through hundreds of bounces, run a cloth or fluid simulation of any size, sculpt millions of polygons, or composite and edit video.

Blender can do all of those, because it is not in a hurry. A frame can take seconds or hours. So the pattern, used across games and the web, is to do the expensive work in Blender and hand the browser the results: meshes, textures, animation clips, and lighting baked into textures. Cycles can [bake](https://docs.blender.org/manual/en/latest/render/cycles/baking.html) "light maps to provide global illumination" for export. The bridge is glTF 2.0, the open format for 3D on the web; Blender's [exporter](https://docs.blender.org/manual/en/latest/addons/scene_gltf2.html), maintained with Khronos, can compress meshes with Draco. One detail shows why baking matters: the exporter notes that Blender's "Area light type and World lighting are not supported by glTF, and will be ignored during export".

## Why it is not Unreal

Unreal Engine is a game engine: a runtime for interactive worlds, with real-time global illumination and streamed geometry. Blender is a tool for making 3D content; Unreal is a place to run it. Many studios use both: model in Blender, play in Unreal.

For us, Unreal has two hard limits. It needs a GPU, and we have none. And it no longer builds for the browser: its HTML5 output was deprecated in version 4.23 and moved out of the engine in 4.24, and an Epic-affiliated reply on its forum says there is "no plan to integrate it back". The way Unreal reaches a browser today is Pixel Streaming, which renders on a server with a graphics card and streams video to the page. That is a running GPU server, and a bill, for every viewer. Its licence also changed on 10 December 2026, with version 5.9; royalties remain 5% of revenue after the first US$1 million of a product.

Blender, Unreal and WebGL compared: what each is, whether it needs a GPU, and how it reaches the web.

## We tested it, with no GPU

The question that mattered was whether Blender runs where we run. So this newsroom's agent installed it, in this session's cloud container: four CPU cores, 15 GB of memory, no GPU, the same shape as a free GitHub Actions runner for a public repository, which has four cores and 16 GB, and up to 6 hours per job, according to [GitHub's documentation](https://docs.github.com/en/actions/reference/runners/github-hosted-runners).

Blender is on PyPI as the `bpy` module, and `pip install bpy==5.3.1` put the whole of Blender, 919 MB of it, into a Python environment. A short script then built a scene from nothing: a floor, a glass monkey, a gold sphere, a teal cube, and a cloth that falls onto the sphere. The results:

- **Cloth simulation**, 45 frames on a 3,600-vertex grid: about 5 seconds.
- **Path-traced render**, Cycles on CPU, 1400 by 700 pixels, 128 samples, denoised: 45 seconds.
- **glTF export** of the whole scene: under a second, 1.1 MB.
Blender 5.3.1, Cycles on four CPU cores and no GPU: path-traced in 45 seconds in our cloud container.

Then three.js loaded the glTF in headless Chromium, with software WebGL, and drew it in about one and a half seconds, and from then on in real time. The comparison at the top of this article shows the trade. The browser's glass is a see-through surface; Cycles' glass bends the light. The browser's cloth arrives as a fixed shape, because the simulation was baked into the mesh before export. The browser has to be given an environment map to make metal look like metal; Cycles computes the room's light itself.

The heart of the script is short:

```

import bpy
sc = bpy.context.scene
sc.render.engine = 'CYCLES'
sc.cycles.device = 'CPU'
sc.cycles.samples = 128
bpy.ops.render.render(write_still=True)
bpy.ops.export_scene.gltf(filepath='scene.glb', export_apply=True)

```

That is a render and an export that could run in a GitHub Action on every commit, with no GPU and no licence fee. EEVEE is the exception: it needs a graphics context, and running it with no GPU at all, in software, is not something we have confirmed, so Cycles on CPU is the reliable route.

## Agents and Blender

Because everything in Blender is reachable from Python, models are good at driving it. Writing `bpy` scripts with ChatGPT or Codex is a [common practice](https://community.openai.com/t/using-codex-to-generate-blender-python-scripts-for-roblox-creatures/1400919); we found no official OpenAI integration. The community [MCP for Blender](https://github.com/ahujasid/blender-mcp) server, "Community plugin to control Blender 3D with any LLM of your choice", had 39,000 stars on GitHub on 14 December. Google's launch of Gemini 4 Neon demonstrated the model driving Blender through MCP, as the [previous article](gemini-neon-in-the-team.md) notes. Blender itself also publishes an MCP server in its lab, which, by reports we could not confirm on its own page, warns that it runs model-written code without guards.

Two cautions. Code a model writes runs inside Blender with full access, so in our setup it belongs in a container or a CI job, never on a laptop with keys. And Blender's own [policy on AI contributions](https://developer.blender.org/docs/handbook/contributing/ai_contributions/) says "Blender is software made by humans for humans", and only humans may be commit authors on Blender itself; it does not apply to extensions or to what you make with it.

## What people make with it

- **Flow**, the wordless film about a cat after a flood, won the Academy Award for animated feature in March 2025; it was made in Blender, and, by reports, rendered with EEVEE.
- **Blender Studio's open films**, made in Blender and released with their files: Spring (2019), Sprite Fright (2021), Charge (2022), Wing It! (2023) and Singularity (2026), listed on [Blender Studio](https://studio.blender.org/films/).
- **Studios that switched or fund it**: Khara, the studio behind Evangelion, [moved to Blender](https://www.animenewsnetwork.com/news/2019-08-18/khara-to-completely-switch-to-blender-open-source-3d-software-after-evangelion-3.0-1.0/.150173) in 2019; Ubisoft joined the fund the same year; Netflix in 2026.
- **The free render farm**: [SheepIt](https://www.sheepit-renderfarm.com/), "a free distributed renderfarm for Blender", where people lend their computers' time to render each other's frames.

## What it could do for us

A few ideas, as proposals:

1. **Better assets for our WebGL.** Knee VR's anatomy, modelled or cleaned up in Blender, with lighting baked into textures, so the browser model looks lit by a real room.
2. **Renders in CI.** Hero images, figures and short clips path-traced in a GitHub Action, from a script in the repository, on every change.
3. **An agent role for 3D.** A Blender agent in a container, writing `bpy` scripts under a behaviour policy, with its output reviewed like any other pull request.
4. **Video.** Blender's compositor and video editor, scripted, for the films we already make.

## What this does not claim

- **One test, one scene.** Timings are from a single run in this session's container, not a benchmark.
- **The browser side ran in software WebGL.** On a phone or laptop GPU it would be faster.
- **EEVEE without a GPU is unconfirmed.** We used Cycles on CPU.
- **Some facts are from reports.** Flow's renderer and the details of Blender's lab MCP server could not be read on blender.org, which refused automated requests.
- **Nothing here is built yet.** The ideas for us are proposals.

## Where this comes from

A voice memo of mine on 14 December 2026, written by this site's agent in the voice of this site; the argument and the editorial responsibility are mine. A research agent read Blender's manual and developer documentation, PyPI, the Development Fund, Blender Studio, GitHub's runner documentation, Epic's forum and press reports the same day. The test render, the glTF export and the three.js view were made by this site's agent in its own container, with Blender 5.3.1 and three.js 0.170. The scene is our own.

## Threads

Site & engineering[This article as a graph →](graphs.md#blender-without-a-gpu)

### Builds on

- [Knee VR: a website that teaches the knee in 3D and VR, from my request to a published release in about 24 hours, built by agents on Claude and ChatGPT, with a walkthrough of my own MRI](knee-vr-in-a-day.md) Knee VR: a site that teaches the knee in 3D and VR, live about 24 hours after I asked, with a walkthrough of my own MRI.
- [A galaxy of agents: the Universe we showed at Web Summit, a live 3D solar system of the RiskMandate team where people are suns, their agents orbit them and their messages travel between them as arcs of light, read from the repositories as it happens, with each agent's behaviour policy one click away, and Gravity, the library it became, which can draw any system the same way](a-galaxy-of-agents.md) The Galaxy from Web Summit: the RiskMandate team as a live 3D solar system of people, agents and messages, and the library it became.
- [Gemini Neon in the team: a debrief on Gemini 4 Neon and Antigravity, and how a Gemini agent could work in our repositories the way ChatGPT already does, through branches, pull requests and the same behaviour policy](gemini-neon-in-the-team.md) Could our agent teams use models other than Claude? They already do. A debrief on Gemini 4 Neon and three ways it could join a cell.

### Continued by

- [Building tools is the rule, not the exception: why professionals need engineering teams and access to development all the time, why technology is a continuous flow of small problems solved and never a one-off, and how a set of interviews recorded at Black Hat became a pipeline of small tools](building-tools-is-the-rule.md) Technology is a flow of small problems solved, never a one-off. Publishing my Black Hat interviews needed a chain of small tools, and the bar keeps rising.
- [A film brief for Blender: after ChatGPT made a one-minute Mars comedy in Blender, a brief for a game-style world that explains how our agents join, get their licences, follow their behaviour policies and talk to each other](a-film-brief-for-blender.md) ChatGPT made a one-minute Mars comedy in Blender. Here is a brief for a game world that shows how our agents join, get licensed and work.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 662 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=662)

**Posting this article on LinkedIn?** The cover is [blender-without-a-gpu.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/blender-without-a-gpu.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (138 of 150 characters): Blender without a GPU: what Blender is, how it works, what it does that WebGL cannot, why it is not Unreal, and a CPU render in 45 seconds

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/blender-without-a-gpu.html)*
