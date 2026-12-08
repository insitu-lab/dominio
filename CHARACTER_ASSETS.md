# Character assets — Presença 1.5.1

The following animated models are published by tevy under CC0 1.0. Their versioned URLs are pinned to v1. The runtime attempts a local mirror first and then loads the public HTTPS URL. All eight character/vehicle GLBs are now hash-verified and mirrored in the repository (asset commit 7507343); a failed load still leaves the previous procedural character visible.

| Role | Asset | LOD | Source |
| --- | --- | --- | --- |
| Player | Casual Walker | 0 | https://tevy.dev/models/casual-walker/v1/lod0.glb |
| Civilian | Casual Walker | 1 | https://tevy.dev/models/casual-walker/v1/lod1.glb |
| Civilian | Hiker | 1 | https://tevy.dev/models/hiker/v1/lod1.glb |
| Worker | Road Worker | 1 | https://tevy.dev/models/road-worker/v1/lod1.glb |
| Civilian | Dog Walker | 1 | https://tevy.dev/models/dog-walker/v1/lod1.glb |

License: https://creativecommons.org/publicdomain/zero/1.0/
Provider documentation: https://tevy.dev/docs
Loader stack: Three.js r160 GLTFLoader, MeshoptDecoder, KTX2Loader and SkeletonUtils, matching the existing engine version. Browser codec compatibility has not been tested.

These are initial civilian models, not the definitive cast. Each has idle/walk clips; running, combat, jump, flight and vehicle-entry animations are not yet authentic dedicated clips. Provisional root tilt is used for flight/combat; gameplay behavior itself is unchanged. A small proximity pool limits detailed NPCs to 3 in low quality, 7 on mobile or 14 on desktop. Other NPCs keep existing meshes. Revisit geometry, artistic direction, animation coverage, profiling and offline availability after testing on hardware.

## Verification — Horizonte 1.5.4
GitHub Actions run 47957015019 downloaded and validated all eight GLBs; the artifact was independently inspected. Run 47957898233 checked all eight SHA-256 hashes and committed the binary files to main (7507343). All character files have a skin and idle, walk, wave, look_around clips; all vehicle files have the four named wheel nodes. The eight files total 4,982,692 bytes. See tools/model-assets.sha256. Source versions and bytes are pinned; this is not a real-device rendering or FPS result.

| Vehicle | Local file |
| --- | --- |
| Family Sedan | assets/vehicles/family-sedan-v1-lod2.glb |
| SUV | assets/vehicles/suv-v1-lod1.glb |
| Supercar | assets/vehicles/supercar-v2-lod2.glb |

Browser smoke workflow has been added to exercise startup, actual GLB decode and rendering, and collect screenshots. First run 47958115855 is in progress as of this checkpoint.