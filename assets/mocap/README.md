# Motion capture sources (not runtime assets)
Original motion data: Carnegie Mellon University Graphics Lab Motion Capture Database, https://mocap.cs.cmu.edu/ . BVH conversion: Bruce Hahne / cgspeed; mirrored from https://github.com/Shriinivas/cmubvh . Source README states no additional restrictions on the BVH conversion; see https://github.com/Shriinivas/cmubvh/blob/main/README.md and https://mocap.cs.cmu.edu/faqs.php . Credit the original database. No copied commercial game assets.

| Clip | Description | Original Git blob SHA |
|---|---|---|
| 09_01 | Run | f6eb84740fab6c419e8035adfafc5bdc4581b816 |
| 06_08 | Basketball sideways dribble | 2d285c2f7b901bfa8fe148b81dd1cf4afdd87cfc |
| 06_15 | Basketball dribble/shoot | 39b6b9bbe67d9984da46139eadb697a9adb7d014 |

Archives are identical to source Git blobs. No runtime retarget yet. Validate BVH channel order and rest pose; retarget in rest-relative bone space to the actual target skeleton; extract root motion consistently with gameplay velocity; choose a seamless running cycle with foot contacts, and align sports release/contact events with ball trajectories. Review full-body motion from multiple camera angles, not just isolated screenshots. No fallback should be reported as captured animation.

Facial model candidate: MakeHuman/MPFB core graphic assets are CC0; see https://www.makehumancommunity.org/about/license.html and https://download.makehumancommunity.org/mpfb/docs/exporting/export_copy.html . MPFB faceunits01 supplies 52 ARKit-compatible shape keys. Export two original clothed characters, rig and facial morphs; validate glTF target names, texture/geometry budget and face poses. Not yet implemented.
