# Contributing

A part goes in with four things:

1. **The `def`**, in the module it belongs to, following the conventions in the README:
   standing on z = 0, named and given a material, drawing its round features with
   `segments_for`, raising an `ArgumentError` that names the choices. A cutter is a
   separate `def` from the part it is for.
2. **A `# @doc` block** right above it: what it does, `@param` for each parameter,
   `@return`, and an `@example` that runs.
3. **A test** at the end of the module, `test("...") do ... end`, asserting what a user
   depends on: a size, a hole going through (`genus`), a fit (`intersects?`, `min_gap`).
   Measures of a mesh are never exact: `assert_near` with a tolerance.
4. **A row in the table**, when it is a standard size: `fasteners/metric.json`, with the
   standard it comes from in the column note at the top of `fasteners/spec.kup`.

Then `scripts/test.sh` must pass: `kupcad fmt --check`, `kupcad check --max-warnings 0`,
`kupcad test`, and every example built.
