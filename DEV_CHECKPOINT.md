# DOMÍNIO — Development checkpoint

Updated: 2026-12-07
Version: DOMÍNIO ∞ — NOVA ERA · 1.4.7 — AVENIDA
Branch: main
Verified index.html blob: a093dfffb379dd967087ba95a289fbdad576cfaf

## Direction
Original urban open-world sandbox with extraordinary freedom and powers. GTA is a reference for open-world gameplay; God of War is a graphics-quality reference only. The game should not become a God of War clone.

## Verified current state
Source inspection of index.html confirms the version title and code sections for cinematic onboarding, main menu, settings, procedural PBR surfaces, local photographic surfaces, urban architecture/districts, reusable civilian and vehicle meshes, emergent simulation, hand-based powers, HDR rendering and post-processing, local persistence, property/opportunity systems, and iOS web-app version checking.

## Current work
Establish durable documentation and frequent commit/checkpoint workflow. Gameplay source is deliberately unchanged in this checkpoint.

## Next steps
- Read the latest actual source and recent Git commits before modifying the game.
- Recover earlier release decisions from Git history where possible; do not fabricate missing decisions.
- Continue improving the urban world, graphical fidelity and freedom of interaction according to current user requests, with attention to mobile performance.
- Maintain this file and CHANGELOG.md at each meaningful development milestone. See AGENTS.md for rules.

## Validation and limitations
Version and listed code sections were verified in the repository. Browser deployment, real gameplay, performance, and the earlier conversation history have not been verified or reconstructed here. The exact latest runtime state may differ from source. Do not interpret this checkpoint as a full transcript or a completed gameplay test.

## Feedback direto do jogador — 2026-12-07
- O menu entra diretamente no gameplay; falta uma cutscene de abertura e uma história que dê sentido ao mundo e ao personagem.
- Os sons da introdução não combinam com a animação e estão exagerados; devem ser contidos, coerentes e sincronizados.
- O jogo ainda parece sem alma, feio e estranho. A prioridade é identidade audiovisual e narrativa, não apenas resolução, efeitos ou um menu bonito.
- Captura fornecida mostra o menu 1.4.6, com atualização disponível; o repositório precisa ser consultado antes de alterar a versão mais recente.
- Manter a identidade de mundo aberto urbano original, com liberdade de sandbox; narrativa deve contextualizar e não restringir essa liberdade.

### Esclarecimento após testar a 1.4.7
O jogador considera o menu da 1.4.7 um dos melhores até agora: bonito, aprovado visualmente. Preservar o menu e a identidade visual; não redesenhar. Os efeitos sonoros melhoraram, mas ainda precisam de refinamento e coerência com a animação, sem exagero. Priorizar prólogo narrativo e transição cinematográfica real para o mundo 3D.

## 1.4.8 — PRÓLOGO (2026-12-07)
Current source blob: 6a422e1ad768d412515c45e38a44d8732813f5b0; game commit 02c70161e2ef10860492f51ce8fbf47a3c3118ca. Supersedes the 1.4.7 baseline above.
- Approved 1.4.7 menu layout and visual identity preserved.
- Added skippable 22-second opening using real city 3D camera shots, animated city inhabitants and traffic, cinematic bars and original Portuguese narrative captions. Subsequent entry uses a short 3.5-second transition, no save reset. Reduced-motion preference uses short transition.
- Refined intro sound envelope: less sub-bass, noise and sharper accents while retaining synchronized cues and underlying score. No recorded dialogue or new voiceover yet.
- All inline JavaScript passed syntax parsing; not tested on actual browser, phone or gameplay. Next: verify first and subsequent launch, skip, save preservation, camera framing, pacing, audio on device; refine narrative and world visuals based on feedback. The provisional origin story is an initial creative direction, not yet approved by the player.

## Direção principal — feedback do jogador
O objetivo é oferecer ao público mobile uma experiência original de mundo aberto urbano com a ambição visual, densidade, imersão e liberdade de GTA VI. O jogador considera o estado atual do gameplay muito abaixo do aceitável, apesar de aprovar os menus da 1.4.7. A prioridade passa a ser uma reconstrução qualitativa do mundo, personagens, veículos, animações, direção artística, som e simulação, não retoques superficiais ou novas versões de menu. GTA VI é referência de qualidade e escala de ambição, não autorização para copiar seus assets ou conteúdo. Não alegar paridade AAA sem medições e testes. Preservar versão jogável e progresso; testar mudanças em incrementos reversíveis.

## 1.5.0 — DISTRITO (2026-12-07)
Current index blob: 0bd7b8b3e95e34cd1c9ce859310cea7e2eff73d1; game commit 0fe0368d7b26dd5603a4ba666394de6308204560; first district commit e516a2eec1515b577c97adaef25db2bbdbfbf7f1.
- Central district pilot: physical building-mounted signs with four original storefront palettes, glazing detail, door pulls, curb details, drainage grates, sidewalk joints, tactile corner surfaces and asphalt patches. Batched detail groups reuse current renderer and local materials.
- Corrected intersection lane markings and zebra crossings; normal NPC routes and spawn positions now use sidewalk offsets and intersection approaches. Secondary building footprints narrowed without moving property coordinates, preserving property keys.
- Verified both inline scripts parse; 1440 geometric clearance checks on secondary building footprints versus sidewalk centerlines; minimum clearance 1.05 world units before decorative facade extensions. No real browser rendering, device FPS, traffic behavior or gameplay validation performed. Existing save format and menu appearance intentionally unchanged.
- Next: capture actual on-device street-level visuals and validate paths/traffic, then introduce high-quality licensed or original GLB characters/vehicle/environment assets; do not treat geometric detail as AAA realism.

## 1.5.1 — PRESENÇA (2026-12-07)
Current index blob ae45a6552e9081f8f60a9c3e6ba58bcf5e5fe7dd, game commit ca9122b1636a67976067b52dd138d14a8ee687f6.
- Added compressed, skinned GLB loading, idle/walk blending and distance-limited reusable NPC visual pool; original character rig remains fallback. Initial external CC0 assets: Casual Walker (hero and civilian), Hiker, Road Worker and Dog Walker, pinned v1. See CHARACTER_ASSETS.md.
- No menu redesign, save schema change, map expansion or gameplay physics change. New visual characters use provisional walk/idle; dedicated run/combat/flight/vehicle animations are still missing.
- Both inline JavaScript scripts parsed successfully. External model download could not be verified in this environment (DNS/network unavailable); no binary assets were vendored, actual browser rendering, codec compatibility, performance and visual quality remain unverified. Next: mirror verified models into repository, test asset loader and animation on real device, then improve animation coverage and vehicle assets. Do not claim that new models appeared in-game until confirmed.

## 1.5.2 — MOBILIDADE (2026-12-07)
Current gameplay commit acc317b6c5a7dba5d6b5a3dd41acc721f47af87e, index blob b97a46d611a092a8e04348b0faa3a5144bab8e52. Asset validation utility commit 6431e00a906545206811c8125cf6ce6b433ca863.
- Added GLB header/size validation, bounded downloads, local-first fallback, and nearby vehicle model pooling with animated wheels and player steering. Vehicle candidates: Family Sedan v1 LOD2, SUV v1 LOD1, Supercar v2 LOD2. Idle variation for detailed characters. Menus and saves unchanged.
- Verified JavaScript syntax and provider documentation for CC0, URLs, wheel node names and animation axes. Direct download attempt failed due to DNS; actual GLBs, browser rendering, mobile FPS and animation quality remain unverified. tools/validate_assets.py provides reproducible inspection and optional local mirroring. No models falsely marked as locally installed.
- NEXT PRIORITIES: actual asset download/verification and street-level gameplay; improve movement and vehicle interaction. User specifically requests a dedicated pass on the studio intro: current CC0 sounds feel strange/mismatched. Preserve approved 1.4.7 menu visual style; replace or redesign the sound composition with restrained synchronized cues, test playback on mobile. CC0 licensing itself is not the issue. Keep this item in the backlog until verified, without derailing the current vehicle/animation work.

## Work in progress — next iteration
Verified 1.5.2 source blob b97a46d611a092a8e04348b0faa3a5144bab8e52. Direct DNS check still fails; authorized PC is offline. Prioritize an independent validation path, grounded traffic motion and animation improvements that also work with fallback meshes. Preserve menus and saves.

## 1.5.3 — FLUXO (2026-12-07)
Current index blob c64e80dfc04e64a76568c0e949403e152568fabe; commits edf7cc8bb5db6de0a855f99e5899c13adb0e3b8b and 0ab63a7668e599a2c093286c388ab4fc47bdc672. Added read-only GitHub Actions workflow for pinned asset validation and artifact retention, commit a5ed4c22a1bb61a068de4be2ac5286a4fa8a96af.
- Traffic uses directional lanes, acceleration and braking, following distance, signal phases, continuous quadratic intersection turns, and gradual rejoining after player exits vehicle. Wheel spin uses actual traffic speed. Fallback gait cycles are distance-based; detailed idle/walk blending is smoother. Menu and save schema unchanged.
- Inline JavaScript parsing and 1012 checks of mutually exclusive signal phases and lane offsets passed. These are isolated logic checks, not full traffic simulation or gameplay tests. Remote PC offline and container DNS failure prevent live model downloads/rendering. Asset validation workflow was committed, but no run was returned at first check; no model bytes or verified artifact claimed. Traffic visuals, signal mesh synchronization, intersections and FPS require real tests.
- Next: check Actions run and retrieve verified files if available; validate animation and vehicles on device, refine visual composition, implement dedicated original intro audio pass, preserve 1.4.7 menus. Do not claim parity with GTA VI.

## 1.5.4 — HORIZONTE (2026-12-07 local / 2026-12-08 UTC)
Current game commit 810a362f41dc8acc85387a16c32b81c34153fab4, index blob 8039895797d8d8ddc2c0a8251340c690424a831c. Eight real GLB binary assets mirrored in commit 7507343. Validation run 47957015019, mirror run 47957898233, SHA-256 manifest tools/model-assets.sha256. Independently inspected the downloaded artifact: actual skinned characters have idle/walk/wave/look_around; actual vehicles have all four wheel nodes. Source files total 4,982,692 bytes. Runtime now loads local-first and checks exact pinned sizes and GLB headers. No external asset fetch necessary when local files load. Three.js/decoder CDN remains an external dependency. Mirror workflow changed to manual-only after completion.
- Replaced old intro soundtrack with an original restrained tonal motif, no sampled impacts or synthetic noise, synchronized to the mark (.28s), studio reveal (1.80s) and title (4.40s). Tested 460800 finite PCM samples, peak 0.12617 and RMS 0.03040 before master gain; no digital clipping. Listening on phone is unverified. Menu appearance, timing and save schema preserved.
- Corrected solar elevation and direct-light/shadow behavior at night, golden-hour sky, cloud shading, night ambient lighting and fog. Same lighting in gameplay and prologue; reduced global vignette and color cast. 1440 solar-cycle checks passed; inline scripts parse. Visual results not yet inspected in renderer.
- Browser smoke test tools/browser-smoke.mjs and .github/workflows/browser-smoke.yml created (commit c5298130863cc60813c4f790eee2037a3ec2ef48), run 47958115855. Tests startup and model loading with Chromium software WebGL, saves screenshots and diagnostics; not a mobile hardware performance test. Current status: completed, conclusion failure. Next: retrieve browser diagnostics and screenshots, fix any GLB decoding, rendering or camera issues, refine actual art assets and animation, verify audio on phone. Do not claim GTA VI quality or 30 FPS without device evidence.

### Browser smoke follow-up
Run 47958115855 failed before any gameplay step: Playwright 1.51.1 does not support Chromium installation on ubuntu26.04-x64. Fixed by pinning ubuntu-24.04 (commit 3fb29e300141e46a7ff575719511083e7914094d). Replacement run: []. No runtime screenshots yet. Treat this as infrastructure failure, not as a game test pass/failure.

## Active continuation — 2026-12-07 local
Verified index 8039895797d8d8ddc2c0a8251340c690424a831c (1.5.4), AGENTS and changelog. Replacement smoke run 47958261595 in progress. Prioritize actual browser diagnostics, model integration, and grounded visual/gameplay fixes; preserve menus, saves and mobile path.

## 1.5.5 — RUA VIVA (2026-12-07 local)
Game commit f7de420c555ffab0bafa3cc94739813f1588dcab, index blob 2799c68055a8db607c1d8253a60fe001fd5a708e. Expanded browser smoke commit 93657f59de5a6f2f58330aa8722b4dce38b045ce.
- Verified 1.5.4 in real Chromium software WebGL, run 47958261595: 5 character profiles and 3 vehicle types loaded, 3 detailed people, 0 nearby detailed vehicles, 768x432 render canvas, no errors/warnings/failed requests. Inspected actual gameplay screenshot from artifact 16121702280: character faced the camera, broad avenue initially empty; environment remains visibly stylized and repetitive, well short of the target.
- New games begin on the central sidewalk instead of in the intersection. Hero faces forward relative to camera at entry; narrative close-up adjusted. Six initial pedestrians and six traffic lane positions are staged near the central district; random traffic avoids intersection centers and close initial overlaps without raising the entity budget. Loader always reports both terminal asset states even if shared dependencies fail. Existing saved positions take priority; menu and save schema untouched.
- Both inline scripts parsed successfully. Updated smoke requires a visible detailed vehicle, keyboard walking and persisted movement; new runtime run pending. No phone FPS, mobile touch test, real listening test, or new screenshot confirmed yet. Next: inspect 1.5.5 artifact and refine actual visual assets, foliage, architectural silhouettes and street-scale lighting; test detailed vehicle dimensions/orientation and gameplay controls.

## Update reliability continuation
Verified main index 2799c68055a8db607c1d8253a60fe001fd5a708e (1.5.5). Player reports 1.5.4 says up to date. Improve release checks to distinguish repository and published versions, avoid false success during deployment and preserve save/origin. No direct live Pages verification yet.

## 1.5.6 — RUA VIVA / update reliability
Game commit 1e67531f596a9a3f5a2287a50482ae272641c4d2, index blob 6060a226ea482e1a00fd5e8f86d9c4cfbfd98532. Fixed confirmed stale hardcoded 1.5.4 menu label in 1.5.5; label now derives from document version. Update check probes published root/index and public repository main in parallel with cache busting and timeouts; distinguishes ready, pending publication, current and unavailable verification. Rechecks before applying, navigates only on same origin, saves running progress. Menu design and gameplay untouched. Both inline scripts parse; nine isolated release-state tests passed. Browser smoke now asserts visible version matches title. Live Pages was inaccessible to inspection and old clients must load the new code before benefiting; no deployment or iOS validation claimed.

## Prologue prototype continuation
Verified 1.5.6 index 6060a226ea482e1a00fd5e8f86d9c4cfbfd98532. User requests a cinematic basketball opening, friend rivalry, shoulder-camera interactive confrontation and discovery of strength. Prioritize a dedicated in-engine sequence, optional replay without changing existing saves, original dialogue, procedural animation with honest limits. Existing menu remains unchanged.

## 1.5.7 — DESPERTAR (cinematic prototype)
Game commit 7397a86cbee557551d2531ad4ff1ed50548bc0c5, index blob a1a95edf0cc8cd778dcd1ac850c5a7ab1144fb87. Replaces the original 22-second city montage on first launch with a dedicated 3D basketball court, staged 19.5-second solo basketball sequence, friend arrival, pass, scored basket, confrontation with shoulder-camera framing, eight-tap interactive strength reveal and visibly bent metal prop. Separate scene and one-time versioned completion key preserve existing gameplay position and saves; skip and reduced motion available. Existing menus unchanged apart from version. Existing CC0 skinned character models are reused with procedural arm aiming where identifiable; no dedicated sports mocap, facial blendshapes or recorded voices. Original placeholder synthesized effects and Portuguese subtitles; voice performance remains a future asset pass. Both inline scripts parsed. Updated browser smoke exercises full sequence, captures five shots and verifies completion, then tests gameplay movement. Actual rendering and iOS performance pending; do not claim realistic acting or motion fidelity. Next: inspect captures and correct posing/ball continuity; record dialogue and acquire/create licensed sports animations.

## Voice integration continuation
Verified 1.5.7 index a1a95edf0cc8cd778dcd1ac850c5a7ab1144fb87. Full cinematic browser smoke run 47960560350 concluded success. Six original supplied MP3s received in chronological order; measured durations 2.926, 2.116, 1.724, 1.881, 1.411, 3.866 s. Plan: integrate optional asset-backed voice playback, adjust cue timing, preserve subtitle fallback and saves. Binary transfer from the chat container to GitHub is unavailable (container cannot resolve github.com; connector accepts text/base64, not attachment references); prepare original MP3 package and manifest, do not falsely claim files committed.

## 1.5.8 — DESPERTAR (dialogue integration)
Game commit b00ac408882fc51a3655e62cf5ebccfa77212062, index blob 46b575984ce2d7ddd041117230658299efd3db43. Six timed dialogue cues, optional MP3 preloading and decoding, shared audio bus, cancellation on skip, subtitle fallback, longer final reveal (7.1 s) to fit the 3.866 s final line. Added ?prologue=1 replay URL without save reset. Both inline scripts parse. Original six recordings plus SHA-256 manifest were packaged locally; MP3s are NOT yet in GitHub due to binary transport limitation. Upload them to assets/audio/prologue alongside manifest.json and verify ready:6 in browser; verify cue playback, skip, iOS audio, and capture results before calling the voice pass complete. Existing menu and save schema unchanged. 1.5.7 full cinematic smoke passed (run 47960560350); 1.5.8 runtime pending.

## Character and rendering correction pass
Verified 1.5.8 index 46b575984ce2d7ddd041117230658299efd3db43. Player reports broken partial viewport on iOS, unnatural poses, gait and lack of expression. Prioritize actual render-buffer correctness, inspect skeleton orientation and contact; no hiding defects with shorter shots. Keep existing saves, menus and full narrative. Real facial and sports motion assets remain necessary.

## 1.5.9 — DESPERTAR (technical correction)
Game commit f11bada9f9f437d368a745bef6e0daa806cb97df, index blob 88a776c3465961620c0ebbbdb620dde272e18666. Inspected actual Casual Walker LOD0 and Hiker LOD1 GLB JSON: exact upperarm/forearm/hand, head/eye/jaw bones, four idle/walk/look_around/wave clips, no morph targets. Added two-segment arm IK with elbow pole and reach clamp, actual displacement-driven walking speed, revised confrontation facing and minimum separation, close-up framing, fixed canvas sizing and explicit cinematic viewport/scissor reset. Jaw movement uses real voice signal only when supplied recordings are available; not phoneme lip sync. Both inline scripts parse. Expanded browser smoke for viewport resize and IK error/separation. New runtime and iOS validation pending. Existing menus/saves unchanged. MP3s still not committed. These fixes are foundational; do not claim film quality. Next acquire or author dedicated sports/run/acting animations and facial-capable character assets, test real device and inspect captures. No hiding or shortening narrative to disguise defects.

## Active pass — performance and dialogue
Verified 1.5.9 index 88a776c3465961620c0ebbbdb620dde272e18666; smoke run 47963407448 in progress. Investigate actual animation/morph capabilities, dialogue asset availability and playback failures; preserve menu, save schema and narrative. Candidate sources: CMU mocap (basketball/running), MPFB CC0 face units. No candidate asset considered integrated without inspection and retargeting.

## 1.5.10 — DESPERTAR (dialogue and motion-source pass)
Game commit f2fcde1b3daa87dffa0cf0391bc73766c0e14f47, index blob 92c7de1391edfbc14c4a2f636736ab6f2b15c840. 1.5.9 Chromium smoke run 47963407448 passed with 5 character profiles, 3 vehicle types, 5 detailed people, 4 detailed cars, movement 1.092 units persisted; artifact 16123598795. 1.5.10 pre-audio smoke run 47963970081 also passed (not evidence of voice playback). Audio loader preloads at menu initialization when sound is unlocked, retries incomplete loads, checks expected durations, reports per-file errors and supports late playback within cue. Adds optional native run and sports clip recognition; run transition only when a real run clip exists. Existing characters still lack these clips and morph targets. Menu layout and save schema preserved.
- User uploaded dominio-despertar-vozes.zip. All six MP3 files and original UTF-8 manifest extracted with ZIP CRC32 and size checks, committed as b9fb531bd920639d5047b02b7657e6ba0b1bdc01 at assets/audio/prologue/. Original package retained. Strict smoke and SHA256 check added (7128f424, 9388c42d); run 47964423319 queued as of checkpoint. No audible iOS test yet. Do not claim full integration validation before six decoded and played cues pass.
- Three real CMU BVH source ZIP archives mirrored byte-for-byte (34d240d577655b20c1d015905a89f8c0ca18abb2): 09_01 running, 06_08 sideways dribble, 06_15 dribble/shoot. Source and target rig mapping still need retargeting, loop segmentation, ground/ball contact, and rendering validation. No motion capture clip is yet active in gameplay. See assets/mocap/README.md.
- MPFB/MakeHuman evaluated for an authored high-detail cast with 52 ARKit-compatible face units; core art assets CC0, code GPL. No new facial-capable character has been exported or integrated. Next: retarget captured body motion and author two distinct facial-capable characters, verify live frame sequence and voice sync, and profile on phone. Do not conceal missing assets or claim cinematic quality from smoke checks.
