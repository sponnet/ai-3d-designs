# Snap-in plate for ESP32, voltage regulator and CAN bus

## Overview

Flat plate that three boards snap into from above: an ESP32 DevKit (HW-394, header pins pointing down), a small voltage regulator and an SN65HVD230 CAN bus board. The USB-C port stays reachable at the front edge. A cable saddle with two zip tie eyes takes the pull of an RJ45 network cable off the solder joints. The underside is flat for double-sided tape.

Designed in Claude's 3D Builds. **Not printed or tested yet**; use the first print as a fit test.

## Geometry

- Overall `99 x 62 x 19.2 mm`, plate `2.4 mm` thick, boards `12 mm` above it
- **Zip tie eyes:** two, `12 mm` apart, for ties up to `4.8 mm` wide; they pass above the plate
- **Cable saddle:** halfway up the right side, for a `6 mm` cable

| Board | Size | Source |
|---|---|---|
| ESP32 | 52 x 28 mm | given; the photo suggests about 51 mm long, which should also stay held |
| Regulator | 30 x 18 x 1.5 mm | given |
| CAN bus | 15.8 x 14.5 mm (± 0.5) | estimated from a photo, scaled on the 2.54 mm hole pitch |

## Before printing

- Measure the ESP32 and CAN board thickness (`1.6 mm` assumed) and the cable (`6 mm` assumed)
- The ESP32 header pins may stick out at most about `12 mm` below the board (`8.6 mm` assumed)
- Check for solder or parts under the regulator and CAN board where the support blocks touch

## Printing

PETG, 4 walls, 40% infill, flat side on the bed, no supports. PLA softens around 55 °C and its clips break sooner. The 3MF is meant for a Bambu Lab A1 mini.

## Assembly

- Strip about `35-40 mm` of the cable jacket and leave slack in the wires; clamp both zip ties on the jacket
- The CAN board runs on 3.3 V: a higher supply voltage from the cable goes to the regulator input, not to the 3V3 pin
- Tape the whole underside, since a tug on the cable ends up on the tape

## Checks (model and simulation only)

- No overlaps with the boards in place
- Snapping in takes roughly `12-16 N`, and the boards stay in at a `10 N` pull (rough estimates)
- The strength of the saddle, zip ties and tape was not tested

Have someone qualified check the design before relying on it.

## Parameters

All in `klikplaat.part`. The board models are only for show and do not follow these values.

| Parameter | Value | Meaning |
|---|---|---|
| `esp_l`, `esp_w`, `esp_t` | 52, 28, 1.6 mm | ESP32 size |
| `reg_l`, `reg_w`, `reg_t` | 30, 18, 1.5 mm | regulator size |
| `can_l`, `can_w`, `can_t` | 15.8, 14.5, 1.6 mm | CAN board size |
| `gap` | 0.15 mm | play beside each board |
| `catch` | 1 mm | clip hook over the board edge |
| `lift` | 12 mm | free height under the boards |
| `cable_d` | 6 mm | network cable thickness |
| `tie_w` | 4.8 mm | zip tie width |
| `sad_x` | 43.5 mm | saddle position; the plate grows along |

## Source

Partdown (3D Builds) text files in [`source/`](./source/): `main.asm`, `klikplaat.part`, `esp32.part`, `regelaar.part`, `canbus.part`. They are a copy; later edits in 3D Builds do not show up here.

## Outputs

- [`klikplaat.3mf`](./klikplaat.3mf) (print this), [`klikplaat.stl`](./klikplaat.stl)

![Snap-in plate](./klikplaat.png)
