# @samata-ml/datasets

Authored descriptors, datasheets, validation, source pins and acquisition code for the sample datasets of [samatā.ml](https://samata.ml). The package and its repository contain **no dataset bytes**: every descriptor pins the upstream CSV by URL, SHA-256 digest and length, and the consumer downloads, verifies and prepares it.

Install it with `bun add github:samata-ml/datasets#v1.0.0`. The package is not published to npm.

## Contents

- `datasets/{id}/descriptor.ts` — the authored contract of one dataset (columns, target candidates, provenance, references, source pins).
- `datasets/{id}/datasheet.md` — the datasheet, in Markdown with Hugging Face dataset-card front matter.
- Types, a structural validator, the allow-lists of source URLs and transforms, and the code that acquires and prepares sources.

## API

### `@samata-ml/datasets` (browser-safe)

- Types: `AuthoredDatasetDescriptor`, `AuthoredColumn`, `TargetCandidate`, `DatasetReference`, `RemoteCsvSource`, `BuildCsvSource`, `BuildTransform`, `DatasetLicense`, `SpdxLicense`, `TaskType`, `DatasetDomain`, `DatasetColumnType`, `DatasetColumnRole` and `DescriptorIssue`.
- `descriptors` — every descriptor, ordered by id.
- `getDescriptor(id)` — one descriptor, or `undefined`.
- `validateAuthoredDescriptor(descriptor, { directoryName?, requireSource? })` — returns `DescriptorIssue[]`; empty means valid.

Bun loads the root entry from TypeScript source. A GitHub install has no `dist/`, because Bun does not run a git dependency's scripts. Other runtimes, and consumers of `dist/descriptors/{id}.json` and `dist/catalogue.json`, run `bun run prepack` in the installed package first.

### `@samata-ml/datasets/build` (Bun only)

`datasetsDirectory()`, `datasheetPath(id)`, `transformSourceFiles()`, `validateSource`, `acquireSource`, `prepareSource` and `verifySources`. It uses Bun's hashing and file APIs, so other runtimes fail with `ERR_PACKAGE_PATH_NOT_EXPORTED`.

## Responsibility split

This package checks everything that reads only the descriptor: identity, required fields, the licence allow-list, source exclusivity, URL allow-lists, digest and length format, transform names, target and leakage references. The consumer keeps every check that reads CSV content or a profile, together with statistics, datasheet rendering and delivery. Model training and evaluation belong to web-ml, not here.

## Versioning

The package follows SemVer over its data contract.

- **Major:** removing or renaming an id; changing a column's name, order or type, a default target, or any source pin or transform that changes prepared bytes; any breaking API change.
- **Minor:** a new dataset, a new optional descriptor field or a new API.
- **Patch:** datasheet prose and catalogue copy, and fixes that leave pins and columns unchanged.

Each release is an annotated tag `v<version>` matching `package.json`, and tags are never moved. Consumers pin the tag, commit the lockfile, whose integrity hash fixes the installed bytes, and rerun their build and byte checks on every upgrade.

## Development

```sh
bun install
bun run check          # tsc --noEmit && bun test
bun run prepack        # writes dist/
bun run verify:sources # downloads every source and checks its pins (needs network)
```

## Licensing

This repository licenses its own work only.

- Code (`src/`, `scripts/`, `tests/` and configuration) is `Apache-2.0`.
- `datasets/*/descriptor.ts` and `datasets/*/datasheet.md`, and the JSON derived from them in `dist/`, are `CC-BY-4.0`.

The split is declared per path in `REUSE.toml`, with full texts in `LICENSES/`. The copyright holder is "samatā.ml contributors".

The `provenance.license` field of a descriptor and the `license:` key in a datasheet's front matter describe the **underlying data**, which this package does not contain. The package does not claim those licences. Anyone who redistributes prepared data must meet that data's licence. For CC BY 4.0 data, the datasheet and `provenance` supply the attribution and the notice of changes.
