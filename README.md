H5P Column Papi Jo
==========

Display a list of content in a column format, each one below the next one.

Column "Papi Jo" (the H5P.ColumnPapiJo library) is a modified version which accepts the "papi Jo" versions of Dialog Cards and Drag & Drop activities.

Current release: [**1.22.0**](https://github.com/rezeau/h5p-column-papijo/releases/tag/v1.22.0). Column 1.22 permits H5P.ConcordancesPapiJo 1.2 in place of 1.1. Install ConcordancesPapiJo 1.2.0 separately where used. The Column 1.21 -> 1.22 minor-version boundary and updated child semantics support H5P recursive content upgrades, as established in Phase 3A, without a custom Column upgrade script. WordPress installation, recursive content upgrades and manual learner acceptance have passed. Column runtime behavior and H5P Core API 1.28 remain unchanged. Existing H5P.AdvancedTextPapiJo 1.3 and H5P.AccordionPapiJo 1.2 compatibility is retained.

Development candidate **1.23.0** integrates H5P.RowPapiJo 1.0 in place of official Row. Install RowPapiJo 1.0.0 and RowColumnPapiJo 1.0.0 separately. Nested task discovery, separator calculations and child xAPI flattening recognize the customized Row. Centralized task classification and generic presave delegation are preserved. The maintainer confirmed all seven applicable standalone Page Papi Jo CLI acceptance tests and all ten WordPress acceptance tests passed, including Appearance Manager and existing Page compatibility. The validated library-only test package is available locally. Official release is pending. Existing official Row content requires separate migration review. InteractiveBookPapiJo 1.18.0 still needs its separate Row integration.

Verification consumes the actual local AdvancedTextPapiJo 1.3.0, tooltip editor 1.2.0, and AccordionPapiJo 1.2.0 working-tree candidates read-only and fails if they are missing or have different versions. Installed WordPress H5P eligibility, upgrade UI, recursive engine, validator, and dependency traversal code run against in-memory fixtures, without loading WordPress or writing content/database/installed libraries. InteractiveBookPapiJo 1.18.0 uses ColumnPapiJo 1.22.

See [CHANGELOG.md](CHANGELOG.md) for release details.

## Accepted recursive upgrades

On local WordPress `wp-test`, the normal H5P administration upgrade changed standalone
Column 1.21 to 1.22 and its nested Concordances reference from 1.1 to 1.2. The original
exercise data, existing settings, localization and subcontent UUID were preserved.
The saved acceptance item also contains a manually added exercise and an enabled
`displayAllSets` setting; these are not automatic upgrade changes.

The separate InteractiveBook 1.17 -> 1.18 acceptance upgraded nested Column 1.21 -> 1.22
and Concordances 1.1 -> 1.2. Its authored parameters changed only in those two library
references; both original subcontent UUIDs were retained. No custom Column upgrade script
or parent runtime changes were required. Manual learner acceptance has passed, as reported
by the user. Upgrade-related filtered-cache invalidation is expected H5P behaviour.

## Retained 1.22 release packaging

The following command records the build procedure for the tagged 1.22.0 source. The current development checkout identifies version 1.23.0.

```powershell
pwsh -NoProfile -File tools/build-release-package.ps1 -AdvancedTextPath C:/my_first_h5p_environment/libraries/H5P.AdvancedText-1.1 -OutputDirectory <output-directory>
```

The archive contains only `H5P.ColumnPapiJo-1.22/` and the retained companion
`H5P.AdvancedText-1.1/` library payload. It has no root `h5p.json` or `content/`
activity directory. Install through WordPress H5P Content > Libraries > Upload Libraries,
not the content importer. Keep "Only update existing libraries" unchecked when adding
Column 1.22; preserve installed older minor versions. Installation does not upgrade content.

Download the published `H5P.ColumnPapiJo-1.22.0.h5p` from the release page.
The archive is
**40,759 bytes**, containing ColumnPapiJo **1.22.0** and AdvancedText **1.1.21** (the
standard `H5P.AdvancedText`, distinct from AdvancedTextPapiJo). Its SHA-256 is:

```text
4EB8185BFB1446FE1EA9B8ADBFB9433210BCB803C97B15370FA2C3D718CB04B2
```

The build command above documents the procedure for future builds. Installing the archive
may update an older AdvancedText 1.1 patch to 1.1.21. ConcordancesPapiJo 1.2.0 must be
installed separately where used. The previous 1.21.1 archive is retained unchanged.

The builder runs metadata and production immutability preflights, retains the existing
file allowlists and version checks, validates manifest dependency closure, and checks
archive paths, duplicate entries and SHA-256 equality with staged files. Semantics-only
child libraries, including ConcordancesPapiJo 1.2, remain separately installed.

## License

(The MIT License)

Copyright (c) 2015-2016 Joubel AS
 
Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:
 
The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
 
THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
