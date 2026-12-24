# Canton Evidence

## Review state

Initial official-documentation and static DAML sample review completed on 2026-12-24. See verified findings F-001 to F-005 and F-016.

## Raw provenance

- `raw/source-pointers.md`: pinned Synchronizer documentation, DAML performance-driver DvP sample, DAML Asset role sample, and current Canton privacy documentation capture reference.
- Upstream source commit: `b2faf0559f2781ec39cca9b3c4769027d5e9af08`.

## Important boundary

The Canton privacy page has an internal wording discrepancy about Synchronizer metadata visibility (F-016). Do not state “the Synchronizer sees nothing” without the detailed field-level qualification. The DAML DvP code reviewed is a performance-driver sample, not proof of a production DvP product.

No runtime test was performed.
