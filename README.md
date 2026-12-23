# The KupCAD catalog

Parts and helpers for [KupCAD](https://github.com/kupcad/kupcad) scripts: metric fasteners
and the holes they go in, outlines and solids to build from, and patterns to lay copies out

```sh
kupcad pkg add catalog=github.com/kupcad/catalog@^0.1
```

```ruby
import { hex_bolt, hex_nut, screw_hole, nut_trap } from "catalog"

plate = cube(x: 40, y: 20, z: 6)
plate = plate - screw_hole("M3", 6).translate(10, 10, 0)
plate = plate - nut_trap("M3").translate(10, 10, 6 - 2.4)

assemble(name: "joint", parts: [plate, hex_bolt("M3", 10).translate(10, 10, 6), hex_nut("M3").translate(10, 10, 3.6)])
```

`import { ... } from "catalog"` takes what [main.kup](main.kup) gathers; a module's own file
takes the rest, `import { metric_spec } from "catalog/fasteners/spec.kup"`. Every exported
`def` has a `# @doc` block, which the editor shows on hover and `kupcad doc` lists.

## What is in it

Each folder's README.md is its reference: every def with its parameters, what it returns and an
example, generated from the modules' `# @doc` blocks; [HELPERS.md](HELPERS.md) is the one for the
modules at the top.

| Module | Gives |
|---|---|
| [math.kup](HELPERS.md#mathkup) | `lerp`, `map_range`, `across_corners`, `segments_for` |
| [shapes/sketch.kup](shapes/README.md#sketchkup) | `rounded_rect`, `slot`, `ring`, `hexagon` |
| [shapes/solid.kup](shapes/README.md#solidkup) | `tube`, `hex_prism`, `cone` |
| [shapes/printable.kup](shapes/README.md#printablekup) | `teardrop2d`, `teardrop`, `onion`: holes that print flat without support |
| [masks.kup](HELPERS.md#maskskup) | `chamfer_mask`, `roundover_mask`, `teardrop_mask`, `interior_fillet`, `chamfer_hole_mask`, `roundover_hole_mask` |
| [distribute.kup](HELPERS.md#distributekup) | `grid`, `ring_of` |
| [walls.kup](HELPERS.md#wallskup) | `sparse_wall`, `hex_panel`, `corrugated_wall` |
| [fasteners/spec.kup](fasteners/README.md#speckup) | `fastener_spec`, `metric_sizes`, `imperial_sizes`: the tables in [metric.json](fasteners/metric.json) (M2 to M12) and [imperial.json](fasteners/imperial.json) (#4-40 to 3/8-16) |
| [fasteners/bolt.kup](fasteners/README.md#boltkup) | `hex_bolt`, `socket_head_screw`, `button_head_screw`, `countersunk_screw`, each with `thread: true` |
| [fasteners/nut.kup](fasteners/README.md#nutkup) | `hex_nut`, `flange_nut`, `nyloc_nut`, `nut_trap` |
| [fasteners/washer.kup](fasteners/README.md#washerkup) | `washer` |
| [fasteners/hole.kup](fasteners/README.md#holekup) | `screw_hole`, `tap_hole`, `counterbore`, `countersink`, `insert_pocket` |
| [fasteners/drives.kup](fasteners/README.md#driveskup) | `hex_recess`, `torx_recess` |
| [threads/thread.kup](threads/README.md#threadkup) | `threaded_rod`, `threaded_hole`, `threaded_nut`, `coarse_pitch`: ISO and trapezoidal threads |
| [threads/bottle.kup](threads/README.md#bottlekup) | `bottle_neck_pco1881`, `bottle_cap_pco1881`: the soda-bottle thread |
| [motors/nema.kup](motors/README.md#nemakup) | `nema_motor`, `nema_mount_holes`, `nema_spec`: NEMA 8 to 34 in [nema.json](motors/nema.json) |
| [motors/servo.kup](motors/README.md#servokup) | `servo`, `servo_cutout`, `servo_spec`: SG90, MG90S, MG996R in [servos.json](motors/servos.json), the cutout with tap or through screw holes |
| [motors/small.kup](motors/README.md#smallkup) | `n20_motor`, `n20_mount_holes`, `byj48_stepper`, `byj48_mount_holes`: the N20 gear motor and the 28BYJ-48 geared stepper |
| [fans/fan.kup](fans/README.md#fankup) | `fan`, `fan_cutout` (open, `:rings` or `:hex` grille), `fan_spec`: 25 to 120 mm in [fans.json](fans/fans.json) |
| [bearings/bearing.kup](bearings/README.md#bearingkup) | `ball_bearing`, `bearing_pocket`, `linear_bearing`, `linear_bearing_housing`: [radial.json](bearings/radial.json), [linear.json](bearings/linear.json) |
| [gears/gear.kup](gears/README.md#gearkup) | `spur_gear`, `ring_gear`, `rack`, `pitch_radius`, `outer_radius`, `root_radius`, `gear_distance` |
| [gears/helical.kup](gears/README.md#helicalkup) | `helical_gear`, `herringbone_gear`, `helix_twist`: gear.kup's involute twisted by the helix angle, right or left hand |
| [gears/bevel.kup](gears/README.md#bevelkup) | `bevel_gear`, `bevel_gear_pair` (placed meshing at any shaft angle), `bevel_cone_angles` |
| [gears/worm.kup](gears/README.md#wormkup) | `worm`, `worm_wheel`, `worm_drive` (the two placed meshing), `worm_diameter`, `worm_distance` |
| [gears/planetary.kup](gears/README.md#planetarykup) | `planetary_set` (sun, planets, ring and a carrier with pins, placed and checked), `planetary_ratio` |
| [motion/pulley.kup](motion/README.md#pulleykup) | `gt2_pulley`, `gt2_idler`, `gt2_belt`, `gt2_belt_loop`, `gt2_belt_length`, `gt2_pitch_diameter`, `gt2_outer_diameter`, `gt2_profile`: GT2 2 mm timing pulleys and belts |
| [motion/sprocket.kup](motion/README.md#sprocketkup) | `sprocket`, `sprocket_profile`, `sprocket_pitch_diameter`, `sprocket_outer_diameter`, `chain_spec`: roller chain sprockets for 04C/25, 06C/35, 08A/40, 05B, 06B and 08B in [chain.json](motion/chain.json) |
| [motion/leadscrew.kup](motion/README.md#leadscrewkup) | `lead_screw`, `lead_screw_nut`, `lead_screw_nut_mount`: the T8 lead screw (lead 2 or 8) and its flanged brass nut |
| [motion/rail.kup](motion/README.md#railkup) | `mgn_rail`, `mgn_carriage`, `mgn_rail_mount_holes`, `mgn_hole_positions`, `mgn_spec`: MGN7 to MGN15 rails and their C and H carriages in [mgn.json](motion/mgn.json) |
| [motion/coupler.kup](motion/README.md#couplerkup) | `rigid_coupler`, `flexible_coupler` (a helical beam coupler): a bore per side, with set screws |
| [joints/hinge.kup](joints/README.md#hingekup) | `knuckle_hinge` (prints in place), `living_hinge` |
| [joints/snap.kup](joints/README.md#snapkup) | `cantilever_snap`, `snap_slot`, `dovetail`, `dovetail_socket` |
| [enclosures/box.kup](enclosures/README.md#boxkup) | `project_box` (with its lid), `finger_joint_box` (panels to cut) |
| [batteries/battery.kup](batteries/README.md#batterykup) | `battery`, `battery_holder`: coin and cylindrical cells in [batteries.json](batteries/batteries.json) |
| [boards/board.kup](boards/README.md#boardkup) | `board_outline`, `board_holes`, `board_standoffs`: Arduino and Raspberry Pi in [boards.json](boards/boards.json) |
| [connectors/cutout.kup](connectors/README.md#cutoutkup) | `panel_cutout`, `cutout_outline`, `cutout_spec`: USB-C (and its plug's overmold), micro-USB, USB-A, microSD, barrel jack, toggle, 12/16 mm switches in [panel.json](connectors/panel.json) |
| [connectors/standoff.kup](connectors/README.md#standoffkup) | `standoff`, `standoffs`: PCB posts with a heat-set insert pocket or a tap hole |
| [extrusions/extrusion.kup](extrusions/README.md#extrusionkup) | `t_slot_profile`, `t_slot_extrusion`, `t_nut`, `corner_bracket`: the 20 and 30 series |
| [hardware/magnet.kup](hardware/README.md#magnetkup) | `disc_magnet`, `block_magnet`, `magnet_pocket`, `block_magnet_pocket`: NdFeB magnets and their press-fit or glue pockets |
| [hardware/oring.kup](hardware/README.md#oringkup) | `oring`, `oring_gland`, `oring_face_groove`, `oring_piston_groove`, `oring_rod_groove`, `oring_cross_sections`: O-rings and their glands by Parker's squeeze and fill rules; cross-sections in [oring.json](hardware/oring.json) |
| [hardware/pins.kup](hardware/README.md#pinskup) | `dowel_pin`, `dowel_hole`, `circlip`, `circlip_groove`, `compression_spring`, `pin_spec`, `pin_sizes`: ISO 8734 dowels, DIN 471/472 circlips in [pins.json](hardware/pins.json), a spring for show |
| [printing/gridfinity.kup](printing/README.md#gridfinitykup) | `gridfinity_bin` (dividers, label shelf, magnet holes), `gridfinity_baseplate` |
| [printing/knurl.kup](printing/README.md#knurlkup) | `knurl_profile`, `knurled_cylinder` (straight or diamond), `knurled_knob` |
| [printing/fit.kup](printing/README.md#fitkup) | `fit_test_peg`, `fit_test_plate` (labelled stepped clearances), `captive_nut_pocket` (bridge layer, pause or side slot) |
| [plumbing/pipe.kup](plumbing/README.md#pipekup) | `pipe`, `pipe_elbow`, `pipe_tee`, `pipe_flange`, `hose_barb`, `flange_spec`, `flange_sizes`: EN 1092-1 PN16 flanges in [flanges.json](plumbing/flanges.json) |

## Conventions

* **Millimetres**, and sizes as strings: `"M3"` (M2 to M12), `"1/4-20"` (#4-40 to 3/8-16), `"608"`, `"NEMA17"`, `"AA"`.
* **Every part stands on z = 0, its axis on +z.** A bolt's head sits on z = 0 and its shank
  runs down -z, so `bolt.translate(z: top)` sets it on a surface; a nut, a washer, a tube
  and a prism go up from z = 0; a hexagon has a corner on +x.
* **Parts and cutters are separate.** `hex_bolt` is the thing; `screw_hole` is what you
  subtract. A through hole stands on z = 0 and reaches 1 mm past both ends; a blind hole
  (`tap_hole`, `insert_pocket`, `nut_trap`, a counterbore's pocket) runs from z = 0, the
  surface, and reaches 1 mm above it, so a difference never leaves a skin. Cutters take the
  fit: `fit: :close`, `:normal` or `:loose` on a clearance hole, `tolerance:` on a nut trap.
* **Parts are named and weighed**: `hex_bolt("M3", 10)` is `M3x10 hex bolt` of steel, so
  `kupcad build --bom` lists and weighs them without more from you.
* **Round features are drawn finely.** KupCAD's default resolution keeps a circle's edges
  2 mm long, which makes a small hole a coarse, undersized polygon; the catalog draws holes,
  shanks and bores with `segments_for(d)` (a chord error under 0.02 mm) whatever the
  script's resolution. A screw's shank is plain unless `thread: true`.
* **Errors name the choices**: an unknown size lists the sizes, a wrong fit the fits.

The table's numbers follow ISO 4017, 4762, 10642, 4032, 7089 and 273 and the common short
heat-set inserts, rounded to 0.1 mm. Check a size against the hardware in hand before relying
on it, and send a correction.

## Development

Needs the `kupcad` CLI, 0.1.14 or later (`kupcad test` arrived then).

```sh
scripts/test.sh            # format check, lint, the tests, the examples built
kupcad test                # the tests alone: each module's own, and tests/
kupcad test --filter nut   # some of them
node scripts/doc.mjs       # each folder's README.md and HELPERS.md, from the modules' @doc blocks
node scripts/doc.mjs --check   # fails when one of them is out of date, as CI runs it
```

A module's unit tests live at its end, in `test("...") do ... end` blocks, which compile to
nothing for anyone importing it; [tests/](tests/) holds the checks through the catalog's own
entry file, a bolt in its hole and a nut in its trap. [examples/](examples/) are scenes that
build, and the pictures for the docs.

## License

MIT, see [LICENSE](LICENSE). The models you make with it are yours.
