/** Badge definitions for content sources, indicating whether they are official, scanlated, or aggregated. */
export declare const ContentSourceBadge: {
    /** Licensed, authorized content directly from publishers. */
    readonly Official: {
        readonly label: "Official";
        readonly textColor: "#FFFFFF";
        readonly backgroundColor: "#172554";
    };
    /** Content translated by fan groups or unofficial teams, often without permission. */
    readonly Scanlator: {
        readonly label: "Scanlator";
        readonly textColor: "#FFFFFF";
        readonly backgroundColor: "#1e3a8a";
    };
    /** Sites that collect content from other sources, typically without official translations or permissions. */
    readonly Aggregator: {
        readonly label: "Aggregator";
        readonly textColor: "#FFFFFF";
        readonly backgroundColor: "#1d4ed8";
    };
};
/** Badge definitions for content formats, including manga, webtoons, comics, novels, and fan works. */
export declare const ContentFormatBadge: {
    /** Japanese comic-style works. */
    readonly Manga: {
        readonly label: "Manga";
        readonly textColor: "#FFFFFF";
        readonly backgroundColor: "#4c1d95";
    };
    /** Vertical-scrolling comics, typically from Korea. */
    readonly Webtoon: {
        readonly label: "Webtoon";
        readonly textColor: "#FFFFFF";
        readonly backgroundColor: "#5b21b6";
    };
    /** Western-style comics, typically from the U.S. and Europe. */
    readonly Comics: {
        readonly label: "Comics";
        readonly textColor: "#FFFFFF";
        readonly backgroundColor: "#6d28d9";
    };
    /** Japanese novels, often illustrated with manga-style art. */
    readonly LightNovel: {
        readonly label: "Light Novel";
        readonly textColor: "#FFFFFF";
        readonly backgroundColor: "#7c3aed";
    };
    /** Prose-based works, not illustrated. */
    readonly Novel: {
        readonly label: "Novel";
        readonly textColor: "#000000";
        readonly backgroundColor: "#8b5cf6";
    };
    /** Novels published online, often in serialized format. */
    readonly WebNovel: {
        readonly label: "Web Novel";
        readonly textColor: "#FFFFFF";
        readonly backgroundColor: "#9333ea";
    };
    /** Fan-made manga/comics, typically based on existing series or original works, can be adult or general. */
    readonly Doujinshi: {
        readonly label: "Doujinshi";
        readonly textColor: "#000000";
        readonly backgroundColor: "#a855f7";
    };
    /** Fan-created stories, typically not illustrated, can be adult or general. */
    readonly FanFiction: {
        readonly label: "Fanfiction";
        readonly textColor: "#000000";
        readonly backgroundColor: "#c084fc";
    };
    /** Other content format. */
    readonly Other: {
        readonly label: "Other";
        readonly textColor: "#000000";
        readonly backgroundColor: "#dab2ff";
    };
};
/** Badge definitions for content release speeds, including fast, regular, and slow releases. */
export declare const ContentReleaseSpeedBadge: {
    /** The official release or a release simultaneous with it, typically from authorized sources. */
    readonly Simul: {
        readonly label: "Official Simul";
        readonly textColor: "#FFFFFF";
        readonly backgroundColor: "#334155";
    };
    /** Content released within a few hours of the original source. */
    readonly Fast: {
        readonly label: "Fast Release";
        readonly textColor: "#FFFFFF";
        readonly backgroundColor: "#15803d";
    };
    /** Content released within 12 hours of the original source. */
    readonly Regular: {
        readonly label: "Regular Release";
        readonly textColor: "#000000";
        readonly backgroundColor: "#fbbf24";
    };
    /** Content released 24+ hours after the original source. */
    readonly Slow: {
        readonly label: "Slow Release";
        readonly textColor: "#FFFFFF";
        readonly backgroundColor: "#dc2626";
    };
};
/** Badge definitions for content image quality, including best, good, and bad quality images. */
export declare const ContentImageQualityBadge: {
    /** High resolution with minimal compression, clear and crisp images. */
    readonly Best: {
        readonly label: "Best Images";
        readonly textColor: "#FFFFFF";
        readonly backgroundColor: "#15803d";
    };
    /** Standard resolution with moderate compression, decent quality but not sharp. */
    readonly Good: {
        readonly label: "Good Images";
        readonly textColor: "#000000";
        readonly backgroundColor: "#fbbf24";
    };
    /** Low resolution with high compression, pixelated or blurry images. */
    readonly Bad: {
        readonly label: "Bad Images";
        readonly textColor: "#FFFFFF";
        readonly backgroundColor: "#dc2626";
    };
};
/** Badge definitions for content translations, including best, good, bad, machine translations, and raw scans. */
export declare const ContentTranslationBadge: {
    /** Flawless translation with excellent typesetting. No errors, reads naturally. */
    readonly Best: {
        readonly label: "Best Translations";
        readonly textColor: "#FFFFFF";
        readonly backgroundColor: "#15803d";
    };
    /** Mostly accurate translation with minimal errors. Typesetting is well-done and easy to read. */
    readonly Good: {
        readonly label: "Good Translations";
        readonly textColor: "#000000";
        readonly backgroundColor: "#fbbf24";
    };
    /** Noticeable translation mistakes or poor typesetting that affect readability. */
    readonly Bad: {
        readonly label: "Bad Translations";
        readonly textColor: "#000000";
        readonly backgroundColor: "#ea580c";
    };
    /** Machine-translated content with significant errors, awkward phrasing, and no typesetting. */
    readonly Machine: {
        readonly label: "Machine Translations";
        readonly textColor: "#FFFFFF";
        readonly backgroundColor: "#dc2626";
    };
    /** No translation or typesetting done, raw scans with original text. */
    readonly Raw: {
        readonly label: "Raw Content";
        readonly textColor: "#FFFFFF";
        readonly backgroundColor: "#334155";
    };
};
