/*
  EOD team list. Edit this file when teams change.

  For each team:
    discipline  "cheer" or "dance"
    level       shown on the family's summary card, e.g. "Level 3" or "Jazz"
    logo        a logo file in the repo, or null to show the team name in chrome text
    aliases     other names the spreadsheet may use for this team (optional)
    tall        true for logos that are taller than they are wide
    training    [day, time] pairs shown on the summary card
    days        proposed training days shown in small text under the team, e.g. "Tue, Thu".
                For dance teams it can depend on style: { Jazz: "Tue", Lyrical: "Thu" }

  Team names in your spreadsheet must match these names (capitals and spaces don't matter).
  Levels and training times below are placeholders.
*/
window.EOD_CONFIG = {
  season: 2027,

  // Countdown date used only until a date is saved on the staff page (Sydney time).
  defaultRelease: "2026-11-13T19:00:00+11:00",

  teams: {
    "Sparkle":            { discipline: "cheer", level: "[Level]", logo: "sparkle.webp", training: [], days: "Sat" },
    "Baby Boss Girls":    { discipline: "cheer", level: "[Level]", logo: "baby-boss-girls.webp", training: [], days: "Fri, Sat" },
    "Tiny Diamonds":      { discipline: "cheer", level: "[Level]", logo: "tiny-diamonds.webp", training: [], days: "Tue, Fri" },
    "Lil Leopards":       { discipline: "cheer", level: "[Level]", logo: "lil-leopards.webp", training: [], days: "Fri, Sat" },
    "Cheetahz":           { discipline: "cheer", level: "[Level]", logo: "cheetahz.webp", aliases: ["Cheetahs"], training: [], days: "Tue, Thu" },
    "Itty Bitty Kittens": { discipline: "cheer", level: "[Level]", logo: "itty-bitty-kittens.webp", aliases: ["IBK"], training: [], days: "Tue, Thu" },
    "Boujee Katz":        { discipline: "cheer", level: "[Level]", logo: "boujee-katz.webp", training: [], days: "TBA" },
    "Lady Lynx":          { discipline: "cheer", level: "[Level]", logo: "lady-lynx.webp", training: [], days: "Thu, Fri" },
    "Miss Purrrfect":     { discipline: "cheer", level: "[Level]", logo: "miss-purrrfect.webp", aliases: ["Miss Purrfect", "Miss Perfect"], training: [], days: "Tue, Thu" },
    "Pink Assassins":     { discipline: "cheer", level: "[Level]", logo: "pink-assassins.webp", training: [], days: "Tue, Wed" },
    "Claw Katz":          { discipline: "cheer", level: "[Level]", logo: "claw-katz.webp", training: [], days: "Mon, Thu" },
    "LD":                 { discipline: "cheer", level: "[Level]", logo: "ld.webp", aliases: ["Lady Diamonds"], training: [], days: "Mon, Wed" },
    "Pink Couture":       { discipline: "cheer", level: "[Level]", logo: "pink-couture.webp", training: [], days: "Thu, Fri" },
    "Pink Panthers":      { discipline: "cheer", level: "[Level]", logo: "pink-panthers.webp", training: [], days: "Mon, Wed" },
    "Pink Poison":        { discipline: "cheer", level: "[Level]", logo: "pink-poison.webp", training: [], days: "Mon, Wed" },

    "Tiny Premier":        { discipline: "dance", level: "[Style]", logo: "tiny-premier.webp", aliases: ["Tiny Prem"], training: [], days: "Wed, Thu" },
    "Mini Premier":        { discipline: "dance", level: "[Style]", logo: "mini-premier.webp", aliases: ["Mini Prem"], training: [], days: "Mon" },
    "Youth Premier":       { discipline: "dance", level: "[Style]", logo: "youth-premier.webp", aliases: ["Youth Prem"], training: [], days: "Tue, Thu" },
    "Junior Premier":      { discipline: "dance", level: "[Style]", logo: "junior-premier.webp", aliases: ["Junior Prem"], training: [], days: "Tue, Thu" },
    "Open Premier":       { discipline: "dance", level: "[Style]", logo: "open-premier.webp", aliases: ["Open Prem"], training: [["TUE", "7:00–9:00pm"]], days: "Tue" },
    "Tiny Intermediate":   { discipline: "dance", level: "[Style]", logo: "tiny-intermediate.webp", aliases: ["Tiny Inter", "Tiny Int"], training: [], days: "Thu" },
    "Mini Intermediate":   { discipline: "dance", level: "[Style]", logo: "mini-intermediate.webp", aliases: ["Mini Inter", "Mini Int"], training: [], days: "Mon" },
    "Youth Intermediate":  { discipline: "dance", level: "[Style]", logo: "youth-intermediate.webp", aliases: ["Youth Inter", "Youth Int"], training: [], days: "Mon, Fri" },
    "Senior Intermediate": { discipline: "dance", level: "[Style]", logo: "senior-intermediate.webp", aliases: ["Senior Inter", "Senior Int"], training: [], days: "Tue, Fri" },
    "Mini Novice":         { discipline: "dance", level: "[Style]", logo: "mini-novice.webp", training: [], days: "Wed" },
    "Youth Novice":        { discipline: "dance", level: "[Style]", logo: "youth-novice.webp", training: [], days: "Wed" },
    "Senior Novice":       { discipline: "dance", level: "[Style]", logo: "senior-novice.webp", training: [], days: "Wed" },
    "Sparkle Dance":       { discipline: "dance", level: "[Style]", logo: "sparkle-dance.webp", training: [], days: "Sat" },
    "Tiny Novice":         { discipline: "dance", level: "[Style]", logo: null, training: [], days: "Thu" },

    "Notorious":          { discipline: "dance", level: "Hip Hop", logo: "notorious.webp", tall: true, training: [["THU", "6:00–8:00pm"]], days: "Tue" },

    "Kitten Krew":        { discipline: "dance", level: "Hip Hop", logo: "kitten-krew.webp", training: [], days: "Thu" },
    "Kitty Kat Krew":     { discipline: "dance", level: "Hip Hop", logo: "kitty-kat-krew.webp", aliases: ["Kitty Cat Krew"], training: [], days: "Wed" },
    "Krew Katz":          { discipline: "dance", level: "Hip Hop", logo: "krew-katz.webp", aliases: ["Krew Cats", "Crew Katz"], training: [], days: "Wed" },
    "LA Mafia":           { discipline: "dance", level: "Hip Hop", logo: "la-mafia.webp", training: [], days: "Fri" },
    "Lil Diamond Krew":   { discipline: "dance", level: "Hip Hop", logo: "lil-diamond-krew.webp", aliases: ["Lil Diamonds Krew", "Little Diamond Krew"], training: [], days: "Wed" },
    "Lynx Krew":          { discipline: "dance", level: "Hip Hop", logo: "lynx-krew.webp", training: [], days: "Thu" },
    "Pink Ladies":        { discipline: "dance", level: "Hip Hop", logo: "pink-ladies.webp", training: [], days: "Thu" },
    "Platinum Krew":      { discipline: "dance", level: "Hip Hop", logo: "platinum-krew.webp", training: [], days: "Mon" },
    "The Clique":         { discipline: "dance", level: "Hip Hop", logo: "the-clique.webp", aliases: ["Clique"], training: [], days: "Mon" },
    "Swagg Kitties":      { discipline: "dance", level: "Hip Hop", logo: "swagg-kitties.webp", aliases: ["Swag Kitties"], training: [], days: "Thu" }
  }
};

// Let the site find a team by any of its other names too (e.g. "IBK" -> "Itty Bitty Kittens").
(function () {
  const T = window.EOD_CONFIG.teams, n = s => String(s || "").toLowerCase().replace(/[^a-z0-9]/g, "");
  const map = {};
  Object.keys(T).forEach(k => { map[n(k)] = k; (T[k].aliases || []).forEach(a => { map[n(a)] = k; }); });
  window.EOD_TEAM = name => map[n(name)] || name;
})();
