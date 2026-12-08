# Character assets — Presença 1.5.1

The following animated models are published by tevy under CC0 1.0. Their versioned URLs are pinned to v1. The runtime attempts a local mirror first and then loads the public HTTPS URL. Source files have not yet been downloaded into this repository; a failed request leaves the previous procedural character visible.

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
