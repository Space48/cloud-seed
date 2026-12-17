# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [5.5.0](https://github.com/Space48/cloud-seed/compare/v5.4.0...v5.5.0)

### Fixed

- Gen2 Firestore triggers now use the `match-path-pattern` operator when `document` contains a wildcard (e.g. `collection/{doc}`). Previously the path was matched literally, so the function was never invoked.

## [5.4.0](https://github.com/Space48/cloud-seed/compare/v5.3.0...v5.4.0)

### Added

- Added support for configuring `availableCpu`. Requires values set as per https://docs.cloud.google.com/run/docs/configuring/services/memory-limits#cpu-minimum

## [5.3.0](https://github.com/Space48/cloud-seed/compare/v5.2.0...v5.3.0)

### Added

- `FunctionConfig.requestConcurrency` option for GCP gen2 functions, mapped to `serviceConfig.maxInstanceRequestConcurrency`. Lets functions serve more than one request per instance (defaults to 1 currently).

## [5.2.0](https://github.com/Space48/cloud-seed/compare/v5.1.0...v5.2.0)

### Added

- Google provider bindings are now exported as @space48/cloud-seed/providers/google
- Archive provider bindings are now exported as @space48/cloud-seed/providers/archive

### Changed

- Replaced prebuilt @cdktf/provider-google and @cdktf/provider-archive providers, which were no longer supported, with locally generated bindings
- Google provider upgraded to 7.41.0
- Archive provider upgraded to 2.8.0

### Fixed

- Fixed functions retaining their direct VPC egress configuration after the vpc configuration is removed in runtimeConfig

## [5.1.0](https://github.com/Space48/cloud-seed/compare/v5.0.2...v5.1.0)

### Added

- Added the ability to connect gen2 functions to a VPC using direct VPC egress
- Added the ability to connect gen1 and gen2 functions to a VPC using a VPC connector

## [5.0.2](https://github.com/Space48/cloud-seed/compare/v5.0.1...v5.0.2)

### Fixed

- Added a default minInstances of 2 which is required when creating a vpcAccessConnector`

## [5.0.1](https://github.com/Space48/cloud-seed/compare/v5.0.0...v5.0.1)

### Fixed

- Added a default maxInstances of 10 which is required when creating a vpcAccessConnector`

## [5.0.0](https://github.com/Space48/cloud-seed/compare/HEAD...v5.0.0)

### Fixed

- Update firestore event trigger type to document instead of database which currently throws an error

### Breaking changes

- `Firestore` functions `event trigger filter attribute` now includes `database` in addition to `document`. Ensure you update and complete full regression testing of your firestore functions after upgrading

## [4.1.2](https://github.com/Space48/cloud-seed/compare/v4.1.0...v4.1.2)

### Added

- Added CONTRIBUTING.md with comprehensive contribution guidelines
- Added RELEASING.md with documentation on the release process
- Added GitHub PR template with detailed checklists for contributors
- Added CODEOWNERS file for automatic PR reviewer assignment
- Added GitHub Actions workflows for automated releases (both regular and beta)
- Added automatic GitHub release creation with changelog content

### Changed

- Package publishing moved from GitHub Packages to npm registry in accordance with [Space48 package publishing guidelines](https://codex.s48.dev/docs/PackageManagement/Publishing/npm)
- Updated license in package.json from ISC to MIT to match LICENSE.md
- Updated README.md with links to contribution and release documentation

## [v4.1.0](https://github.com/Space48/cloud-seed/compare/v4.0.0...v4.1.0)

### Added

- Added `cloud-seed run` command to run functions locally with automatic rebuilding on changes. See `README.md` for documentation on how to use this command.
- Cloud Seed commands can now discover the cloudseed.json configuration file for the project when run from within a subdirectory.

### Fixed

- Fixed an "Invalid value" error when deploying `scheduledJob` functions with `attemptDeadline` option set to the default value.

## [v4.0.0](https://github.com/Space48/cloud-seed/compare/v3.0.0...v4.0.0)

### Breaking changes

- The package no longer supports deprecated Node.js engine versions. Upgrade your project to Node.js v20 or later.
- Esbuild, which is used to build and bundle the source code for functions, has been upgraded through several breaking versions. Ensure you complete full regression testing of your functions after upgrading.

### Changed

- Updated package dependencies
- Enhanced type safety for environment-specific configurations

## [v3.0.0](https://github.com/Space48/cloud-seed/compare/v2.1.0...v3.0.0)

### Breaking changes

- `GCP_PROJECT` environment variable added by Cloud Seed has been renamed to `CLOUD_SEED_PROJECT`. Update any references to it in function code.
- `GCP_REGION` environment variable added by Cloud Seed has been renamed to `CLOUD_SEED_REGION`. Update any references to it in function code.
- `NODE_ENV` environment variable added by Cloud Seed has been renamed to `CLOUD_SEED_ENVIRONMENT`. Update any references to it in function code. Note: GCP always sets the `NODE_ENV` environment variable to `production` for deployed functions, which may affect how any NPM dependencies you have installed function.

### Added

- Environment-level function configuration overrides in `runtimeConfig`

### Fixed

- `GCP_PROJECT` and `NODE_ENV` environment variables are reserved in GCP and can not be set by the user

## [v2.1.0](https://github.com/Space48/cloud-seed/compare/v2.0.1...v2.1.0) - 2024-07-08

### Added

- Support for specifying timezones for cloud scheduler jobs in `runtimeConfig`

## [v2.0.1](https://github.com/Space48/cloud-seed/compare/v2.0.0...v2.0.1) - 2024-06-10

### Fixed

- Public http functions on gen2 are now correctly exposed without authentication

## [v2.0.0](https://github.com/Space48/cloud-seed/compare/v1.3.0...v2.0.0) - 2024-06-10

### Breaking changes

- Functions will use gen2 by default and will cause any existing functions to be redeployed as gen2. To keep existing functions on gen1, add `version: "gen1"` to the `runtimeConfig`.

### Added

- Support GCP Cloud Functions (2nd gen)

## [v1.3.0](https://github.com/Space48/cloud-seed/compare/v1.2.2...v1.3.0) - 2022-09-05

### Breaking changes

- The `--env` command line option is now required for `cloud-seed build`. Update any pipelines to `--env dev` to retain existing functionality.
- GCP functions now require a runtime to be specified. Any existing functions that previously used the default value for the runtime will require `runtime: "nodejs14"` to be added to their `runtimeConfig`.

### Added

- Support for GCP Functions triggered by Cloud Tasks queues

### Changed

- `cloud-seed build` command now requires the `--env` command line option to be specified
- GCP functions now require a runtime to be specified and no longer default to using Node v14
- CDKTF providers are now added as NPM dependencies and their versions are controlled in `package.json`

## [v1.2.2](https://github.com/Space48/cloud-seed/compare/v1.2.1...v1.2.2) - 2022-08-16

### Fixed

- Fixed race condition where public permissions for functions were created before the function itself

## [v1.2.1](https://github.com/Space48/cloud-seed/compare/v1.2.0...v1.2.1) - 2022-07-19

### Added

- Added `minInstances` and `maxInstances` options to `runtimeConfig`

## [v1.2.0](https://github.com/Space48/cloud-seed/compare/1.1.1...v1.2.0) - 2022-05-05

### Fixed

- Fixes for critical bugs introduced in 1.1.x releases

## [v1.1.1](https://github.com/Space48/cloud-seed/compare/1.1.0...1.1.1) - 2022-05-04

### Fixed

- Changed the length of VPC access connector names to comply with naming regex

## [v1.1.0](https://github.com/Space48/cloud-seed/compare/1.0.1...1.1.0) - 2022-04-27

### Fixed

- Handle conflicts with source code bucket names

## [v1.0.1](https://github.com/Space48/cloud-seed/compare/1.0.0...1.0.1) - 2022-04-08

### Added

- Added `retryOnFailure` option to `runtimeConfig`

## [v1.0.0](https://github.com/Space48/cloud-seed/tree/v1.0.0-rc) - 2022-04-04

### Added

- Initial full release
