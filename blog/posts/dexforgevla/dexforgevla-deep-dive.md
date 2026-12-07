---
title: "Building DexForgeVLA: Teaching a 28-DoF Dexterous Robot Hand to Feel, See, and Improvise on a 4 GB Laptop GPU"
subtitle: "An unfiltered engineering post-mortem: from floating slabs and a failing 554M diffusion policy to opposing vector fields, evolved tactile reflexes, active head gaze, 46 deformable/articulated USDCraft objects, human N-keyframe imitation, a pluggable VLA API kit, and cross-platform desktop binaries."
slug: "dexforgevla-deep-dive"
date: "2026-12-08"
readingTime: "14 min read"
author: "Anurag Pandey"
tags:
  - robotics
  - dexterous-manipulation
  - mujoco
  - vision-language-action
  - tactile-sensing
  - embodied-ai
  - reinforcement-learning
repoUrl: "https://github.com/Anurag9689/DexForgeVLA"
releaseUrl: "https://github.com/Anurag9689/DexForgeVLA/releases/tag/v1.0.0"
coverImage: "./images/desktop_snap_keyframes_joints_1280x720.png"
demoVideo: "./videos/dexforgevla-walkthrough.mp4"
teaserVideo: "./videos/dexforgevla-teaser.mp4"
summary: "How we built DexForgeVLA — an open-source 28-DoF physics-grounded dexterous manipulation studio with opposing vector-field graspability, evolved NVIDIA EGGROLL tactile reflexes, 3-DOF active head gaze, 46 pure-Python USDCraft multi-physics assets, cross-object human keyframe imitation, and a pluggable VLA Policy API Kit — on a single 4 GiB RTX 3050 laptop."
companionPost: "./dexforgevla-glance-summary.md"
---

# Building DexForgeVLA: Teaching a 28-DoF Dexterous Robot Hand to Feel, See, and Improvise on a 4 GB Laptop GPU

*Want the 2-minute overview first? Read the [Glance Summary](./dexforgevla-glance-summary.md). Want the code or one-click Windows / macOS / Linux desktop apps? Grab **[DexForgeVLA v1.0.0](https://github.com/Anurag9689/DexForgeVLA/releases/tag/v1.0.0)** at [github.com/Anurag9689/DexForgeVLA](https://github.com/Anurag9689/DexForgeVLA).*

### Watch the Interactive Studio Walkthrough (1280×720, Cursor-Highlighted)

<video controls playsinline muted loop preload="metadata" poster="./images/desktop_snap_keyframes_joints_1280x720.png" style="width:100%; border-radius:10px;">
  <source src="./videos/dexforgevla-walkthrough.mp4" type="video/mp4" />
  Your browser does not support embedded MP4 playback. Watch <a href="./videos/dexforgevla-walkthrough.mp4">dexforgevla-walkthrough.mp4</a> directly.
</video>

*Live 49-second interactive tour captured directly from DexForgeVLA Desktop Studio: free-orbit 3D workbench & articulated USDCraft Lemon Squeezer → Opposing Vector-Field Grabability + EGGROLL Tactile Reflex Pick & Lift (`+15.4 cm`, `175°` 2-sided grip, `0` self-collisions) → Active 3-DOF `1280×720` Head Gimbal → Human Grasp Snapshots, 25-DoF joint control & N-Keyframe playback → JSONL Diagnostics & hideable distraction-free workspace.*

---

## Philosophy: Turning Simulation Freedom Into Real-World Capability

Most modern dexterous robotics papers assume an H100 cluster, a 50 GB proprietary simulator stack, and tens of thousands of teleoperated demonstrations. We started with a different philosophy and a harder constraint:

> **Use simulation's total freedom and omniscient control as a forge to train robots for the real world's constrained, noisy, and limited control over their environment.**

In simulation, you have complete freedom over the world: omniscient 3D geometry and signed-distance fields, 28-zone volumetric touch sensors, free-orbit 3D human keyframe authoring, arbitrary mass/friction overrides, and instant multi-physics resets across rigid, cloth, rod, soft, and articulated objects. In the real world, a robot gets none of those luxuries — it operates with restricted camera angles, partial observability, sparse/noisy sensors, fragile contacts, and no reset button.

**DexForgeVLA's mission** is to exploit that asymmetry deliberately:
1. **Provide an easy, pluggable simulation platform (`vla_api/`)** so any researcher or developer can connect their own Vision-Language-Action model in minutes — in-process or over HTTP/JSON — and stress-test it under realistic physics and sensor constraints.
2. **Build a practical imitation-learning platform** where human intuition (6 eigengrasps, 25-DoF joint authoring, webcam freeze, `★ Ideal Grasp` N-keyframes, DemoGen) combines with physics verification, tactile reflexes, and active gaze distillation to produce policies that survive outside the lab.

> **An Honest Note About `v1.0.0`:** **`v1.0.0` is our very first public release — and it is NOT yet "good enough" finished software.** There is still a long list of rough edges, physics frontiers, and UX/scaling bottlenecks we are actively executing on every week. We are releasing DexForgeVLA early and openly specifically because we want **open-source contributors, robotics researchers, and builders** to test it, break it, plug in their VLAs, and help push this vision forward together.

Over eleven engineering iterations (~75,000+ lines of custom Python and 70+ automated test modules) on a single **4 GiB RTX 3050 laptop** plus a modest Colab Pro budget (**200 compute units**) and open-source MuJoCo (**zero Isaac Sim**), **[DexForgeVLA](https://github.com/Anurag9689/DexForgeVLA)** evolved into a full-stack studio controlling a **28-DoF robot rig**:

- **7-DoF Franka Emika Panda** arm
- **18-DoF Shadow Dexterous Hand** with viscoelastic silicone fingertips, **28 volumetric `<touch>` zones**, and **6-DoF wrist force/torque sensing**
- **3-DoF Active `1280×720` Head Camera Gimbal** (`Z → Y → X` pan/tilt/roll) paired with a **`640×480` Wrist Camera**

Almost every major subsystem in DexForgeVLA exists because **an earlier, simpler approach broke in a revealing way**. This deep-dive walks through the entire architecture, what worked, what failed spectacularly, why each piece was added, exact verified benchmark numbers, how to plug your own VLA model into our software, and where we are taking it next.

---

## Headline Results at a Glance

| Subsystem | Core Idea | Verified Metric |
| :--- | :--- | :--- |
| **Lab & Silicone Tactile Physics** | Viscoelastic fingertips (`μ=1.6`), tuned Franka wrist (`30 N·m`) & Shadow PD gains | Procedural baseline **36% → 100%** |
| **Opposing Vector-Field Grabability** | Outward object force field canceled head-on by palm/finger fields + spiral loop | **83.5% / 209.7°** soda can; **87.1% / 239°** bottle |
| **Wrench-Space $Q_1$ & Anti-Tip Push** | HiGHS 6-DoF Ferrari-Canny $Q_1$ LP + Lynch & Mason planar pushing | **13/16 (81.2%)** multi-skill showcase, **0** self-collisions |
| **EGGROLL Tactile Reflex (`m4_l4_v5`)** | Evolved `minGRU + Causal Transformer` (`879 KB`) with 8 Hz micro-wiggle | **243/272 (89.3%)** pass, **1** audited fake lift (vs. 7 pre-fix) |
| **Active 3-DOF Head & `TinyTactVLA v2`** | Hand-centered `1280×720` gimbal + dual-scale foveated 35.37M 28-DoF policy | **93.8%** RGB-only contact (`F1=0.952`), **58 ms**, **0.532 GB** VRAM |
| **Pure-Python `USDCraft v2` Workbench** | Zero-Isaac-Sim converter into MuJoCo `<flexcomp>` (rigid, cloth, rods, soft, hinged) | **46 assets (21 MB)**, crashes **25 → 0**, **30/46 (65.2%)** strict pass (**78.3%** sim-verified) |
| **Human N-Keyframe Studio & Imitation** | 6 eigengrasps, 25-DoF FK↔IK sliders, webcam freeze, `★ Ideal Grasp` transfer | Zero-shot `dumbbell → t_tool` shaft transfer + DemoGen HDF5 |
| **Pluggable VLA Policy API Kit (`vla_api`)** | Zero-dependency Python SDK + HTTP/JSON server (`13D`/`25D`/`28D` abs/delta) | Connect any external VLA in **~15 lines** (`5/5` integration tests) |

---

## Full System Architecture

```mermaid
flowchart TD
    Scene["1.40m x 1.60m Workbench + 46 USDCraft v2 Multi-Physics Assets"]
    Human["Human Teaching (6 Eigengrasps + 25-DoF FK/IK + N-Keyframes + Webcam Freeze)"]
    Grab["Geometry & Planning (Opposing Vector-Field Grabability + Cross-Object Imitation + HiGHS Q1)"]
    Micro["Physics Verification (MuJoCo-Warp GPU / CPU Flexcomp Micro-Sim + 2-Sided Opposition Audit)"]
    Reflex["Closed-Loop Reflex (EGGROLL minGRU+Transformer 8 Hz Wiggle + TactileSafetyShield)"]
    Cam["Active Perception (3-DOF 1280x720 Head Gimbal + Wrist RGB + 28-Zone Touch + 6D F/T)"]
    API["Pluggable VLA Policy API Kit (vla_api Python SDK + HTTP Server + TinyTactVLA v2)"]
    UI["Studio Interface (PySide6 Desktop App + Standalone Win/Linux/macOS Binaries + JSONL Diagnostics)"]

    Scene --> Grab
    Human --> Grab
    Human --> API
    Grab --> Micro
    Micro --> Reflex
    Reflex --> Cam
    Cam --> API
    API --> Reflex
    Scene --> UI
    Reflex --> UI
    Cam --> UI
```

---

## Phase 1: Fix Contact Physics Before Blaming Your Neural Network

### What We Did
Our starting simulation looked like a classic early research prototype: objects floating over flat gray slabs in a black void, hard rigid-plastic fingertip contacts that shot cylinders across the table, an underpowered Franka wrist (`12 N·m` limit, high `0.1` rotor inertia), and spongy Shadow Hand PD gains (`kp = 0.4`).

Before writing a single line of advanced planning code, we rebuilt the physical world:
- Modeled a realistic ESD laboratory workbench with studio multi-source lighting and clean visual contrast.
- Upgraded fingertips to **viscoelastic silicone pads** (`friction="1.6 0.08 0.002"`, tuned `solimp`/`solref`) so contact patches settle compliantly instead of bouncing.
- Tuned actuator physics: dropped Franka rotor inertia (`0.1 → 0.05`), lifted wrist torque limits (`12 → 30 N·m`), and stiffened Shadow Hand finger actuators (`kp 0.4 → 2.0–3.5`).

![Before and After: Laboratory Environment and Viscoelastic Silicone Contact Overhaul](./images/realistic_scene_comparison.png)

### What Worked
Without changing a single line of policy or planner logic, our procedural pick-and-lift success jumped from **36% to 100%**.

> **Key Lesson:** Half of "policy failures" in simulated dexterous manipulation are actually uncalibrated contact solvers and under-actuated wrists. Fix Newtonian physics first.

---

## Phase 2: The 554.7M Diffusion Policy Wake-Up Call *(What Didn't Work)*

### What We Did
Our next instinct followed the dominant 2025–2026 playbook: generate procedural demonstrations (`data/procedural_zarr`: 92 episodes, 5,520 steps), train a **554.7M-parameter Diffusion Policy** on a Colab A100, and let end-to-end visuomotor imitation solve everything.

![Colab A100 Training and Validation Loss Curves for 554.7M Diffusion Policy](./images/colab_training_curves.png)

![Cross-Attention Heatmap on Visual Tokens During Diffusion Policy Training](./images/colab_attention_heatmap.png)

### What Failed
Offline metrics looked textbook-perfect: training loss fell **`2.8089 → 0.00138`** and best validation loss reached **`0.0054`**. Then we evaluated it closed-loop in MuJoCo:

- **Zero-shot closed-loop grasp rate:** **`40.0%`** (only **`20.0%`** completed transport).
- **Inference latency on RTX 3050:** **`1,256.7 ms` per action chunk** — over 1.25 seconds of blind motion between decisions.
- **Root cause:** Pure 2D RGB diffusion trained on <100 demonstrations memorizes image-space trajectories rather than 3D geometry, friction cones, or force closure. Shifting an object by 1–2 cm caused the hand to hover slightly off-center and close cleanly on empty air.

### Why This Changed Our Entire Direction
Asking a slow, 550M-parameter vision model to rediscover 3D contact mechanics from 92 demos is backwards. Instead, we restructured the entire system around four grounded pillars:
1. **Whole-hand + whole-arm tactile sensing**,
2. **Explicit 3D geometry & wrench-space graspability**,
3. **A fast, evolved closed-loop tactile reflex**, and
4. **A compact, foveated VLA** paired with human affordance teaching.

---

## Phase 3: 28-Zone Whole-Arm Touch & MediaPipe Webcam Teleoperation

### What We Built
- **Canonical 28-Zone Tactile Suite (`tactile/tactile_sensor_suite.py`):** Expanded from 5 scalar fingertip readouts to **28 volumetric `<touch>` zones** across distal/middle/proximal phalanges, a 5-zone palmar grid, and 8 whole-arm/dorsal skin pads — returning a `(28, 7)` tensor (`[rel_x, rel_y, rel_z, f_normal, f_shear_x, f_shear_y, slip_ratio]`), gravity-free **6-DoF external wrist wrench**, **7D arm joint torques**, and hierarchical self-collision detection.
- **`TactileSafetyShield`:** Real-time joint-jump bounding and force-triggered backoff so experimental policies never crush objects or clip fingers into the forearm.
- **Zero-Hardware MediaPipe Webcam Teleop (`teleop/`):** Built a 21-keypoint webcam hand tracker hardened with `SpikeGuard3D`, a **Chordal SO(3) orientation filter**, One-Euro smoothing, and `PalmPnPEstimator` (`18/18` unit tests passing).

---

## Phase 4: `TinyTactVLA` — Small, Fast, and Candid About Collapse

### What We Built
To replace the sluggish 554.7M diffusion model, we built **`TinyTactVLA` (`~34.7M` trainable params)**: a Video-to-25D policy combining `SpatialSoftmaxKeypoints`, Rectified Flow action generation, and **auxiliary tactile distillation** (training the vision encoder to predict contact states so RGB-only inference retains "visual touch").

### What Broke (and How Diagnostics Caught It)
Early training curves looked deceptively smooth until we inspected latent diagnostics and caught **two silent collapses**:
1. **Perceiver / EMA / `BatchNorm1d` drift** across small multi-task batches collapsed action chunks toward the dataset mean.
2. **FSQ Latent Action Codebook Collapse (`1/1000` active codes):** The quantizer discovered a **domain-binary cheat**, routing almost every visual sample into a single code instead of representing contact semantics.

Replacing fragile normalization, tightening keypoint bottlenecks, and adding diversity regularization lifted active FSQ utilization **`1/1000 → 24/1000`**.

### What Worked
- **RGB-only contact detection:** **`93.8%` accuracy (`F1 = 0.952`)** — the model genuinely learned to see touch from pixels alone.
- **Closed-loop monocular RGB + Language:** Matched the 16× larger Diffusion Policy (`4/10 = 40%` grasp-and-lift) while running **`21×` faster (`58.0 ms` vs. `1,256.7 ms`)**, using just **`239.8 MB` peak VRAM**, with **`0`** self-collisions.

---

## Phase 5 & 6: Wrench-Space $Q_1$ & The Opposing Vector-Field Grabability Engine

### Why We Added Geometric Synthesis
Even a fast policy needs physically sound, diverse grasps to execute or imitate. Naive top-down heuristics fail immediately on mugs, lying cylinders, dumbbells, and slender shafts.

### Phase 5 — HiGHS 6-DoF $Q_1$ & Lynch-Mason Pushing
We implemented a physics-driven synthesizer (`tactile/wrench_space.py`, `tactile/physics_grasp_synthesizer.py`) solving **HiGHS 6-DoF Linear Programming Ferrari-Canny $Q_1$** force closure for grasping and **Lynch & Mason** mechanics for anti-tip planar pushing (`cupped_cradle` vs. `flat_ridge`).
- **Showcase benchmark:** **`13/16 (81.2%)`** overall (**`8/8 = 100%` Pick**, **`3/4 = 75%` Gentle Place**, **`2/4 = 50%` Anti-Tip Push**) at **`639.8 ms/object`** with **`0`** self-collisions.

### Phase 6 — Opposing Vector-Field Grabability (`grabability/`)
We then formulated dexterous grasping as **3D opposing vector-field cancellation**:
- Every surface patch on the target object radiates an **outward unit vector field** decaying exponentially ($\lambda$) into space.
- Every inner palm and finger-pad patch on the Shadow Hand emits an **inward opposing field**.
- An optimal wrap occurs when hand vectors cancel object vectors head-on **and** trace a closed **`e_spiral_loop`** encircling the object's cross-section.

We prototyped this visually in an interactive Open3D sandbox before wiring it directly into the live MuJoCo Studio:

![Open3D Opposing Vector-Field Wrap on Soda Can — 83.5% Cancellation, 209.7° Wrap](./images/open3d_grabability_soda_side.png)

![Open3D Vector-Field Wrap on Horizontal Lying Cylinder](./images/open3d_grabability_cyl_horiz.png)

![Open3D Vector-Field Wrap on Mug — 75.4% Cancellation](./images/open3d_grabability_mug.png)

![Open3D Vector-Field on Thin Pen — The Failure That Motivated Closed-Loop Tactile Reflexes](./images/open3d_grabability_pen.png)

And integrated into our early Gradio Studio interface:

![Vector-Field Grabability Integrated in Early Gradio Studio — Soda Can](./images/main_gui_vf_soda_can.png)

![Vector-Field Grabability Integrated in Early Gradio Studio — Lying Cylinder](./images/main_gui_vf_lying_cyl.png)

### What Worked & The Thin-Pen Turning Point
- **Worked:** `soda_can` hit **83.5% cancellation / 209.7° wrap**, `bottle` hit **87.1% / 239°**, `mug` **75.4%**, and `cyl_horiz` + `sphere_small` passed **9/9** geometric trials (`9/9` suite tests passing).
- **Didn't work:** Look at the thin pen above (`open3d_grabability_pen.png`). Geometrically, the vector field found an ideal pinch. In live MuJoCo dynamics, **an open-loop squeeze nudged the pen aside (`+0.0 cm` lift)**. Thin, light objects cannot be solved by geometry alone — they require closed-loop tactile feedback and table-contact compliance.

---

## Phase 7: Physics Realism Audit & NVIDIA EGGROLL Tactile Reflexes

### Catching the "Magically Glued Pen" Bug
While pushing thin-object performance, we noticed something suspicious in replay videos: occasionally, one viscoelastic fingertip pressed down hard enough to create solver stiction and lift a tiny object with **a single finger** — a simulation artifact that could never survive on real hardware.

Rather than inflating our numbers with fake lifts, we wrote a strict **Physics Realism Audit**:
- Every successful lift must exhibit genuine **2-sided opposing contact** (contact normal opposition angle **$\ge 110^\circ$**, at least two opposing digits).
- Any lift failing that check is flagged as **`ONE_FINGER_CHEAT_DETECTED` / `fake_lift`** and rejected.

### Evolved Closed-Loop Tactile Reflex (`evolution/`)
To handle thin pens, slips, and micro-misalignments honestly, we evolved a compact recurrent tactile reflex (**`minGRU + Causal Transformer`**, only **`879 KB`** on disk!) using **NVIDIA EGGROLL** (Evolution Strategies with low-rank perturbations) on Colab L4 GPUs.

Instead of closing blindly, the policy reads the 28 tactile zones + wrist wrench + finger state and executes an **8 Hz tactile micro-wiggle ("feel-for-the-valley")**, subtly modulating finger flexion and wrist micro-offsets until balanced two-sided contact seats the object cleanly.

At the same time, we graduated from Gradio to a **native PySide6 Desktop Studio** with a built-in **Side-by-Side A/B Benchmark Comparator**:

![Native PySide6 Desktop Studio Running EGGROLL Neural Tactile Reflex](./images/eggroll_desktop_gui_m3.png)

![Desktop Studio A/B Benchmark Tab Comparing Open-Loop vs. EGGROLL](./images/desktop_ab_compare_tab.png)

![Synchronous Side-by-Side A/B Execution Replay Dialog](./images/desktop_ab_replay_dialog.png)

### 272-Trial Head-to-Head Results (`136` Val + `136` Held-Out)

| Benchmark Stage & Policy | Passed / 272 | Pass Rate | Mean Fitness | Audited Fake Lifts | NaN Trials |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Pre-Step-5 `open_loop` | 213 / 272 | 78.3% | 7.64 | 7 | 0 |
| Pre-Step-5 `m4_l4_v3` | 222 / 272 | 81.6% | 8.08 | 5 | 0 |
| Pre-Step-5 `m4_l4_v5_gen220` | 225 / 272 | 82.7% | 8.27 | 2 | 0 |
| Post-Step-5 `open_loop` *(with table compliance)* | 236 / 272 | 86.8% | 8.20 | 5 | 0 |
| **Post-Step-5 `m4_l4_v5_gen220` *(Production)*** | **243 / 272** | **89.3%** | **8.69** | **1** | **0** |
| Post-Step-5 `m4_l4_v6_best` | 244 / 272 | 89.7% | 8.64 | 3 | 0 |

> **Engineering Call:** Even though `v6_best` scored `+1` extra raw pass (`244` vs `243`), we kept **`m4_l4_v5_gen220`** as our production checkpoint (`checkpoints/eggroll_tactile_engine.pt`) because it delivered higher mean fitness (**`8.69`** vs `8.64`) and **3× fewer fake-lift artifacts (`1` vs `3`)**.

---

## Phase 8: Active 3-DOF `1280×720` Head Gimbal & `TinyTactVLA v2`

### Why We Added Active Vision
A bolted-down camera breaks the moment your workspace widens or the wrist occludes the grasp point. Humans constantly move their head to center their hand in foveal vision.

We upgraded the robot from 25 DoF to **28 DoF** by mounting an intrinsic **`Z → Y → X` active head camera gimbal** streaming widescreen **`1280×720`** frames, paired with:
- **`ActiveHeadCameraController` (`tactile/head_camera_controller.py`):** Smooth C1 blend keeping the hand centered while preserving arm and target context.
- **`TinyTactVLA v2` (`35.37M` trainable params, `0.532 GB` peak VRAM):** Dual-scale foveated perception (`224×392` global + `224×224` 50% central fovea crop) + `HeadPoseEncoder` + `AuxGazeHead` predicting full 28-DoF chunks.
- **70% perturbed gaze recovery data collector:** Deliberately knocks the head off-target at episode start so the policy learns to look before reaching (`51/51` unit & integration tests passing).

![Active 3-DOF 1280x720 Head Camera Gimbal & Gaze Controls in Desktop Studio](./images/desktop_active_head_cam.png)

---

## Phase 9: Expanded `1.40m × 1.60m` Workbench & Pure-Python `USDCraft v2`

### Zero-Isaac-Sim Multi-Physics Assets
Everyday dexterity isn't just rigid cans — it's **towels, cables, squishy food, and hinged kitchen tools**. Rather than forcing users to install Isaac Sim, we built a **pure-Python `USDCraft v2 → MuJoCo + <flexcomp>` converter (`assets/usdcraft_importer/`)**, widened the ESD workbench to **`1.40m × 1.60m`**, and curated **46 verified multi-physics assets (`21 MB` total)**:

- `17` **Rigid** items (bottles, mugs, cupcakes, tools)
- `11` **`flex_cloth`** deformable sheets & towels
- `7` **`flex_rod`** flexible cords & straps
- `6` **`flex_soft`** volumetric squishy objects
- `5` **`articulated`** hinged tools (including the Lemon Squeezer below)

![Expanded 1.40m x 1.60m Workbench with Pure-Python USDCraft Articulated Lemon Squeezer](./images/desktop_usdcraft_expanded_workbench.png)

### The 46-Asset Stress Test: 25 Crashes → 0 Crashes
Running our automated stress test across all 46 assets exposed brutal real-world edge cases immediately:
1. **24/46 hard crashes** from a single bug: `_hand_geom_to_digit` evaluated a NumPy `ndarray` in boolean context whenever MuJoCo `<flexcomp>` vertex contacts reported `geom = -1`.
2. **1/46 CUDA OOM crash** on high-vertex asset `ds_R201_09` inside MuJoCo-Warp on 4 GiB VRAM.
3. **Flat `flex_cloth` clearance trap (`0/11` initially):** Rigid top-down collision margins prevented fingertips from pinching 2 mm cloth flush on the table.
4. **Articulated movable-link trap:** Grasping a hinged jaw made the tool fold open instead of lifting.

**Track A Recovery** resolved every crash (`contact_side_body` flex vertex mapping + automatic CPU fallback when Warp VRAM tightens + table-grazing pinch clearance + parent-link bias on articulated tools):

| Physics Class | Assets | Crashes (Before → After) | Strict 2s Pass | Top Sim-Verified | Mean Lift (cm) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `rigid` | 17 | 1 → **0** | **14 / 17 (82.4%)** | **17 / 17 (100.0%)** | 12.85 |
| `flex_soft` | 6 | 6 → **0** | **5 / 6 (83.3%)** | **6 / 6 (100.0%)** | 12.43 |
| `flex_rod` | 7 | 7 → **0** | **4 / 7 (57.1%)** | **4 / 7 (57.1%)** | 6.30 |
| `flex_cloth` | 11 | 11 → **0** | **5 / 11 (45.5%)** | **4 / 11 (36.4%)** | 2.31 |
| `articulated` | 5 | 0 → **0** | **2 / 5 (40.0%)** | **5 / 5 (100.0%)** | 11.63 |
| **Total** | **46** | **25 → 0** | **30 / 46 (65.2%)** | **36 / 46 (78.3%)** | **9.14** |

Overall strict pass rate nearly doubled from **`16/46 (34.8%)` → `30/46 (65.2%)`** with **`0/46` crashes**!

---

## Phase 10: Human Grasp Snapshot Studio, 25-DoF Control, N-Keyframes & Cross-Object Imitation

### Why Physics Alone Still Looked "Robotic"
Even when a planner reliably lifts a mug, dumbbell, or tool, a pure geometric optimizer can grab an awkward edge instead of gripping the handle the way a human instinctively does.

We built an interactive human teaching loop directly into the Desktop Studio (`tactile/human_grasp_snapshots.py`, `tactile/keyframe_imitation_learner.py`):
1. **6 Human Eigengrasp Synergies** (power wrap, precision pinch, tripod, lateral key, cloth edge pinch, handle hook) + **MediaPipe Webcam Freeze** (pose your own hand in front of the webcam, freeze it onto the Shadow Hand) + **SDF Micro-Snap** to seat fingers gently onto the object surface.
2. **Full 25-DoF Direct Joint Control** (7 Franka arm + 18 Shadow Hand sliders, synchronized bidirectionally with FK ↔ IK).
3. **N-Keyframe Sequencer with Middle `★ Ideal Grasp` Anchor:** Author any sequence of waypoints (approach → pre-shape → **`★ Ideal Grasp`** → lift).
4. **Improvisational Cross-Object Affordance Transfer (`improv_level`):** Instead of brittle replay, the engine extracts the object-local sub-part affordance from `★ Ideal Grasp` and improvises onto unseen objects — e.g., teaching a handle wrap on a horizontal **`dumbbell`** transfers zero-shot onto the vertical shaft of an unseen **`t_tool`** (automatically switching to a thumb-up `+π/2` side-wrap while clearing the overhanging T-head!).
5. **DemoGen 28-DoF HDF5 Multiplier (`scripts/demogen_from_snapshots.py`):** Expands a handful of human-authored keyframes into randomized, physics-verified 28-DoF VLA datasets.

![Human Grasp Snapshot Studio: 6 Eigengrasps, SDF Micro-Snap & MediaPipe Webcam Freeze](./images/desktop_snapshot_studio_1280x720.png)

![25-DoF Direct Arm & Hand Joint Control + N-Keyframe Sequencer with Ideal Grasp Anchor](./images/desktop_snap_keyframes_joints_1280x720.png)

### Desktop UX, Lock-Free Rendering & Diagnostics Polish
Building a real tool meant fixing every UX paper cut we hit ourselves:
- **Resizable & Hideable Workspace Panes** so `1280×720` laptop screens never clip sidebars and users can switch to a clean viewport + bottom camera strip view.
- **Lock-Free Live Viewport Rendering + Coalesced Sliders (`30 ms` / `180 ms`) + Cached SDFs** so dragging any of the 25 joint sliders or generating VLA demos never freezes the Qt UI.
- **Auto-Spawn Before Test Pick, Live Speed Control (`step_delay_fn`), and Adaptive `+8/16/24 mm` Clearance Micro-Lift** (rescuing delicate low-clearance assets like `Cupcake`).
- **Structured JSONL Diagnostics Tab** automatically tagging root causes for every execution.

![Ergonomic Resizable 1280x720 Desktop Sidebar Layout](./images/desktop_pick_sidebar_1280x720.png)

![Distraction-Free Mode: Hideable Panels with Clean Viewport & Bottom Camera Strip](./images/desktop_clean_cameras_1280x720.png)

![Execution Replay Bar with Speed Controls and Scrubber](./images/desktop_exec_replay_bar.png)

![Structured JSONL Diagnostics & Automated Root-Cause Inspector](./images/diagnostics_gui_tab.png)

---

## Phase 11: Open-Sourcing DexForgeVLA — Pluggable VLA API Kit & Cross-Platform Binaries

Once the studio matured, we wanted anyone in the robotics community to be able to (a) **plug in their own VLA model in minutes** and (b) **run the desktop app on Windows, Linux, or macOS without wrestling with Conda/CUDA**.

### 1. The Zero-Dependency Pluggable VLA Policy API Kit (`vla_api/`)
We built `vla_api/` with two first-class integration paths:
- **In-Process Python SDK:** Subclass `BaseVLAPolicy` (`reset`, `predict`) and evaluate via `DexGraspEnvBridge` + `run_vla_rollout`.
- **Out-of-Process HTTP/JSON Server (`VLAPolicyServer` / `RemoteHTTPVLAPolicy`):** Uses only Python stdlib + NumPy on the model server side — **zero MuJoCo required on your VLA GPU machine!** Host OpenVLA, Octo, π0, SmolVLA, GR00T, or TinyTactVLA in its own virtualenv and point DexForgeVLA at it:

```bash
# Terminal 1 (your VLA model's Python env — no MuJoCo needed)
python -m vla_api.server --policy my_module:MyVLA --host 0.0.0.0 --port 8000

# Terminal 2 (DexForgeVLA Studio)
python -m vla_api.cli --policy http://127.0.0.1:8000 --object soda_can --instruction "pick up the soda can"
```

Supports **`absolute_28d`**, **`delta_28d`**, **`absolute_25d`**, **`delta_25d`**, **`absolute_13d`**, and **`delta_13d`** — and whenever an external VLA outputs 13D or 25D actions, DexForgeVLA's **Active 3-DOF Head Gimbal tracks the hand automatically** while **`TactileSafetyShield`** protects the arm.

### 2. Standalone Windows, Linux & macOS Executables
We built `desktop_launcher.py`, `packaging/dexforgevla.spec`, `packaging/build_desktop.py`, and an automated GitHub Actions release matrix (`.github/workflows/build-desktop-binaries.yml`) bundling MuJoCo, PySide6, CPU PyTorch, the Franka + Shadow Hand + D435i meshes, all 46 USDCraft assets, and the 879 KB EGGROLL checkpoint into standalone apps.

Even packaging taught us real lessons on the very first CI run:
- Stripped unused legacy `3d_models/` `<asset>` entries during procedural & USDCraft XML composition so clean clones don't need 167 MB of unused meshes.
- Guarded `MUJOCO_GL=egl` to Linux-only (Windows WGL and macOS CGL break if forced to `egl`).
- Caught PyInstaller missing dynamic `OpenGL.platform.*` submodules via our automated `<built_binary> --self-test` gate on GitHub Actions!

---

## Complete Post-Mortem: What Worked vs. What Didn't

| Area | What Worked | What Didn't (and Why It Mattered) |
| :--- | :--- | :--- |
| **Simulation & Assets** | Viscoelastic silicone contacts (`36% → 100%`); pure-Python `USDCraft v2 → MuJoCo <flexcomp>` (46 assets / 21 MB, zero Isaac Sim) | Rigid contacts & weak wrists; unguarded `geom = -1` flex contacts (24/46 crashes); 4 GiB CUDA Warp OOM without CPU fallback |
| **Grasp Synthesis** | Opposing vector-field cancellation + `e_spiral_loop`; HiGHS 6-DoF $Q_1$; adaptive `+8/16/24 mm` micro-lifts | Pure open-loop execution on thin pens (`+0.0 cm` slip); rigid clearance boxes on 2 mm cloth; grasping hinged child links |
| **ML & Reflexes** | `TinyTactVLA v2` (`35.37M`, `58 ms`, `0.532 GB` VRAM, `93.8%` visual touch); EGGROLL `m4_l4_v5` 8 Hz reflex (**89.3%** pass, **1** fake lift) | 554.7M Diffusion Policy on 92 demos (**40%** closed-loop, `1.25s` latency); FSQ codebook collapse (`1/1000`); trusting raw lift without 2-sided opposition auditing |
| **Human Imitation & Tooling** | 6 eigengrasps + 25-DoF FK↔IK + `★ Ideal Grasp` cross-object transfer; lock-free rendering; `vla_api/` SDK + HTTP server | Synchronous renders & SDF rebuilds on the Qt main thread (UI freezes); forcing `MUJOCO_GL=egl` cross-platform; shipping un-self-tested PyInstaller builds |

---

## What Still Needs Work (Why `v1.0.0` Is Only the Beginning) & Call for Contributors

We want to be completely candid: **`DexForgeVLA v1.0.0` is a working first release, not finished software.** Releasing early is intentional — we are constantly executing to improve it, and we want contributors who share the *simulation-freedom → real-world-constraint* vision to build alongside us.

Here is our concrete list of what is **not good enough yet** and what we are tackling next:

1. **Deformable Cloth (`45.5%`) & Articulated Tools (`40.0%`):** Rigid (`82.4%`) and soft (`83.3%`) grasping are solid, but thin cloth sheets and hinged tools still fail over half the time. We need tactile-guided table-sliding pinch policies and two-stage handle-locking grasps.
2. **Large-Scale 28-DoF Imitation Learning (`TinyTactVLA v2` + DemoGen):** Our imitation-learning pipeline, human keyframe studio, and DemoGen multiplier are wired end-to-end, but we have not yet trained a single large-scale generalist 28-DoF checkpoint across all 46 USDCraft assets with heavy visual/physical domain randomization.
3. **Bridging Simulation Freedom to Constrained Real Hardware:** Training with privileged sim teachers (SDFs, 28-zone touch, oracle resets) and distilling down to constrained real-world observation spaces (noisy RGB, partial wrist occlusion, limited joint torque/compliance) needs dedicated sim-to-real benchmarks and physical robot hardware adapters.
4. **Richer Pluggable VLA Adapters (`vla_api/`):** `vla_api/` already lets any external model connect over Python or HTTP/JSON; next we want turnkey community adapters for **OpenVLA, Octo, π0, SmolVLA, and GR00T** plus standardized leaderboard scripts.
5. **Performance, GPU Packaging & Browser-Native WebAssembly Studio:** Our `v1.0.0` Windows/Linux/macOS binaries ship portable CPU PyTorch for universal compatibility (~270–516 MB). Next we want optional CUDA-accelerated desktop builds, faster startup/UX polish, and a zero-install browser studio (**`mujoco_wasm` + `onnxruntime-web` EGGROLL + React/Dockview**).
6. **Monocular Video → Automatic `★ Ideal Grasp` Keyframes & Bimanual Control:** Extracting human N-keyframes directly from a 3-second smartphone clip, and expanding from single-arm dexterity to bimanual cloth folding and tool actuation.

### Join the Vision — Contribute to DexForgeVLA
Whether you want to plug in your VLA via `vla_api`, add new multi-physics objects, improve cloth/articulated grasping, build a browser WASM frontend, or test sim-to-real transfer on real hardware, **we'd love your help**:
- **Repository & Issues:** [github.com/Anurag9689/DexForgeVLA](https://github.com/Anurag9689/DexForgeVLA)
- **Download `v1.0.0` (Windows, Linux, macOS):** [github.com/Anurag9689/DexForgeVLA/releases/tag/v1.0.0](https://github.com/Anurag9689/DexForgeVLA/releases/tag/v1.0.0)

---

### Links & Resources
- **GitHub Repository:** [github.com/Anurag9689/DexForgeVLA](https://github.com/Anurag9689/DexForgeVLA)
- **Standalone Desktop Apps (Windows, Linux & macOS):** [DexForgeVLA v1.0.0 Release](https://github.com/Anurag9689/DexForgeVLA/releases/tag/v1.0.0)
- **Interactive Walkthrough Video:** [dexforgevla-walkthrough.mp4](./videos/dexforgevla-walkthrough.mp4)
- **2-Minute Summary Version:** [DexForgeVLA at a Glance](./dexforgevla-glance-summary.md)
- **Built with:** MuJoCo, PyTorch, MuJoCo-Warp, PySide6, HiGHS/SciPy, Open3D, MediaPipe, and an uncompromising refusal to count fake lifts.
