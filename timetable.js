/*
  EOD 2027 weekly timetable, per team. Used for each family's Timetable on The Pink Reveal.
  Each class: [day, start, end, class name, style]
    style  leave "" if every athlete in the team does this class.
           "Jazz", "Lyrical", "Hip Hop" or "Jazz & Lyrical" if only athletes doing that style go.
  Times after 12 on weekdays are pm. Saturday times before 8 are pm.
  Built from the coach timetable. Check and edit when classes change.
*/
window.EOD_TIMETABLE = {
  "Baby Boss Girls": [["Fri", "3:45", "5:15", "Team training", ""], ["Sat", "10:45", "12:00", "Team training", ""]],
  "Boujee Katz": [["Tue", "6:30", "8:00", "Team training", ""], ["Fri", "6:30", "8:00", "Team training", ""]],
  "Cheetahz": [["Tue", "5:00", "6:30", "Team training", ""], ["Thu", "6:00", "7:30", "Team training", ""]],
  "Claw Katz": [["Mon", "7:15", "9:00", "Team training", ""], ["Thu", "4:00", "5:45", "Team training", ""]],
  "Itty Bitty Kittens": [["Tue", "5:30", "7:00", "Team training", ""], ["Thu", "5:45", "7:30", "Team training", ""]],
  "Junior Premier": [["Tue", "5:00", "6:00", "Jazz technique (JKT)", ""], ["Tue", "6:00", "6:45", "Strength & Flex", ""], ["Thu", "6:00", "7:00", "Jazz", "Jazz"], ["Thu", "8:00", "9:00", "Lyrical", "Lyrical"]],
  "Kitty Kat Krew": [["Wed", "5:00", "6:00", "Hip Hop", ""]],
  "LA Mafia": [["Fri", "4:45", "5:45", "Hip Hop", ""]],
  "Lady Diamonds": [["Mon", "4:00", "5:45", "Team training", ""], ["Wed", "4:00", "6:00", "Team training", ""]],
  "Lady Lynx": [["Thu", "4:00", "6:00", "Team training", ""], ["Fri", "4:00", "5:30", "Team training", ""]],
  "Lil Diamond Krew": [["Wed", "6:15", "7:00", "Hip Hop", ""]],
  "Lil Leopards": [["Fri", "5:15", "6:45", "Team training", ""], ["Sat", "9:15", "10:45", "Team training", ""]],
  "Lynx Krew": [["Thu", "8:00", "9:00", "Hip Hop", ""]],
  "Mini Intermediate": [["Mon", "4:00", "6:00", "Jazz & Lyrical", "Jazz & Lyrical"], ["Mon", "6:00", "6:45", "Technique", ""]],
  "Mini Novice": [["Wed", "4:00", "5:30", "Jazz & Lyrical", "Jazz & Lyrical"], ["Wed", "5:30", "6:15", "Technique", ""]],
  "Mini Premier": [["Mon", "4:00", "5:00", "Jazz", "Jazz"], ["Mon", "5:00", "6:15", "Lyrical", "Lyrical"], ["Mon", "6:15", "7:00", "Ballet", ""], ["Wed", "6:00", "7:00", "Jazz technique (JKT)", ""], ["Wed", "7:00", "7:45", "Strength & Flex", ""]],
  "Miss Purrrfect": [["Tue", "7:30", "9:00", "Team training", ""], ["Thu", "7:30", "9:00", "Team training", ""]],
  "Notorious": [["Tue", "8:15", "9:00", "Hip Hop", ""]],
  "Open Premier": [["Tue", "4:00", "5:00", "Lyrical", "Lyrical"], ["Tue", "5:00", "6:00", "Jazz technique (JKT)", ""], ["Tue", "6:00", "6:45", "Strength & Flex", ""], ["Tue", "6:45", "8:15", "Jazz", "Jazz"]],
  "Pink Assassins": [["Tue", "4:00", "5:30", "Team training", ""], ["Wed", "4:00", "6:00", "Team training", ""]],
  "Pink Couture": [["Thu", "7:30", "9:00", "Team training", ""], ["Fri", "6:45", "8:15", "Team training", ""]],
  "Pink Ladies": [["Thu", "7:00", "8:00", "Hip Hop", ""]],
  "Pink Panthers": [["Mon", "7:00", "9:00", "Team training", ""], ["Wed", "7:00", "9:00", "Team training", ""]],
  "Pink Poison": [["Mon", "4:00", "5:45", "Team training", ""], ["Wed", "7:00", "7:45", "Team training", ""]],
  "Senior Intermediate": [["Tue", "4:45", "5:45", "Technique", ""], ["Tue", "5:45", "6:45", "Jazz", "Jazz"], ["Fri", "5:45", "6:45", "Lyrical", "Lyrical"]],
  "Senior Novice": [["Wed", "6:00", "6:45", "Technique", ""], ["Wed", "6:45", "7:30", "Lyrical", "Lyrical"], ["Wed", "7:30", "8:15", "Hip Hop", "Hip Hop"], ["Wed", "8:15", "9:00", "Jazz", "Jazz"]],
  "Sparkle": [["Sat", "10:45", "12:00", "Team training", ""]],
  "Sparkle Dance": [["Sat", "12:00", "1:00", "Dance", ""]],
  "Tiny Diamonds": [["Tue", "3:45", "5:00", "Team training", ""], ["Fri", "3:45", "5:15", "Team training", ""]],
  "Tiny Premier": [["Wed", "4:00", "5:00", "Jazz", "Jazz"], ["Thu", "4:00", "6:00", "Hip Hop & Lyrical", "Lyrical & Hip Hop"], ["Sat", "11:15", "12:00", "Skills", ""]],
  "Youth Intermediate": [["Mon", "6:15", "7:00", "Lyrical", "Lyrical"], ["Mon", "7:00", "8:00", "Jazz", "Jazz"], ["Mon", "8:00", "9:00", "Hip Hop", "Hip Hop"]],
  "Youth Novice": [["Mon", "7:30", "8:15", "Hip Hop", "Hip Hop"], ["Mon", "8:15", "9:00", "Technique", ""], ["Wed", "7:00", "8:00", "Lyrical", "Lyrical"], ["Wed", "8:00", "9:00", "Jazz", "Jazz"]],
  "Youth Premier": [["Tue", "4:00", "4:45", "Group 1", ""], ["Tue", "6:45", "8:15", "Jazz", "Jazz"], ["Tue", "8:15", "9:00", "Group 2", ""], ["Thu", "6:00", "7:00", "Strength & Flex", ""], ["Thu", "7:00", "8:00", "Lyrical", "Lyrical"]],
};
