<!--
SPDX-FileCopyrightText: 2026 The Inkdex maintainers

SPDX-License-Identifier: CC-BY-SA-4.0
-->

# Extension Badges

Standardized badges for Paperback extensions. See the [preview][preview] for what they look like.

## Installation

```sh
npm install --save-dev @inkdex/extension-badges
```

## Usage

Add the badges to the `pbconfig.ts` of an extension:

```ts
import { ContentFormatBadge, ContentSourceBadge } from "@inkdex/extension-badges";
import { type ExtensionInfo } from "@paperback/types";

export default {
  // ...
  badges: [ContentSourceBadge.Aggregator, ContentFormatBadge.Manga],
} satisfies ExtensionInfo;
```

## Available Badges

| Group                      | Badges                                                                                              |
| -------------------------- | --------------------------------------------------------------------------------------------------- |
| `ContentSourceBadge`       | `Official`, `Scanlator`, `Aggregator`                                                               |
| `ContentFormatBadge`       | `Manga`, `Webtoon`, `Comics`, `LightNovel`, `Novel`, `WebNovel`, `Doujinshi`, `FanFiction`, `Other` |
| `ContentReleaseSpeedBadge` | `Simul`, `Fast`, `Regular`, `Slow`                                                                  |
| `ContentImageQualityBadge` | `Best`, `Good`, `Bad`                                                                               |
| `ContentTranslationBadge`  | `Best`, `Good`, `Bad`, `Machine`, `Raw`                                                             |

Your editor shows a description of each badge.

## Support Guidelines

Need help? Check out our [Support Guidelines][support-guidelines].

## Contributing Guidelines

Want to contribute? Read our [Contributing Guidelines][contributing-guidelines] to get started.

[preview]: https://inkdex.github.io/extension-badges
[support-guidelines]: .github/SUPPORT.md
[contributing-guidelines]: .github/CONTRIBUTING.md
