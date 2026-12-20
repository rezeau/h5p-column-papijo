# Changelog

## 1.23.0 - 2026-12-20

- Replace H5P.Row 1.3 with H5P.RowPapiJo 1.0 in authoring semantics.
- Recognize RowPapiJo in nested task discovery, separator calculations and child xAPI flattening.
- Preserve centralized task classification and generic presave delegation.
- Retain released CLI 1.21.1 and 1.22.0 independently from the 1.23 development junction.
- Runtime acceptance and separate Interactive Book integration remain pending.

## 1.22.0 - 2026-12-01

### Compatibility

- Replace the allowed H5P.ConcordancesPapiJo 1.1 child with 1.2; do not retain the 1.1 option.
- Use the separately installed ConcordancesPapiJo 1.2.0, which passed its CLI and WordPress acceptance tests.
- Support H5P recursive content upgrades through the Column 1.21 -> 1.22 minor-version boundary and updated child semantics, as established in Phase 3A, without a custom Column upgrade script.
- WordPress installation, normal recursive upgrades and manual learner acceptance passed.
- Verified standalone Column 1.21 -> 1.22 recursively updates Concordances 1.1 -> 1.2,
  preserving the original exercise, existing settings, localization and subcontent UUID.
- Verified the separate InteractiveBook 1.17 -> 1.18 recursive chain preserves authored
  parameters and both original UUIDs, changing only nested Column/Concordances references.
- Retain all other child-library options, their order, Column runtime behavior and H5P Core API 1.28 unchanged. Existing H5P.AdvancedTextPapiJo 1.3 and H5P.AccordionPapiJo 1.2 compatibility is retained.

### Release packaging

- Correct the distribution to contain library directories only; remove the generated smoke-test activity metadata and content. Retain the Column/AdvancedText payload, add release preflights and manifest dependency closure checks, and verify archive bytes against staging.

- Update release metadata to 1.22.0 and release guards for ConcordancesPapiJo 1.2 while preserving production immutability protections.
- Reuse the accepted 40,759-byte libraries-only package containing ColumnPapiJo 1.22.0
  and standard AdvancedText 1.1.21. ConcordancesPapiJo 1.2.0 remains separately installed.
- Release archive SHA-256: `4EB8185BFB1446FE1EA9B8ADBFB9433210BCB803C97B15370FA2C3D718CB04B2`.
- Preserve the previous 1.21.1 archive. No package rebuild is needed for release finalization.

## 1.21.1 - 2026-11-22

### Compatibility

- Add H5P.ConcordancesPapiJo 1.1 as an allowed child library.
- Use the separately installed, published ConcordancesPapiJo 1.1.1 for task recognition, completion and parent reset support.
- Retain Column task detection, scoring, runtime behavior and H5P Core API 1.28 unchanged. InteractiveBookPapiJo 1.17.0 requires no changes.
- H5P CLI and WordPress integration testing passed for completion recognition, partial scoring, final Summary and InteractiveBook Restart.

### Release preparation

- Update patch metadata to 1.21.1 and extend the release guards to permit exactly the Concordances child-library addition while retaining existing production restrictions.

## 1.21.0 - 2026-10-10

### Compatibility

- Update the allowed child from H5P.AdvancedTextPapiJo 1.2 to H5P.AdvancedTextPapiJo 1.3.
- Update the allowed child from H5P.AccordionPapiJo 1.1 to H5P.AccordionPapiJo 1.2, the repaired public upgrade boundary.
- Keep all other child-library options, their order, runtime behavior, and H5P Core API 1.28 unchanged.
- Keep this candidate unreleased at 1.21.0. The genuine Column 1.20 -> 1.21 upgrade recursively migrates direct AdvancedTextPapiJo 1.2 -> 1.3 and AccordionPapiJo 1.1 -> 1.2 -> nested AdvancedTextPapiJo 1.2 -> 1.3, without a custom Column upgrade script.
- Verify the actual local AdvancedTextPapiJo 1.3.0, tooltip editor 1.2.0, and public AccordionPapiJo 1.2.0 candidates with installed WordPress H5P code read-only. The private Accordion 1.1.8 recovery bridge is outside the public release chain.
- Install compatible child libraries separately. InteractiveBookPapiJo 1.17.0 adopts ColumnPapiJo 1.21 in a separate compatibility update.

## 1.20.0 - 2026-09-24

### Compatibility

- Update the allowed H5P.ScaleQuestion child from 0.1 to 0.2.
- Update the allowed H5P.QuestionSetPapiJo child from 1.22 to 1.23.
- Cover recursive upgrades of existing direct ScaleQuestion and QuestionSetPapiJo content, including ScaleQuestion nested inside QuestionSetPapiJo.
- Keep all other child-library compatibility and H5P Core API 1.28 unchanged.

### Runtime and deployment

- Make no changes to ColumnPapiJo runtime behavior.
- Require compatible H5P.ScaleQuestion and H5P.QuestionSetPapiJo libraries to be installed separately where those child types are used; they are not bundled in the ColumnPapiJo release package.

## 1.19.1 - 2026-09-22

### Compatibility

- Add H5P.ScaleQuestion 0.1 as an allowed ColumnPapiJo child.
- Retain H5P.QuestionSetPapiJo 1.22 compatibility, including nested ScaleQuestion content.
- Keep all other child-library compatibility unchanged.
- Retain the H5P Core API 1.28 requirement.

## 1.19.0 - 2026-09-13

### Compatibility

- Update the allowed H5P.QuestionSetPapiJo child from 1.21 to 1.22.
- Support recursive upgrading of nested QuestionSetPapiJo 1.21 content to 1.22.
- Keep all other child-library compatibility unchanged.
- Retain the H5P Core API 1.28 requirement.

## 1.18.0 - 2026-09-12

### Compatibility

- Update the allowed H5P.DragTextPapiJo child from 1.2 to 1.3.
- Keep all other child-library compatibility unchanged.
- Retain the H5P Core API 1.28 requirement.

## 1.17.5 - 2026-09-03

### Compatibility

- Add H5P.AdvancedBlanksPapiJo 1.4 as an allowed ColumnPapiJo child.
- Recognize H5P.AdvancedBlanksPapiJo as a task.
- Recognize H5P.DialogcardsPapiJo as a task.
- Keep existing PapiJo child compatibility unchanged.nchanged.

## 1.17.4 - 2026-09-01

### Fixed

- Register the presave hook under the `H5P.ColumnPapiJo` namespace.
- Preserve child-state positions when invalid semantic entries are skipped.
- Recognize `H5P.QuestionSetPapiJo` as a task and reset aggregate scoring state cleanly between attempts.
- Prevent children from being attached again when a Column is attached repeatedly.
- Handle missing or malformed Row instance and xAPI structures defensively.

### Maintenance and characterization

- Restore the distinctive PapiJo icon and add the upstream Georgian, Lithuanian, Latvian, Mongolian, Swahili, Telugu, and Ukrainian translations.
- Add 60 Node characterization tests covering construction, attachment, state, scoring, Row handling, resize propagation, and fullscreen suppression.
- Add reproducible browser/container characterization and resize-probe tooling. No user-visible resize or repeated InteractiveBook navigation defect was observed in the tested fixtures.

### Compatibility

- Retain the `H5P.ColumnPapiJo` 1.17 library identity and H5P Core API 1.28 requirement.
- Keep the established PapiJo child-library policy unchanged.
