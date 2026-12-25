<!--
SPDX-FileCopyrightText: 2026 The Inkdex maintainers

SPDX-License-Identifier: CC-BY-SA-4.0
-->

# Contributing Guidelines

Before checking the contributing guidelines, please read through our [Code of Conduct][code-of-conduct].

These guidelines are specific to Extension Badges. To contribute to an extension, read the [Contributing Guidelines of the registry repository][extensions-contributing-guidelines] instead.

## Table of Contents

- [Repository Conventions](#repository-conventions)
- [Badge Conventions](#badge-conventions)
- [Development Workflow](#development-workflow)
  - [Making Changes](#making-changes)
  - [Releasing a Version](#releasing-a-version)
- [Support and Suggestions](#support-and-suggestions)

## Repository Conventions

- **Branch Naming:** Branches should follow the [Conventional Branch 1.0.0][conventional-branch-spec] specification.

- **Commit Messages:** Commit messages should follow the [Conventional Commits 1.0.0][conventional-commits-spec] specification, e.g. `feat(ContentFormatBadge): ...`.

- **Pull Requests:** Each pull request should be focused, clearly described, and linked to related issues when applicable.

- **AI Assistance:** Contributions made with the help of AI tools must follow the [AI Tool Use Policy][ai-tool-use-policy].

- **Licensing:** The repository follows the [REUSE Specification][reuse-specification], so every file needs license information. Add it as a comment at the top of the file, or in `REUSE.toml` if that isn't possible.

## Badge Conventions

- **Purpose:** Badges describe an extension or its website at a glance. Only add one that is useful for multiple extensions.

- **Definition:** Badges are defined in `src/index.ts`, grouped by what they describe, and each one has a short description.

- **Colors:** Badges use the [Tailwind CSS colors][tailwind-colors], with a white or black text color that has a contrast ratio of at least 4.5:1.

## Development Workflow

### Making Changes

1. Run `npm install` (requires [Node.js][node.js] v24 or later).
2. Make your changes. For a new badge, also add it to the table in the README.
3. Run `npm run preview` and open the printed URL in a browser to check the badges.
4. Run `npm run conformance` to check types, linting, and formatting. This also runs before every push.

Changes to the preview are deployed to GitHub Pages once they're merged into `main`.

### Releasing a Version

Versions follow [Semantic Versioning 2.0.0][semver] and are managed by [release-please][release-please], based on the commit messages on `main`:

- **`fix`:** A patch release, such as a corrected color or label.
- **`feat`:** A minor release, such as a new badge.
- **`feat!` or `fix!`:** A major release, such as a removed or renamed badge.

It keeps a release pull request up to date with the next version and the changelog. Merging it creates a GitHub release and publishes the package to npm. Don't change the version or `CHANGELOG.md` yourself.

## Support and Suggestions

You can also contribute by answering questions, reproducing bug reports, and giving feedback on suggestions in the [Q&A Discussions][q-a-discussions], the [issue tracker][issue-tracker], and our [Discord server][discord-server]. To ask a question, report a bug, or suggest an enhancement yourself, read the [Support Guidelines][support-guidelines].

[code-of-conduct]: https://github.com/inkdex/.github/blob/master/CODE_OF_CONDUCT.md
[extensions-contributing-guidelines]: https://github.com/inkdex/extensions/blob/master/.github/CONTRIBUTING.md
[conventional-branch-spec]: https://conventional-branch.github.io
[conventional-commits-spec]: https://www.conventionalcommits.org/en/v1.0.0
[ai-tool-use-policy]: https://github.com/inkdex/.github/blob/master/AI_TOOL_POLICY.md
[reuse-specification]: https://reuse.software/spec
[tailwind-colors]: https://tailwindcss.com/docs/colors
[node.js]: https://nodejs.org
[semver]: https://semver.org/spec/v2.0.0.html
[release-please]: https://github.com/googleapis/release-please
[q-a-discussions]: https://github.com/inkdex/extension-badges/discussions/categories/q-a
[issue-tracker]: https://github.com/inkdex/extension-badges/issues
[discord-server]: https://discord.gg/inkdex
[support-guidelines]: SUPPORT.md
