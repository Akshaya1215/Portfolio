# TODO - Premium 3D Skill Galaxy (React + TS + R3F)

## Plan step tracking
- [x] Inspect current galaxy-related components (GalaxySystem, Planet, OrbitPath, ParticleField, GalaxyCore)

- [x] Implement true 3D elliptical galaxy model

  - [ ] Replace OrbitPath.tsx with CatmullRom/EllipseCurve based orbit curve + subtle cyan line

  - [ ] Update Planet.tsx to move along per-skill orbit parameters (a/b, inclination/tilt, plane angles)

- [x] Add glassmorphism circular nodes + hover tooltip

  - [ ] Implement hover state per planet (pointer over/out)
  - [ ] Scale nodes smoothly on hover
  - [ ] Tooltip showing skill name
- [x] Tune premium AI-themed center core


  - [x] Reduce emissiveIntensity and add bloom-friendly glow layers

- [x] Background / particles

  - [ ] Ensure Canvas is transparent (gl.alpha = true, no backdrop)
  - [ ] Use subtle cyan Stars or custom Points for galaxy background
- [ ] Bloom postprocessing tuning

  - [ ] Adjust Bloom intensity and thresholds for premium look
- [ ] Update GalaxySystem.tsx to assemble the galaxy
  - [ ] Use multiple orbit paths with different planes/speeds
  - [ ] Position core exactly at (0,0,0)
- [ ] Validate build
  - [ ] Run typecheck/build and `npm run dev` for visual verification

