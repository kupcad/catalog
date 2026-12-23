# Changelog

## 0.1.0 (unreleased)

* Metric fasteners M2 to M12: `hex_bolt`, `socket_head_screw`, `countersunk_screw`,
  `hex_nut`, `washer`, and the cutters `screw_hole`, `tap_hole`, `counterbore`,
  `countersink`, `nut_trap`, `insert_pocket`, from one table (`fasteners/metric.json`).
* Shapes: `rounded_rect`, `slot`, `ring`, `hexagon`, `tube`, `hex_prism`, `cone`.
* Patterns: `grid`, `ring_of`.
* Numbers: `lerp`, `map_range`, `across_corners`, `segments_for`.
* Imperial fasteners #4-40 to 3/8-16; button head screws, flange and nyloc nuts; hex and
  Torx drive recesses; `thread: true` on every screw.
* Printable holes (`teardrop`, `onion`); edge and hole masks; walls for printing.
* ISO and trapezoidal threads, nuts and holes; the PCO 1881 bottle neck and cap.
* NEMA stepper motors and mount holes; ball and linear bearings with pockets and housings.
* Involute spur gears, ring gears and racks.
* Knuckle and living hinges, snap fits, dovetails.
* A project box with its lid, a finger-joint box to cut; battery holders; board outlines,
  holes and standoffs; t-slot extrusions, t-nuts and corner brackets.
* Gears: helical and herringbone, straight bevel pairs at any shaft angle, worms and their
  wheels, planetary sets checked for assembly.
* Motion: GT2 pulleys, idlers and belts; roller chain sprockets (ISO 606); the T8 lead screw
  and its nut; MGN7 to MGN15 rails and carriages; rigid and helical beam couplers.
* Servos (SG90, MG90S, MG996R), the N20 gear motor and the 28BYJ-48 stepper, with their
  cutouts; axial fans 25 to 120 mm with grilles.
* Panel cutouts (USB-C, micro-USB, USB-A, microSD, barrel jack, switches); PCB standoffs.
* Magnets and their pockets; O-rings and their glands; dowel pins, circlips (DIN 471/472)
  and a compression spring.
* Gridfinity bins and baseplates; knurling; fit test pieces and captive nut pockets.
* Pipes, elbows, tees, PN16 flanges (EN 1092-1) and hose barbs.
* Each folder's README.md is its reference, generated from the `@doc` blocks.
* Fixed: a trapezoidal thread (`angle: 30`) was cut as an ISO metric one, more than twice as
  deep as ISO 2904's; it is now half a pitch deep.
