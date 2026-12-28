# MagSafe mount for Insta360 X4

## Overview

Slim holder that puts an Insta360 X4 on a MagSafe mount (such as a tripod head). A stick-on MagSafe ring is glued into a shallow groove, and a 1/4"-20 bolt points outward from a small housing at the edge, in line with the ring. The camera screws onto the bolt.

Designed in Claude's 3D Builds. **Not printed or tested yet**; the ring size is an assumption.

## Geometry

- Overall `62 x 78 x 20.8 mm` (without the bolt); ring plate `7 mm` thick with a `Ø30 mm` opening
- **Ring groove:** for a ring of `56 mm` outside, `45 mm` inside, `0.6 mm` thick, with `0.25 mm` play per side
- **Bolt housing:** hexagonal pocket for the bolt head, `47 mm` from ring center to camera; `5 mm` of thread sticks out
- **Tether hole:** `Ø3 mm`, across the foot of the housing

## Parts to buy

- Hex bolt 1/4"-20 UNC x 1/2"
- Stick-on MagSafe ring
- Safety cord

## Before printing

- Measure the ring, especially its thickness
- The MagSafe mount may be at most about `64 mm` wide: the housing stands `14 mm` above the ring side
- The thread depth of the camera is unknown. If the bolt bottoms out before the camera seats, add a washer; do not force it

## Printing

PETG, 4 walls, 100% infill, flat back on the bed, no supports; about 29 g. The 3MF is laid out for a Bambu Lab A1 mini.

## Strength (estimated, simulation only)

| Load on the camera | Safety factor (target 2) | Result |
|---|---|---|
| 40 N sideways, ring held in the hand | 0.54 | **Fails** |
| 10 N backward, on the magnet mount | 2.2 | Estimated pass |
| 10 N forward, on the magnet mount | 2.6 | Estimated pass |

The housing can break off along the print layers from roughly 20 N when the ring is held firmly, or about 7 N with a poor print. Drops, heat and the glue were not tested, and a weak magnet lets the camera fall. Use it on a stationary tripod with a safety cord that also goes around the camera, not in a car or handheld. Have someone qualified check it if a falling camera could hit anyone.

## Parameters

| Parameter | File | Value | Meaning |
|---|---|---|---|
| `od`, `id`, `t` | `ring.part` | 56, 45, 0.6 mm | ring size; the groove follows |
| `thick` | `plate.part` | 7 mm | plate thickness |
| `open_d` | `plate.part` | 30 mm | center opening |
| `reach` | `plate.part` | 47 mm | ring center to camera |
| `arm_w` | `plate.part` | 28 mm | width at the camera |
| `thread_out` | `plate.part` | 5 mm | thread that sticks out |
| `length` | `bolt.part` | 0.5 inch | bolt length under the head |

## Source

Partdown (3D Builds) text files in [`source/`](./source/): `main.asm`, `plate.part`, `ring.part`, `bolt.part`. They are a copy; later edits in 3D Builds do not show up here.

## Outputs

- [`magsafe-insta360-mount.3mf`](./magsafe-insta360-mount.3mf) (print this), [`holder.stl`](./holder.stl), [`holder.step`](./holder.step)

![MagSafe mount for Insta360 X4](./magsafe-insta360-mount.png)
