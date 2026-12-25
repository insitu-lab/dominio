# DOMÍNIO — Changelog

## 1.4.7 — AVENIDA (baseline verified 2026-12-07)
The version is identified by the title in index.html. Source inspection indicates these systems exist in the current implementation:
- Cinematic studio ident, startup notices, orientation handling, landscape-first menu and settings screen.
- Procedural material library, PBR surface maps, local CC0 photographic surfaces, architectural kits, urban detailing and city districts.
- Articulated civilian character with hand-based powers, reusable sculpted vehicle geometry, emergent encounters and social simulation.
- HDR render pass with combined AO approximation, bloom, edge-aware smoothing and grading; automatic resolution and limited light pool.
- Local persistence, property and opportunity systems, and installed iOS web-app version checking.

These entries describe code observed at the baseline, not necessarily features first introduced in this release. Historical release details and runtime validation have not yet been reconstructed.

## Documentation continuity
Added a durable project checkpoint and agent workflow to preserve project state outside conversation history. No gameplay source changes are part of this documentation update.

## 1.4.8 — PRÓLOGO
Preserved 1.4.7 menu appearance; added a skippable in-engine opening with narrative captions, short transition on subsequent entries, and softened studio-intro audio. Existing saved progress is retained by design. Inline scripts parsed successfully; runtime/device testing pending.

## 1.5.0 — DISTRITO
Central urban pilot with mounted signage, varied storefronts, street and sidewalk details, corrected road markings and sidewalk-based NPC paths. Secondary building dimensions adjusted for clearance without changing property coordinates. Syntax and geometric checks passed; device validation pending.

## 1.5.1 — PRESENÇA
Added a version-pinned CC0 GLB character loader, animated model pooling and a procedural fallback. Idle/walk blending is implemented; real asset loading and mobile gameplay still require verification. No menu or save changes.

## 1.5.2 — MOBILIDADE
Added external vehicle GLB integration, wheel animation, nearby pooling, character idle variation, guarded GLB transport and an asset validation/mirroring utility. Syntax and provider metadata checked; downloads and in-game appearance not yet verified. Intro sound refinement remains a separate planned item.

## 1.5.3 — FLUXO
Directional traffic lanes, braking, headway, signal phase logic, curved intersection trajectories, distance-based gait and smoother animation blending. Added read-only GitHub Actions asset validation workflow. Syntax and isolated lane/signal checks passed; model downloads and browser gameplay not confirmed.

## 1.5.4 — HORIZONTE
Eight hash-verified character/vehicle GLB assets physically mirrored into main. Reworked day/night sun, lighting, cloud shading and weather fog; reduced screen vignette. Replaced studio intro sound with an original gentle synchronized motif. JavaScript, 1440 solar-state checks and PCM sample validation passed. Browser smoke workflow added; real-device rendering, listening and performance remain unverified.

## 1.5.5 — RUA VIVA
Central sidewalk start, corrected third-person orientation and cinematic framing, staged nearby pedestrians/traffic with initial lane clearance, and terminal asset fallback reporting. 1.5.4 Chromium smoke passed (five character profiles, three vehicle types loaded; no nearby detailed car rendered). Expanded smoke now requires detailed vehicles and walking persistence. 1.5.5 syntax passed; new browser/device validation pending.

## 1.5.6 — RUA VIVA (update reliability)
Fixed stale hardcoded menu version and distinguished repository releases from published builds. Recheck before same-origin update, timeout and explicit pending/unverified states. Nine release-state cases and inline script parsing passed. Actual Pages publication and iOS behavior pending.

## 1.5.7 — DESPERTAR
Experimental in-engine basketball prologue, friend rivalry, shoulder-camera confrontation, eight-tap strength reveal, dedicated court, scripted camera and ball motion, subtitles and provisional sound effects. Existing saves and menu preserved; skippable and reduced-motion path. Syntax checked; cinematic screenshots and runtime tests pending. Dedicated sports/facial animation and voice recordings not yet present.

## 1.5.8 — DESPERTAR (dialogue integration)
Six synchronized voice cues with optional MP3 decoding, subtitle fallback, skip cancellation, longer reveal and replay URL. Source parses; original voice files prepared but not yet uploaded; runtime audio verification pending.

## 1.5.9 — DESPERTAR (technical correction)
Explicit cinematic viewport sizing, two-bone arm IK, movement-derived gait, revised actor clearance and orientation, audio-driven jaw motion when voice assets exist. Verified skeleton names from actual GLBs and inline syntax; new browser and iOS validation pending. Not a replacement for dedicated sports or facial animation.

## 1.5.10 — DESPERTAR
Dialogue preload, diagnostics, duration validation and late cue recovery; six original MP3s installed with manifest. Native run/sports clip support prepared; three original CMU motion archives staged, not retargeted. Prior Chromium gameplay checks passed; strict all-voice browser test and mobile validation pending. Menu and saves unchanged.

## 1.5.11–1.5.12 — DESPERTAR
Six recorded voices verified decoded/played in Chromium; original BVH sources extracted and retarget pipeline integrated, initial track-name failure corrected. Two clothed, rigged GLB candidates with 34 real facial targets each generated and mirrored. Experimental cinematic cast available through ?cast=1&prologue=1, not default until visual/runtime validation. Menus and saves preserved. Strict retarget/cast tests pending; no phone performance or phoneme lip sync claim.

## 1.5.13 — DESPERTAR
Unified canvas-based projection and viewport across gameplay and cinematics; isolate humanoid normalization from animated roots; correct actual experimental actor selection. Added mobile DPR 3 projection and rig-proportion checks and screenshots. Syntax checked; new runtime and iOS validation pending. Menu and save schema unchanged.

## 1.5.14 — DESPERTAR
Four-sided cinematic neighborhood, textured court, improved lighting, foliage, benches and shot-specific lenses. Incorrect experimental friend model quarantined pending replacement; prior male model is temporary. Syntax checked, runtime visual validation pending. Menu/save schema unchanged.

## 1.5.15 — DESPERTAR
Skeletal basketball possession, release-based ballistic flight, improved pickup/pass timing, stable head gaze and real reach diagnostic. Syntax checked; browser and visual validation pending. Menus and saves unchanged.

## 1.5.16 — DESPERTAR
Dribble targets now use the actual shoulder location and measured limb reach. Both cinematic cast source recipes explicitly select male anatomy and different sports clothing; rejected female preset removed from friend recipe. Export triggered; generated GLBs and visual/runtime checks pending. Existing binaries, menus and saves preserved.

## 1.5.17 — DESPERTAR
Pinned successful male cast export and updated runtime hashes, enabled both new actor roles in cinematic cast mode. Syntax verified; mirror installation and browser/visual validation pending. Menus and saves preserved.

## 1.5.18 — DESPERTAR
Cinematic court and surrounding surfaces now use existing local photographic Poly Haven textures. Dynamic cinematic shadow refresh, shadow-casting foliage/facade batches and revised filtering; low mode retains shadow disable. Inline syntax verified; screenshots and performance validation pending. Menus and saves unchanged.

## 1.5.21 — iOS emergency stability
Commit 8680fd9207700d88045dd087e237154ac1fe9415. iOS default uses lighter legacy cast (explicit cast=1 permits expensive experimental models), disables MSAA, caps automatic DPR at 1, reduces cinematic shadow map to 512 and refreshes at 160ms cadence, defers detailed vehicle assets until gameplay, adapts cinematic pixel ratio and disposes court-only geometries/materials and shadow target while preserving world-shared resources. Syntax passed; real Safari stability and runtime smoke pending. Save schema and repeated full prologue preserved. Previous 1.5.19 default cast and 1.5.20 replay commits remain intact except iOS default cast safety override. Tree importer commit 27c5c1662858b3526f1f2c10de527eb6f81e8d70 exists; integration pending. Do not promote to 1.6 or claim crash solved before device testing.

## 1.5.24 — reference-driven court reconstruction
Verified baseline 1.5.23. Original Poly Haven tree import failed size assertion (100974143 bytes). Commit cfa2c5dc7b24f11e2635eadfc86966a8922787ed changes import pipeline to offline mesh simplification, 512px WebP textures and meshopt GLB; rejects outputs >8 MB or >100k triangles. Runtime commit 4ca0efd6ef4f096398c5a225804086a01aec5ad8 loads the local optimized tree asynchronously, retains fallback on errors, uses four shared-geometry placements on mobile, six desktop, limits shadow casting and disposes exclusive textures. Court facades now use scaled UVs; chain-link fence uses alpha-tested diamond texture at physical scale; warmer sun and textured painted key. Inline syntax passed; asset pipeline, browser captures and mobile validation pending. Menus, PWA, saves and repeat prologue unchanged. Do not claim reference quality or promote to 1.6 until visually verified.

## 1.5.25 — mobile cinematic cast
Baseline 1.5.24; tree import 48085413824 succeeded (1,405,968 bytes, 76,321 triangles) and deployment 48085521567 succeeded. Previous smoke 48085264025 measured facial bindings 220/200 and grip 0, but failed later browser checks. New mobile cast workflow commit 4933464d4a05ddfb78fae102e9f469a39b408ad4 succeeded in run 48086935468; low-detail export, 512px textures and meshopt, verified joint/animation/morph and decoded geometry budgets. Runtime commit 8b644631f0df25d3a6331f38ac0eba51046f249c selects verified local mobile manifest and checks SHA256, waits up to 12 s for actor readiness before prologue, defers vehicles on all mobile, enables actor shadows. Test commit 6c8a66bdd48cc3ac763031374e4a3bfa4def266a adjusts deferred asset handling and requires actual imported trees. Syntax passed; runtime and visual/device stability pending. Current mobile models use existing sports clothing recipes, not the final reference wardrobe. Menus, PWA, saves and repeated prologue preserved. Do not claim photorealism.

## 1.5.26 — reference fidelity gate, urban wardrobe candidate
Inspected actual 1.5.24 browser artifact 16179341612: jersey cast, crude tree fallback (diagnostics showed tree GLB 404 in that historical checkout), generic box facades and flat lighting remain materially different from target. User requires matching reference appearance, not merely inspired approximation; no 1.6 promotion before actual comparative captures. Target: gray hoodie with drawstrings and infinity emblem, dark cargo trousers, white sneakers, short dark curls; friend black/teal jacket and dark backward cap; realistic anatomy, worn court, masonry, leafy shadows, original framing. Keep menus, PWA, saves and prologue. New separate wardrobe recipes commits 8e745b57 and 672be631; catalog lacks exact hoodie, so dark techwear jacket is a temporary candidate only. Workflow 12bc9790 export failed because pinned generator rejects makeup parameter; removed it in eded9425 and 9070c732 and adjusted hero skin macro parameters. Runtime cf0644da prefers urban manifest, falls back to verified mobile assets if missing, refines facial timing and fill lighting, measures actual elapsed time for adaptive resolution. Inline syntax passed, deployment 48089490877 succeeded before new wardrobe binaries. New export and visual verification pending; no claim of fidelity, physical mobile stability or finished wardrobe. Old 1.5.25 test run 48087025715 timed out; newer smoke pending.

## 1.5.27–1.5.28 — reference-driven environment and fitted hoodie
Read exact supplied visual references: close-up grey hood-down sweatshirt, pale drawstrings, small gold infinity at left chest and larger back mark, cargo trousers; running shot blue/beige low-rise masonry, barred windows, chain-link, worn floor and leaf shadows. 1.5.27 commit 3eb128dbc7a6683b28a1c2a8f804c6a7cbe90009 adds close low-rise facade layout, blue/beige masonry, barred windows, boundary walls and painted infinity, weathering overlay and closer tree placements. Urban cast export run 48090463473 succeeded (hero 3,115,872 bytes / 37,392 tris; friend 3,816,580 bytes / 51,228 tris); updated triangle budget to 52k, retained older mobile fallbacks. Hoodie source import 48090473732 succeeded: pinned 684848-byte CC0 donor by CharacterCreator, sha256 264ad136179ac35326a273116652cf44badc189f6c78f09d188ecda19b3fd969; donor UE-style 52-bone rig vs target Mixamo-style rig. Module commit 45f32a61563bfe25a47ea7bf02d2f82b665c9208 maps weighted garment vertices into target rest skeleton and projects weighted cords and embroidery onto surface. Integration 1.5.28 baccd67b7f384126bbf8e36a520bf90198d5538b uses pinned donor and retains prior garment on fitting failure; ?hoodie=0 disables candidate. Inline/module syntax validated. Targeted visual capture script 74ad4519 and workflow 03449ab3 require actual urban variant, hoodie fit, four details, and real tree loaded, save JPEGs and logs. No verified new visual match yet: do not approve 1.6, do not claim exact hoodie or anatomy, curls, lighting, device stability until new real frames are inspected. Menus, save schema, PWA, and prologue retained.

## 1.5.30 — authored cinematic camera
Verified baseline 1.5.29 (cbf8f34e; improved body weight shifts, framing and dribble reach). Actual 1.5.28 reference capture 48091404489 technically passed, visual quality rejected. 1.5.30 commit 4835cf6893ce6386519f7ef658dd73191e679d83 replaces raw camera coordinates with ten deliberate takes: 28–55 mm full-frame-equivalent fixed horizontal-gate lenses, eased dolly moves, analytically damped tracking and eyelines, motivated hard cuts, court bounds and per-frame head projection / camera velocity diagnostics. Syntax passed. Reference capture test now records a real WebM and samples three opening takes with portrait still and camera timing JSON. Video, visual quality, mobile performance and full prologue stability not yet confirmed. No approval for 1.6. Menus, PWA, saves and prologue preserved.

## 1.5.31 — cinematic pacing and audible mix
Commit 2075fee16709000d5be95999c43354e0080cb7f5. Reviewed real 1.5.30 captures/video; no artistic approval. User reports rushed narrative and missing sound. Start button now explicitly activates/resumes the audio bus before awaiting character readiness, following MDN/Chrome autoplay guidance. Added temporary synthesized filtered environmental ambience and post-limiter RMS diagnostics, cleaned up on story exit. Retimed editorial beats to 45 seconds before interaction (previously 32), with longer introductory shots and dialogue/reaction space; six existing dialogue recordings preserved and cues retimed, late starts play full clip rather than truncate. Inline syntax and five timeline landmarks validated. Physical device audibility, dialogue synchronization, new video and overall visual quality pending. Existing save schema, menu, PWA and interaction preserved. Grounding investigation is a separate pending integration; do not claim foot locking validated or final ambience recorded. No 1.6 approval.

## 1.5.32 — contact-aware motion and Foley candidate
Commit 2614f3206cb3625b9e9b9e3403bbd4b155d84e8a replaces urban cast run clip with CMU captured run when bake succeeds; corrects discontinuity in the running travel curve; adds per-foot contact detection, bounded world-space stance locks and two-bone IK, plus camera-relative stereo Foley buffers for footfalls, basketball bounce, rim, power, breathing and distant birds. These effects are synthesized placeholders, not recorded natural ambience. Syntax passed. Reference 1.5.30 video artifact 16182771539 inspected: 51.32 s, video only (VP8), three opening takes, 59 camera samples, max reported angular rate 2.7 deg/s, still visually rejected. 1.5.31 deployed successfully (48093783314), its audio signal test 48093786217 was still running at check and logs not yet available. Test commits 25ee0122 and b09a569a extend reference smoke to capture running pose, contact-triggered step events, measured output and three-second MediaRecorder audio mix. New tests/publication pending, no claim of physical-device audio, verified foot locking, or visual match. Pacing, save schema, menu, PWA and interaction retained. Next inspect actual audio/video and quantify contact errors; prioritize genuine recorded ambience/foley and animation corrections before visual approval. No 1.6 promotion.

## 1.5.33 — user-device film review and framing corrections
Reviewed the user's 85.66-second Android screen recording at two-second intervals: visible rigid dribble, unconvincing posture and reaction, empty dialogue framing at approximately 56–60 s, weak reveal, simple facades and artificial clothing/hair. Recording had AAC audio, overall mean -26.6 dBFS, peak -2.6 dBFS, near-silent interval 8.68–30.31 s at -45 dB threshold; these are recording measurements, not proof of all in-game voices. Screen recording showed 1.5.32 awaiting publication, so do not attribute all defects to the new build. Commit 87b03cf535094ba7364ee7ac51242ab8dc878860 replaces overly wide opening, ball-only pan, and fixed-distance dialogue coverage with an arrival single and separation-aware two-shot; tracks both actors' projected heads and chests. Syntax passed, browser/device visual validation pending. Preserve previous gameplay, menus, saves and PWA. User rating 50/3000 is an artistic rejection, not a technical benchmark. No 1.6 approval.


## 1.5.39 — camera diagnostics and two-shot framing gate
Added visibility-aware cinematic camera diagnostics (`visible`, intended `composition`, and actor head/chest frame bounds) so off-screen projections of actors who are not part of a shot are not misreported. Reference smoke now waits for the actual dialogue two-shot and requires both visible actors to fit the frame. No camera paths, story timing, menu, save data, or gameplay behavior changed. Validation is pending the new GitHub Actions reference-capture run; previous 1.5.38 run loaded the urban cast, fitted hoodie, four court trees, six motion clips and six dialogue assets, but its browser gameplay smoke was cancelled. Mobile Safari and visual approval remain outstanding.

## 1.5.40 — cinematic cast material refinement (candidate)
Commit 0b2f02ade269129b8b107cd386f849f9b0856402 separates fitted hoodie/sweatshirt materials from other clothing, gently lifts their base color toward neutral grey, and adjusts skin/hair roughness and environment response. This is a restrained material pass, not a replacement for the still-generic cast. The 1.5.39 reference capture (run 51700790195, artifact 17814289066) confirms both urban cast models, fitted hoodie with four details, four court trees, six motion clips, six dialogue assets and actual audio capture. Reviewed stills show the cast and neighborhood remain visibly stylized and below the intended realism; no artistic approval. Dialogue take 11 reports both actors visible and within the measured frame. The diagnostic 1–2 FPS is from headless Chromium with SwiftShader and is not a device-performance measurement. Browser gameplay smoke 51700786144 remained in progress at review; 1.5.40 material changes have not yet been visually validated. Menus, PWA, controls, story timing and save schema unchanged. No 1.6 promotion.


## 1.5.41 — crowd flow and test reliability
Added a local spatial-hash crowd-flow pass after pedestrian route updates. Nearby pedestrians now receive small symmetric personal-space corrections and yield gently around moving cars, while their existing route goals, identities and social state remain authoritative. Corrections are capped per frame and pass through the existing pedestrian collision check. Added a compact runtime diagnostic (crowdFlow) for active pedestrians, close pairs and adjusted actors. Menus, controls, story and save schema unchanged. Prior browser smoke: standard mode passed; cast mode completed asset, IK, grip, facial-binding, separation and projection checks but failed on a 30-second screenshot timeout under heavy SwiftShader rendering. Screenshot timeouts raised to 90 seconds; rerun pending. The new crowd-flow code itself has not yet passed browser validation.
## 1.5.42 — pedestrian anticipation (2026-12-25)
- Main source commit d22f890dd31fb0633eecbb592f6af1d94361cdd7 upgrades the crowd-flow layer: pedestrians now predict a moving vehicle's near-future position from heading and signed speed, yield to fast player movement when on a collision course, and keep the existing local personal-space separation. New runtime counters expose vehicle and player yielding in `document.body.dataset.crowdFlow`.
- The change runs after the existing NPC route/social update, retains collision checks and the 0.12 m/frame correction cap, and does not rewrite routes or touch menus, controls, story, PWA, or save data. Browser validation for 1.5.42 is pending; do not claim the behavior is proven until the new smoke run finishes and its diagnostics are inspected. No iOS device benchmark or 1.6 approval.
## 1.5.43 — pedestrian approach correction (2026-12-25)
- Source commit b54eb430e0f08f7927c4ce0d1580f5395903203c corrects the player-yield condition: pedestrians now respond when the player's velocity points toward them, rather than when the player is moving away or across their path. The response is based on positive closing speed. This corrects a logic defect found during source review; runtime validation pending.

## 1.5.44 — traffic pedestrian awareness (2026-12-25)
- Source commit d0ff83f8fa6a934ffa766c392214714f5898061e makes traffic evaluate pedestrians in its projected lane and reduce its target speed when one is ahead. A read-only `document.body.dataset.trafficAwareness` counter reports braking decisions. Menus, controls, routes, story, and save schema unchanged; browser validation pending.

## 1.5.45 — braking-distance envelope (2026-12-25)
- Source commit fc272c1701bede1152106fbb6041678775ef7389 refines pedestrian-aware braking using a stopping-speed envelope based on available forward distance and a 6.5 m/s² deceleration assumption, with a 4.4 m vehicle-center buffer and 1.7 m lane corridor. This is a simulation heuristic, not a physics-certified stopping distance. Browser gameplay and mobile-device validation pending.


## 1.5.46 — laços sociais recíprocos (2026-12-25)
- Commit `56a38fd087b43abfa85fe4f0f5397018d79cd494` corrige a amizade unilateral no encontro em que um pedestre ajuda outro: os dois passam a registrar o vínculo, a pessoa ajudada recebe redução moderada de estresse e ambos guardam a lembrança. Reencontros de amizades já existentes agora produzem uma breve conversa e pequenos efeitos positivos de humor/estresse. O estado usa os Sets `friends` já existentes; nenhum campo novo de save foi criado.
- Commit de teste `a185103a46a84ec6a87d3958b6dba130cb984f49` acrescenta uma prova de amizade recíproca e reencontro ao browser smoke. A validação da 1.5.46 ainda está pendente. Menus, controles, rotas, história, PWA e esquema de saves não foram intencionalmente alterados.

- Test commit `be12ddeb9e0635b29c9ad3b754ec9dd62e046de1` acrescenta probes controlados no browser smoke para exigir afastamento de pedestre diante do jogador, afastamento diante de veículo em movimento e redução da velocidade-alvo do trânsito ao encontrar pedestre na faixa. Resultado pendente; os cenários sintéticos verificam os caminhos lógicos, não substituem teste de colisão contínuo nem validação em aparelho.


## 1.5.47 — Abertura em plano conjunto
- A abertura da cena de quadra agora apresenta os dois personagens desde o primeiro plano, em vez de manter o amigo fora de cena até a sequência de diálogo.
- O primeiro enquadramento foi ampliado para incluir ambos e a relação espacial da quadra; o amigo recebe movimento sutil de espera durante o início.
- Alteração candidata: ainda depende de captura visual e revisão de enquadramento; não declarar a introdução aprovada sem inspecionar o resultado.


## 1.5.48 — Introdução com interação desde o primeiro plano
- Substituído o modelo do companheiro cinematográfico: a captura anterior mostrou que `dominio-friend` apresentava uma personagem feminina, em desacordo com a direção aprovada para o elenco masculino. A cena agora usa o modelo masculino `hiker` já presente no pipeline de personagens.
- O companheiro entra em movimento desde a abertura, aproximando-se do protagonista em vez de permanecer parado fora da ação.
- A primeira fala do amigo foi antecipada para o começo da cena, sincronizando provocação, aproximação e drible.
- O primeiro enquadramento agora é identificado nos diagnósticos como plano conjunto.
- Smoke test: adicionada captura e asserção explícita de visibilidade/enquadramento dos dois atores no primeiro plano; corrigido acesso de testes a funções/estado privados por uma ponte local restrita a localhost.
- Ainda requer captura visual e execução dos dois modos de gameplay antes de aprovação.

- 1.5.48 complemento: gesto de cumprimento usando o clip `wave` quando disponível e passos espaciais do companheiro durante a aproximação inicial.


## 1.5.49 — Diagnóstico da aproximação do companheiro
- Build label atualizado para 1.5.49.
- Adicionado diagnóstico de posição/velocidade do amigo durante a aproximação inicial para comprovar que ele se move em vez de apenas estar visível.
- Smoke test agora exige o modelo `hiker` e velocidade de aproximação positiva no primeiro plano.

- QA final: diagnóstico explícito `prologueCompanionModel` para verificar a identidade do modelo em runtime; smoke exige `hiker` tanto no estado do ator quanto no diagnóstico.
