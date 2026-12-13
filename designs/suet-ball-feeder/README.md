# Suet ball feeder (mushroom)

## Overview

Hanging bird feeder for three small suet balls (up to about 50 mm), built in [SolidCraft](https://solidcraft.io). It is a printable variation on the [elho cosy suet ball feeder](https://www.elho.com/nl-be/products/cosy-suet-ball-feeder-paddenstoel-beige?variant=50541276921992): same idea (slotted tube, roof, hanging loop), about 80% of the size, with a domed mushroom cap with a raised "2840" logo instead of the folded roof, and a bayonet lock instead of the two snap buttons.

[**Open in SolidCraft (browser)**](https://solidcraft.io/app?open=https%3A%2F%2Fraw.githubusercontent.com%2Fsponnet%2Fai-3d-designs%2Frefs%2Fheads%2Fmain%2Fdesigns%2Fsuet-ball-feeder%2Fsuet-ball-feeder.sc)

## Geometry

- Overall `Ø88 x 200.3 mm` (original: about 100 x 100 x 250 mm)
- **Tube:** inside `Ø55 mm`, wall `2.4 mm`, height `157 mm`; rounded bottom on a flat foot with 7 drain holes
- **Slots:** 9 rows of 6, `23.6 x 9.4 mm`, every other row turned 30°
- **Cap:** dome `Ø88 x 37.7 mm` with a loop with a `Ø7.9 mm` hole
- **Logo:** [`2840-1.4.svg`](./2840-1.4.svg), about 56 mm wide, wrapped over one half of the cap and raised `1 mm`
- **Bayonet:** 3 lugs on the tube, `0.4 mm` radial play

To close: put the lugs in the three entries of the cap, push up, turn 60° and let the tube drop `1.2 mm` into its seats. The weight of the tube keeps it locked; lift it to turn it open.

## Printing

Both parts are modelled to print without supports: overhangs are 45° or steeper, apart from the short slot bridges (14 mm) and the flat Ø16 mm ceiling in the cap. Not test-printed yet.

- `tube.stl`: upright, on its foot
- `cap.stl`: rim down
- Use PETG or ASA outdoors; PLA gets soft in the sun
- Bayonet too tight or too loose: change `fit_gap`

## Size and parameters

`tube_id` scales the whole design: every other size is its value at 70 mm times `scale_f` (`tube_id / 70 mm`). Only the play in the bayonet (`fit_gap`) and the height of the logo (`logo_h`) stay the same.

The logo outline was bent over the dome beforehand and imported as a fixed sketch (*Logo outline*); it grows and shrinks with `tube_id`, but does not follow separate changes to the cap's shape (`cap_d`, `cap_h`).

| Parameter | Value | Meaning |
|---|---|---|
| `tube_id` | 55 mm | inside diameter; scales everything. Use 70 mm for regular suet balls of 60-65 mm (then `Ø112 x 254.8 mm` overall) |
| `fit_gap` | 0.4 mm | radial play of the bayonet, does not scale |
| `wall` | 3 mm x scale | tube wall and floor |
| `tube_h` | 200 mm x scale | tube height; the number of slot rows is fixed, so change `row_pitch` along with it |
| `slot_l`, `slot_h` | 30, 12 mm x scale | slot size |
| `row_z`, `row_pitch` | 37, 17.5 mm x scale | height of the first row, distance between rows |
| `cap_d`, `cap_h` | 112, 48 mm x scale | cap size |
| `lock_drop` | 1.5 mm x scale | how far the tube drops into its seats |
| `logo_h` | 1 mm | how far the logo stands out of the cap, does not scale |

## Source

- SolidCraft design: [`suet-ball-feeder.sc`](./suet-ball-feeder.sc)

## Outputs

- [`tube.stl`](./tube.stl), [`cap.stl`](./cap.stl)

![Suet ball feeder](./suet-ball-feeder.png)
![Logo on the cap](./logo.png)
![Section](./section.png)
![Cap from below](./cap-underside.png)
