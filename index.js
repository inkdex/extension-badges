// SPDX-FileCopyrightText: 2026 The Inkdex maintainers
//
// SPDX-License-Identifier: AGPL-3.0-or-later
/** Badge definitions for content sources, indicating whether they are official, scanlated, or aggregated. */
export const ContentSourceBadge = {
    /** Licensed, authorized content directly from publishers. */
    Official: {
        label: "Official",
        textColor: "#FFFFFF",
        backgroundColor: "#172554", // blue-950
    },
    /** Content translated by fan groups or unofficial teams, often without permission. */
    Scanlator: {
        label: "Scanlator",
        textColor: "#FFFFFF",
        backgroundColor: "#1e3a8a", // blue-900
    },
    /** Sites that collect content from other sources, typically without official translations or permissions. */
    Aggregator: {
        label: "Aggregator",
        textColor: "#FFFFFF",
        backgroundColor: "#1d4ed8", // blue-700
    },
};
/** Badge definitions for content formats, including manga, webtoons, comics, novels, and fan works. */
export const ContentFormatBadge = {
    /** Japanese comic-style works. */
    Manga: {
        label: "Manga",
        textColor: "#FFFFFF",
        backgroundColor: "#4c1d95", // violet-900
    },
    /** Vertical-scrolling comics, typically from Korea. */
    Webtoon: {
        label: "Webtoon",
        textColor: "#FFFFFF",
        backgroundColor: "#5b21b6", // violet-800
    },
    /** Western-style comics, typically from the U.S. and Europe. */
    Comics: {
        label: "Comics",
        textColor: "#FFFFFF",
        backgroundColor: "#6d28d9", // violet-700
    },
    /** Japanese novels, often illustrated with manga-style art. */
    LightNovel: {
        label: "Light Novel",
        textColor: "#FFFFFF",
        backgroundColor: "#7c3aed", // violet-600
    },
    /** Prose-based works, not illustrated. */
    Novel: {
        label: "Novel",
        textColor: "#000000",
        backgroundColor: "#8b5cf6", // violet-500
    },
    /** Novels published online, often in serialized format. */
    WebNovel: {
        label: "Web Novel",
        textColor: "#FFFFFF",
        backgroundColor: "#9333ea", // purple-600
    },
    /** Fan-made manga/comics, typically based on existing series or original works, can be adult or general. */
    Doujinshi: {
        label: "Doujinshi",
        textColor: "#000000",
        backgroundColor: "#a855f7", // purple-500
    },
    /** Fan-created stories, typically not illustrated, can be adult or general. */
    FanFiction: {
        label: "Fanfiction",
        textColor: "#000000",
        backgroundColor: "#c084fc", // purple-400
    },
    /** Other content format. */
    Other: {
        label: "Other",
        textColor: "#000000",
        backgroundColor: "#dab2ff", // purple-300
    },
};
/** Badge definitions for content release speeds, including fast, regular, and slow releases. */
export const ContentReleaseSpeedBadge = {
    /** The official release or a release simultaneous with it, typically from authorized sources. */
    Simul: {
        label: "Official Simul",
        textColor: "#FFFFFF",
        backgroundColor: "#334155", // slate-700
    },
    /** Content released within a few hours of the original source. */
    Fast: {
        label: "Fast Release",
        textColor: "#FFFFFF",
        backgroundColor: "#15803d", // green-700
    },
    /** Content released within 12 hours of the original source. */
    Regular: {
        label: "Regular Release",
        textColor: "#000000",
        backgroundColor: "#fbbf24", // amber-400
    },
    /** Content released 24+ hours after the original source. */
    Slow: {
        label: "Slow Release",
        textColor: "#FFFFFF",
        backgroundColor: "#dc2626", // red-600
    },
};
/** Badge definitions for content image quality, including best, good, and bad quality images. */
export const ContentImageQualityBadge = {
    /** High resolution with minimal compression, clear and crisp images. */
    Best: {
        label: "Best Images",
        textColor: "#FFFFFF",
        backgroundColor: "#15803d", // green-700
    },
    /** Standard resolution with moderate compression, decent quality but not sharp. */
    Good: {
        label: "Good Images",
        textColor: "#000000",
        backgroundColor: "#fbbf24", // amber-400
    },
    /** Low resolution with high compression, pixelated or blurry images. */
    Bad: {
        label: "Bad Images",
        textColor: "#FFFFFF",
        backgroundColor: "#dc2626", // red-600
    },
};
/** Badge definitions for content translations, including best, good, bad, machine translations, and raw scans. */
export const ContentTranslationBadge = {
    /** Flawless translation with excellent typesetting. No errors, reads naturally. */
    Best: {
        label: "Best Translations",
        textColor: "#FFFFFF",
        backgroundColor: "#15803d", // green-700
    },
    /** Mostly accurate translation with minimal errors. Typesetting is well-done and easy to read. */
    Good: {
        label: "Good Translations",
        textColor: "#000000",
        backgroundColor: "#fbbf24", // amber-400
    },
    /** Noticeable translation mistakes or poor typesetting that affect readability. */
    Bad: {
        label: "Bad Translations",
        textColor: "#000000",
        backgroundColor: "#ea580c", // orange-600
    },
    /** Machine-translated content with significant errors, awkward phrasing, and no typesetting. */
    Machine: {
        label: "Machine Translations",
        textColor: "#FFFFFF",
        backgroundColor: "#dc2626", // red-600
    },
    /** No translation or typesetting done, raw scans with original text. */
    Raw: {
        label: "Raw Content",
        textColor: "#FFFFFF",
        backgroundColor: "#334155", // slate-700
    },
};
