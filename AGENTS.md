# DOMÍNIO ∞ — Project continuity protocol

## Project identity
DOMÍNIO is an original urban open-world sandbox: GTA is a reference for freedom, city simulation and exploration; God of War is a reference for visual quality only, not genre, story, characters or combat structure. Preserve the civilian protagonist, extraordinary powers, and emergent interactions. Avoid copying protected assets or pretending an actual AI is connected when behavior is rule-based.

## Read before changing anything
1. Read DEV_CHECKPOINT.md and CHANGELOG.md.
2. Read the actual latest source on the working branch; compare its version and history with the checkpoint. If they differ, the actual code and Git history take priority.
3. Do not restart from an older version or overwrite newer changes based on chat context.
4. Preserve working systems, saves, mobile controls, existing settings, and user-approved design unless a requested change requires otherwise.

## Checkpoint workflow
At the start of every work session, record the verified baseline and intended work in DEV_CHECKPOINT.md. Commit coherent, reversible increments as soon as they are ready. During long sessions, checkpoint roughly every minute when actively able to write, or at the next safe boundary; never claim that a timer runs if it does not. Update DEV_CHECKPOINT.md after every significant change, before the end of a turn, and before switching agents. For long work, record unfinished work and unverified assumptions explicitly. Update CHANGELOG.md for meaningful changes. Use small commits with descriptive messages; avoid unrelated changes or force pushes. Always record verification actually performed and outstanding tests. Do not put private conversations, credentials, personal data, secrets or unreleased confidential details in this public repository.

## Quality
Prefer real improvements and tests over promises. Keep a mobile performance path, and distinguish syntactic checks from real browser/gameplay tests. Preserve the existing implementation until a replacement is verified. Treat user directions in the current session as authoritative; record relevant non-private product decisions here or in the checkpoint.
