/*
  EOD 2027 weekly timetable, per team. Used for each family's Timetable on The Pink Reveal.
  Each class: [day, start, end, class name, style, floor]
    style  leave "" if every athlete in the team does this class.
           "Jazz", "Lyrical", "Hip Hop" or "Jazz & Lyrical" if only athletes doing that style go.
  Times after 12 on weekdays are pm. Saturday times before 8 are pm.
  Built from the coach timetable. Check and edit when classes change.
*/
window.EOD_TIMETABLE = {
  "Baby Boss Girls": [["Fri", "3:45", "5:15", "Team training", "", "Cheer 02"], ["Sat", "10:45", "12:00", "Team training", "", "Cheer 01"]],
  "Boujee Katz": [["Tue", "6:30", "8:00", "Team training", "", "Cheer 01"], ["Fri", "6:30", "8:00", "Team training", "", "Cheer 01"]],
  "Cheetahz": [["Tue", "5:00", "6:30", "Team training", "", "Cheer 01"], ["Thu", "6:00", "7:30", "Team training", "", "Cheer 02"]],
  "Claw Katz": [["Mon", "7:15", "9:00", "Team training", "", "Cheer 02"], ["Thu", "4:00", "5:45", "Team training", "", "Cheer 01"]],
  "Itty Bitty Kittens": [["Tue", "5:30", "7:00", "Team training", "", "Cheer 02"], ["Thu", "5:45", "7:30", "Team training", "", "Cheer 01"]],
  "Junior Premier": [["Tue", "5:00", "6:00", "JKT", "", "Dance 01"], ["Tue", "6:00", "6:45", "Strength & Flex", "", "Dance 01"], ["Thu", "6:00", "7:00", "Jazz", "Jazz", "Dance 01"], ["Thu", "7:00", "8:00", "Lyrical", "Lyrical", "Dance 01"]],
  "Kitty Kat Krew": [["Wed", "5:00", "6:00", "Hip Hop", "", "Dance 01"]],
  "LA Mafia": [["Fri", "4:45", "5:45", "Hip Hop", "", "Dance 01"]],
  "Lady Diamonds": [["Mon", "4:00", "5:45", "Team training", "", "Cheer 01"], ["Wed", "4:00", "6:00", "Team training", "", "Cheer 01"]],
  "Lady Lynx": [["Thu", "4:00", "6:00", "Team training", "", "Cheer 02"], ["Fri", "4:00", "5:30", "Team training", "", "Cheer 01"]],
  "Lil Diamond Krew": [["Wed", "6:15", "7:00", "Hip Hop", "", "Dance 02"]],
  "Lil Leopards": [["Fri", "5:15", "6:45", "Team training", "", "Cheer 02"], ["Sat", "9:15", "10:45", "Team training", "", "Cheer 01"]],
  "Lynx Krew": [["Thu", "7:00", "8:00", "Hip Hop", "", "Dance 02"]],
  "Mini Intermediate": [["Mon", "4:00", "6:00", "Jazz & Lyrical", "Jazz & Lyrical", "Dance 02"], ["Mon", "6:00", "6:45", "Technique", "", "Dance 02"]],
  "Mini Novice": [["Wed", "4:00", "5:30", "Jazz & Lyrical", "Jazz & Lyrical", "Dance 02"], ["Wed", "5:30", "6:15", "Technique", "", "Dance 02"]],
  "Mini Premier": [["Mon", "4:00", "5:00", "Jazz", "Jazz", "Dance 01"], ["Mon", "5:00", "6:15", "Lyrical", "Lyrical", "Dance 01"], ["Mon", "6:15", "7:00", "Ballet", "", "Dance 03"], ["Wed", "6:00", "7:00", "JKT", "", "Dance 01"], ["Wed", "7:00", "7:45", "Strength & Flex", "", "Dance 03"]],
  "Miss Purrrfect": [["Tue", "7:30", "9:00", "Team training", "", "Cheer 02"], ["Thu", "7:30", "9:00", "Team training", "", "Cheer 01"]],
  "Notorious": [["Tue", "8:15", "9:00", "Hip Hop", "", "Dance 01"]],
  "Open Premier": [["Tue", "4:00", "5:00", "Lyrical", "Lyrical", "Dance 01"], ["Tue", "5:00", "6:00", "JKT", "", "Dance 01"], ["Tue", "6:00", "6:45", "Strength & Flex", "", "Dance 01"], ["Tue", "6:45", "8:15", "Jazz", "Jazz", "Dance 01"]],
  "Pink Assassins": [["Tue", "4:00", "5:30", "Team training", "", "Cheer 02"], ["Wed", "4:00", "6:00", "Team training", "", "Cheer 02"]],
  "Pink Couture": [["Thu", "7:30", "9:00", "Team training", "", "Cheer 02"], ["Fri", "6:45", "8:15", "Team training", "", "Cheer 02"]],
  "Pink Ladies": [["Thu", "8:00", "9:00", "Hip Hop", "", "Dance 01"]],
  "Pink Panthers": [["Mon", "7:00", "9:00", "Team training", "", "Cheer 01"], ["Wed", "7:00", "9:00", "Team training", "", "Cheer 01"]],
  "Pink Poison": [["Mon", "4:00", "5:45", "Team training", "", "Cheer 02"], ["Wed", "7:00", "7:45", "Team training", "", "Cheer 02"]],
  "Senior Intermediate": [["Tue", "4:45", "5:45", "Technique", "", "Dance 02"], ["Tue", "5:45", "6:45", "Jazz", "Jazz", "Dance 02"], ["Fri", "5:45", "6:45", "Lyrical", "Lyrical", "Dance 01"]],
  "Senior Novice": [["Wed", "6:00", "6:45", "Technique", "", "Dance 03"], ["Wed", "6:45", "7:30", "Lyrical", "Lyrical", "Dance 03"], ["Wed", "7:30", "8:15", "Hip Hop", "Hip Hop", "Dance 01"], ["Wed", "8:15", "9:00", "Jazz", "Jazz", "Dance 01"]],
  "Sparkle": [["Sat", "10:45", "12:00", "Team training", "", "Cheer 01"]],
  "Sparkle Dance": [["Sat", "12:00", "1:00", "Dance", "", "Dance 02"]],
  "Tiny Diamonds": [["Tue", "3:45", "5:00", "Team training", "", "Cheer 01"], ["Fri", "3:45", "5:15", "Team training", "", "Cheer 02"]],
  "Tiny Premier": [["Wed", "4:00", "5:00", "Jazz", "Jazz", "Dance 01"], ["Thu", "4:00", "6:00", "Hip Hop & Lyrical", "Lyrical & Hip Hop", "Dance 01"], ["Sat", "11:15", "12:00", "Skills", "", "Dance 02"]],
  "Youth Intermediate": [["Mon", "6:15", "7:00", "Lyrical", "Lyrical", "Dance 01"], ["Mon", "7:00", "8:00", "Jazz", "Jazz", "Dance 01"], ["Mon", "8:00", "9:00", "Hip Hop", "Hip Hop", "Dance 01"]],
  "Youth Novice": [["Mon", "7:30", "8:15", "Hip Hop", "Hip Hop", "Dance 02"], ["Mon", "8:15", "9:00", "Technique", "", "Dance 02"], ["Wed", "7:00", "8:00", "Lyrical", "Lyrical", "Dance 02"], ["Wed", "8:00", "9:00", "Jazz", "Jazz", "Dance 02"]],
  "Youth Premier": [["Tue", "6:45", "8:15", "Jazz", "Jazz", "Dance 02"], ["Tue", "8:15", "9:00", "Technique", "", "Dance 02"], ["Thu", "6:00", "7:00", "Strength & Flex", "", "Dance 02"], ["Thu", "8:00", "9:00", "Lyrical", "Lyrical", "Dance 02"]],
  "The Clique": [["Mon", "7:30", "8:15", "Hip Hop", "", "Dance 02"]],
  "Platinum Krew": [["Mon", "8:00", "9:00", "Hip Hop", "", "Dance 01"]],
  "Krew Katz": [["Wed", "7:30", "8:15", "Hip Hop", "", "Dance 01"]],
  "Swagg Kitties": [["Thu", "4:00", "6:00", "Hip Hop & Lyrical", "", "Dance 01"]],
  "Tiny Intermediate": [["Thu", "4:00", "6:00", "Team training", "", "Dance 02"]],
  "Kitten Krew": [["Thu", "4:00", "6:00", "Team training", "", "Dance 02"]],
};

// The site calls Lady Diamonds "LD"
window.EOD_TIMETABLE["LD"] = window.EOD_TIMETABLE["Lady Diamonds"];
