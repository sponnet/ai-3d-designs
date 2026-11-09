# Controller

## Overview

A handheld game-style controller shell: a rounded-rectangle body, `150 x
100 mm` footprint, `20 mm` tall, with 5 Cherry MX switch cutouts in its
top face — a row of 4 across the lower half, 1 centered in the upper
half. Hollow and open on the bottom, same design language as
[`../totemikk/keypad.jscad`](../totemikk/keypad.jscad): a thin top
plate carries the switch cutouts, with the rest of the body's height
left open underneath for switch pins, hot-swap sockets, wiring, or a
battery, instead of switches sitting flush on a solid block.

This file is standalone (no `require()` of other designs) — the hole
size/spacing and top-wall thickness are copied as literal values from
`keypad.jscad`'s measured Cherry MX plate spec, not shared code.

## Geometry

- Body: `150 mm` (X) x `100 mm` (Y) x `20 mm` (Z), rounded-rectangle
  footprint with `15 mm` corner radius (assumed — "round the corners a
  bit so it sits well in the hand"); only the 4 vertical footprint
  corners are rounded, the top/bottom edges stay sharp so the top wall
  stays flat for the switch cutouts and the bottom opening stays a
  clean rounded-rectangle
- Shell: open on the bottom, `2 mm` side-wall thickness (assumed,
  reusing `keypad.jscad`'s end-wall-thickness value), `1.8 mm` top-wall
  thickness (copied exactly from `keypad.jscad`'s measured Cherry MX
  plate spec)
- Switch cutouts: `13.8 x 13.8 mm` each (`14 mm` nominal Cherry MX
  plate spec minus `keypad.jscad`'s `0.2 mm` push-fit reduction),
  through the top wall only
  - Row of 4, `19.05 mm` center-to-center (standard MX/1u-keycap
    pitch), centered on the body's X center, sitting in the middle of
    the lower half (`y = -25 mm` in the centered coordinate system the
    file uses)
  - 1 more, centered on the body (`x = 0`), in the middle of the upper
    half (`y = +25 mm`)

## Source

- JSCAD: [`controller.jscad`](./controller.jscad)
- OpenJSCAD: [Open `controller.jscad`](https://openjscad.xyz/v3/#https://raw.githubusercontent.com/sponnet/ai-3d-designs/main/designs/controller/controller.jscad)

## Outputs

- STL: [`controller.stl`](./controller.stl)
- PNG preview (top): [`controller-top.png`](./controller-top.png)
- PNG preview (isometric): [`controller-iso.png`](./controller-iso.png)
- PNG preview (bottom, open cavity): [`controller-bottom.png`](./controller-bottom.png)

## Preview

![Controller top view](./controller-top.png)
![Controller isometric](./controller-iso.png)
![Controller bottom view (open cavity)](./controller-bottom.png)
