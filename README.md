# The KupCAD catalog

Parts and helpers for [KupCAD](https://github.com/kupcad/kupcad) scripts: metric fasteners
and the holes they go in, outlines and solids to build from, and patterns to lay copies out.
What OpenSCAD's BOSL is to OpenSCAD.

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

| Module | Gives |
|---|---|
| [math.kup](math.kup) | `lerp`, `map_range`, `across_corners`, `segments_for` |
| [shapes/sketch.kup](shapes/sketch.kup) | `rounded_rect`, `slot`, `ring`, `hexagon` |
| [shapes/solid.kup](shapes/solid.kup) | `tube`, `hex_prism`, `cone` |
| [distribute.kup](distribute.kup) | `grid`, `ring_of` |
| [fasteners/spec.kup](fasteners/spec.kup) | `metric_spec`, `metric_sizes`, `metric_value`: the table in [metric.json](fasteners/metric.json) |
| [fasteners/bolt.kup](fasteners/bolt.kup) | `hex_bolt`, `socket_head_screw`, `countersunk_screw` |
| [fasteners/nut.kup](fasteners/nut.kup) | `hex_nut`, `nut_trap` |
| [fasteners/washer.kup](fasteners/washer.kup) | `washer` |
| [fasteners/hole.kup](fasteners/hole.kup) | `screw_hole`, `tap_hole`, `counterbore`, `countersink`, `insert_pocket` |

## Conventions

* **Millimetres**, and metric sizes as strings: `"M3"`, from M2 to M12 (`metric_sizes`).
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
  script's resolution. Threads are cosmetic: a plain shank.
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
node scripts/doc.mjs        # docs/*.md from the modules' @doc blocks
```

A module's unit tests live at its end, in `test("...") do ... end` blocks, which compile to
nothing for anyone importing it; [tests/](tests/) holds the checks through the catalog's own
entry file, a bolt in its hole and a nut in its trap. [examples/](examples/) are scenes that
build, and the pictures for the docs.

## License

MIT, see [LICENSE](LICENSE). The models you make with it are yours.
