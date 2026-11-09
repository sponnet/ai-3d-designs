const { roundedRectangle, cuboid } = require('@jscad/modeling').primitives
const { subtract } = require('@jscad/modeling').booleans
const { extrudeLinear } = require('@jscad/modeling').extrusions
const { translate } = require('@jscad/modeling').transforms

// Handheld game-style controller: a rounded-rectangle shell, open on the
// bottom (same language as ../totemikk/keypad.jscad -- a thin top plate
// carrying the switch cutouts, with clearance underneath for switch
// pins / hot-swap sockets / wiring / a battery, rather than switches
// sitting flush on a solid block), with 5 Cherry MX switch cutouts in
// the top wall: a row of 4 across the lower half, 1 centered in the
// upper half.
//
// Hole size/spacing and top-wall thickness are copied EXACTLY from
// ../totemikk/keypad.jscad's measured Cherry MX plate spec (14mm
// nominal, 13.8mm actual push-fit cutout, 19.05mm MX/keycap pitch,
// 1.8mm top wall) -- this file is otherwise standalone, no requires of
// other designs.
//
// Coordinates: origin at the footprint's center. X = width (left-right,
// -75..75), Y = depth (near/far, -50..50, negative = lower half), Z =
// up (Z=0 is the open bottom, Z=BODY_HEIGHT is the top face's outer
// surface).

const HOLE_SIZE = 14 // nominal Cherry MX plate spec -- used for hole
// spacing/positioning (same meaning as in keypad.jscad)
const HOLE_PITCH = 19.05 // standard MX/keycap center spacing
const NUM_ROW_KEYS = 4
const TOP_THICKNESS = 1.8 // matches keypad.jscad's measured Cherry MX plate spec

const HOLE_FIT_REDUCTION = 0.2 // same push-fit reduction as keypad.jscad
const CUTOUT_SIZE = HOLE_SIZE - HOLE_FIT_REDUCTION // = 13.8mm, the
// actual size cut through the top wall

const BODY_WIDTH = 150 // X
const BODY_DEPTH = 100 // Y
const BODY_HEIGHT = 20 // Z, overall controller height
const CORNER_RADIUS = 15 // assumed -- "rond de hoeken een beetje af
// zodat het goed in de hand ligt"; rounds only the 4 vertical footprint
// corners (top/bottom edges stay sharp, so the top wall stays flat for
// the switch cutouts and the bottom opening stays a clean rectangle)
const WALL_THICKNESS = 2 // assumed -- side-wall thickness of the hollow
// shell (keypad.jscad's END_WALL_THICKNESS value, reused here as a
// reasonable default)
const SEGMENTS = 64
const HOLE_OVERSHOOT = 2

const bodyProfile2D = (margin = 0) =>
  roundedRectangle({
    size: [BODY_WIDTH - 2 * margin, BODY_DEPTH - 2 * margin],
    roundRadius: Math.max(0, CORNER_RADIUS - margin),
    segments: SEGMENTS
  })

// row of 4 holes, centered as a group on the controller's X center,
// sitting in the middle of the LOWER half (y in [-BODY_DEPTH/2, 0])
const rowHoleCenters = () => {
  const span = (NUM_ROW_KEYS - 1) * HOLE_PITCH
  const firstX = -span / 2
  const y = -BODY_DEPTH / 4 // middle of the lower half
  const centers = []
  for (let i = 0; i < NUM_ROW_KEYS; i++) centers.push([firstX + i * HOLE_PITCH, y])
  return centers
}

// single centered hole in the middle of the UPPER half
const topHoleCenter = () => [0, BODY_DEPTH / 4]

const holeCutouts3D = () => {
  const centers = [...rowHoleCenters(), topHoleCenter()]
  return centers.map(([x, y]) =>
    translate(
      [x, y, BODY_HEIGHT - TOP_THICKNESS / 2],
      cuboid({ size: [CUTOUT_SIZE, CUTOUT_SIZE, TOP_THICKNESS + HOLE_OVERSHOOT] })
    )
  )
}

const shell3D = () => {
  const outer = extrudeLinear({ height: BODY_HEIGHT }, bodyProfile2D(0))
  const cavity = translate(
    [0, 0, -HOLE_OVERSHOOT],
    extrudeLinear({ height: BODY_HEIGHT - TOP_THICKNESS + HOLE_OVERSHOOT }, bodyProfile2D(WALL_THICKNESS))
  )
  return subtract(outer, cavity)
}

const main = () => subtract(shell3D(), ...holeCutouts3D())

module.exports = { main }
