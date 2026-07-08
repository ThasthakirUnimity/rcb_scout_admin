import { UserRow } from "../types";

export const playerGrowthData = [
  { month: "Jan", manual: 16200, cricviz: 4800 },
  { month: "Feb", manual: 16850, cricviz: 5100 },
  { month: "Mar", manual: 17300, cricviz: 5400 },
  { month: "Apr", manual: 17800, cricviz: 5700 },
  { month: "May", manual: 18100, cricviz: 6000 },
  { month: "Jun", manual: 18350, cricviz: 6200 },
  { month: "Jul", manual: 18432, cricviz: 6459 },
];

export const syncStatsData = [
  { day: "Mon", players: 127, errors: 2 },
  { day: "Tue", players: 89, errors: 5 },
  { day: "Wed", players: 203, errors: 1 },
  { day: "Thu", players: 156, errors: 8 },
  { day: "Fri", players: 312, errors: 3 },
  { day: "Sat", players: 97, errors: 0 },
  { day: "Sun", players: 64, errors: 1 },
];

export const activityData = [
  { id: 1, action: "Player linked", detail: "Yashasvi Jaiswal (M-01456) → CV-89312", user: "Arjun Singh", time: "2 min ago", type: "merge" },
  { id: 2, action: "CricViz sync done", detail: "6,459 players imported · 12 errors", user: "System", time: "14 min ago", type: "sync" },
  { id: 3, action: "APK published", detail: "RCB Scout v3.2.1 released to clients", user: "Priya Mehta", time: "1h ago", type: "release" },
  { id: 4, action: "Tournament linked", detail: "IPL 2024 matched to CricViz TID-7823", user: "Rahul Kumar", time: "2h ago", type: "link" },
  { id: 5, action: "Bulk merge approved", detail: "24 players reviewed and linked", user: "Admin", time: "3h ago", type: "merge" },
  { id: 6, action: "BBB uploaded", detail: "MI vs CSK — 2024-05-12", user: "Deepak Raj", time: "4h ago", type: "upload" },
  { id: 7, action: "Scorecard corrected", detail: "T20 WC Semi-Final scorecard updated", user: "Arjun Singh", time: "5h ago", type: "sync" },
];

export const playersData = [
  { id: "M-00891", cvizId: "CV-44521", name: "Virat Kohli", nat: "IND", role: "Batsman", batting: "Right-hand bat", bowling: "Right-arm medium", source: "Manual", status: "Linked", dup: "Clean", sync: "Synced", created: "2023-01-15" },
  { id: "M-01023", cvizId: "CV-51204", name: "Rohit Sharma", nat: "IND", role: "Batsman", batting: "Right-hand bat", bowling: "Right-arm off-break", source: "Manual", status: "Linked", dup: "Clean", sync: "Synced", created: "2023-01-15" },
  { id: "M-01456", cvizId: null, name: "Yashasvi Jaiswal", nat: "IND", role: "Batsman", batting: "Left-hand bat", bowling: "Right-arm leg-break", source: "Manual", status: "Needs Review", dup: "Possible", sync: "Pending", created: "2024-03-22" },
  { id: "M-02341", cvizId: "CV-78901", name: "Jasprit Bumrah", nat: "IND", role: "Bowler", batting: "Right-hand bat", bowling: "Right-arm fast", source: "CricViz", status: "Linked", dup: "Clean", sync: "Synced", created: "2023-06-10" },
  { id: "M-02567", cvizId: null, name: "Mohammed Shami", nat: "IND", role: "Bowler", batting: "Right-hand bat", bowling: "Right-arm fast-medium", source: "Manual", status: "Unlinked", dup: "Clean", sync: "Failed", created: "2023-08-01" },
  { id: "M-03012", cvizId: "CV-33421", name: "Ravindra Jadeja", nat: "IND", role: "All-rounder", batting: "Left-hand bat", bowling: "Slow left-arm orthodox", source: "Manual", status: "Linked", dup: "Clean", sync: "Synced", created: "2023-02-28" },
  { id: "M-03789", cvizId: null, name: "Rishabh Pant", nat: "IND", role: "Wicketkeeper", batting: "Left-hand bat", bowling: "Right-arm medium", source: "CricViz", status: "Needs Review", dup: "Duplicate", sync: "Pending", created: "2024-01-10" },
  { id: "M-04123", cvizId: "CV-91023", name: "Hardik Pandya", nat: "IND", role: "All-rounder", batting: "Right-hand bat", bowling: "Right-arm fast-medium", source: "Manual", status: "Linked", dup: "Clean", sync: "Synced", created: "2023-03-14" },
  { id: "M-04567", cvizId: "CV-12934", name: "KL Rahul", nat: "IND", role: "Wicketkeeper", batting: "Right-hand bat", bowling: "Right-arm medium", source: "Manual", status: "Linked", dup: "Clean", sync: "Synced", created: "2023-04-20" },
  { id: "M-05001", cvizId: null, name: "Shubman Gill", nat: "IND", role: "Batsman", batting: "Right-hand bat", bowling: "Right-arm off-break", source: "Manual", status: "Unlinked", dup: "Clean", sync: "Pending", created: "2024-02-15" },
];

export const tournamentsData = [
  { id: "T-001", name: "Indian Premier League 2024", season: "2024", country: "IND", format: "T20", source: "CricViz", matches: 74, bbbStatus: "Complete", scStatus: "Complete" },
  { id: "T-002", name: "ICC T20 World Cup 2024", season: "2024", country: "WI/USA", format: "T20", source: "Manual", matches: 55, bbbStatus: "Partial", scStatus: "Complete" },
  { id: "T-003", name: "Border-Gavaskar Trophy 2024", season: "2024", country: "AUS", format: "Test", source: "CricViz", matches: 5, bbbStatus: "Missing", scStatus: "Partial" },
  { id: "T-004", name: "SA20 2024", season: "2024", country: "RSA", format: "T20", source: "CricViz", matches: 33, bbbStatus: "Complete", scStatus: "Complete" },
  { id: "T-005", name: "Big Bash League 2023-24", season: "2023-24", country: "AUS", format: "T20", source: "Manual", matches: 61, bbbStatus: "Partial", scStatus: "Missing" },
  { id: "T-006", name: "The Hundred 2024", season: "2024", country: "ENG", format: "100-ball", source: "CricViz", matches: 34, bbbStatus: "Missing", scStatus: "Complete" },
  { id: "T-007", name: "Lanka Premier League 2024", season: "2024", country: "SL", format: "T20", source: "Manual", matches: 24, bbbStatus: "Missing", scStatus: "Missing" },
  { id: "T-008", name: "Duleep Trophy 2024", season: "2024", country: "IND", format: "First-class", source: "CricViz", matches: 7, bbbStatus: "Complete", scStatus: "Partial" },
];

export const matchesData = [
  { id: "MTH-4821", match: "MI vs CSK",    tournamentId: "T-001", tournament: "IPL 2024",     date: "2024-05-12", venue: "Wankhede Stadium",             source: "CricViz", bbb: "Uploaded", scorecard: "Complete", squads: "Complete", status: "Completed" },
  { id: "MTH-4820", match: "RCB vs KKR",   tournamentId: "T-001", tournament: "IPL 2024",     date: "2024-05-10", venue: "M. Chinnaswamy Stadium",        source: "Manual",  bbb: "Missing",  scorecard: "Complete", squads: "Complete", status: "Completed" },
  { id: "MTH-4819", match: "SRH vs PBKS",  tournamentId: "T-001", tournament: "IPL 2024",     date: "2024-05-09", venue: "Rajiv Gandhi Intl. Stadium",    source: "CricViz", bbb: "Uploaded", scorecard: "Partial",  squads: "Missing",  status: "Completed" },
  { id: "MTH-4818", match: "GT vs RR",     tournamentId: "T-001", tournament: "IPL 2024",     date: "2024-05-08", venue: "Narendra Modi Stadium",         source: "Manual",  bbb: "Missing",  scorecard: "Missing",  squads: "Complete", status: "Completed" },
  { id: "MTH-4817", match: "DC vs LSG",    tournamentId: "T-001", tournament: "IPL 2024",     date: "2024-05-07", venue: "Arun Jaitley Stadium",          source: "CricViz", bbb: "Uploaded", scorecard: "Complete", squads: "Complete", status: "Completed" },
  { id: "MTH-4816", match: "IND vs ENG SF",tournamentId: "T-002", tournament: "T20 WC 2024",  date: "2024-06-27", venue: "Providence Stadium",            source: "CricViz", bbb: "Uploaded", scorecard: "Complete", squads: "Complete", status: "Completed" },
  { id: "MTH-4815", match: "SA vs AFG SF", tournamentId: "T-002", tournament: "T20 WC 2024",  date: "2024-06-26", venue: "Brian Lara Stadium",            source: "Manual",  bbb: "Missing",  scorecard: "Partial",  squads: "Complete", status: "Completed" },
  { id: "MTH-4814", match: "IND vs SA F",  tournamentId: "T-002", tournament: "T20 WC 2024",  date: "2024-06-29", venue: "Kensington Oval",               source: "CricViz", bbb: "Uploaded", scorecard: "Complete", squads: "Complete", status: "Completed" },
  { id: "MTH-4813", match: "AUS vs ENG G1",tournamentId: "T-003", tournament: "BGT 2024",     date: "2024-11-22", venue: "Perth Stadium",                 source: "CricViz", bbb: "Missing",  scorecard: "Partial",  squads: "Complete", status: "Completed" },
  { id: "MTH-4812", match: "AUS vs ENG G2",tournamentId: "T-003", tournament: "BGT 2024",     date: "2024-12-06", venue: "Adelaide Oval",                 source: "Manual",  bbb: "Missing",  scorecard: "Missing",  squads: "Complete", status: "Completed" },
];

export const mergeQueueData = [
  { id: "MQ-001", manual: { name: "Yashasvi Jaiswal", id: "M-01456", nat: "IND", role: "Batsman" }, cricviz: { name: "Y Jaiswal", id: "CV-89312", nat: "IND", role: "Batsman" }, score: 96, status: "Pending" },
  { id: "MQ-002", manual: { name: "Tilak Varma", id: "M-06234", nat: "IND", role: "All-rounder" }, cricviz: { name: "Tilak V", id: "CV-91245", nat: "IND", role: "All-rounder" }, score: 91, status: "Pending" },
  { id: "MQ-003", manual: { name: "Rinku Singh", id: "M-06890", nat: "IND", role: "Batsman" }, cricviz: { name: "R Singh (KKR)", id: "CV-88234", nat: "IND", role: "Batsman" }, score: 87, status: "Pending" },
  { id: "MQ-004", manual: { name: "Arshdeep Singh", id: "M-05567", nat: "IND", role: "Bowler" }, cricviz: { name: "Arshdeep S", id: "CV-76312", nat: "IND", role: "Bowler" }, score: 94, status: "Approved" },
  { id: "MQ-005", manual: { name: "Kuldeep Yadav", id: "M-04312", nat: "IND", role: "Bowler" }, cricviz: { name: "Kuldeep Y", id: "CV-55201", nat: "IND", role: "Bowler" }, score: 89, status: "Rejected" },
  { id: "MQ-006", manual: { name: "Suryakumar Yadav", id: "M-03901", nat: "IND", role: "Batsman" }, cricviz: { name: "SKY Yadav", id: "CV-67890", nat: "IND", role: "Batsman" }, score: 98, status: "Pending" },
];

export const bbbData = [
  { id: "BBB-001", match: "MI vs CSK", date: "2024-05-12", size: "312 MB", duration: "3h 24m", status: "Uploaded", uploadedBy: "Deepak Raj", uploadedAt: "2024-05-13 09:14" },
  { id: "BBB-002", match: "RCB vs KKR", date: "2024-05-10", size: "—", duration: "—", status: "Missing", uploadedBy: "—", uploadedAt: "—" },
  { id: "BBB-003", match: "SRH vs PBKS", date: "2024-05-09", size: "298 MB", duration: "3h 10m", status: "Uploaded", uploadedBy: "Arjun Singh", uploadedAt: "2024-05-10 11:02" },
  { id: "BBB-004", match: "GT vs RR", date: "2024-05-08", size: "—", duration: "—", status: "Missing", uploadedBy: "—", uploadedAt: "—" },
  { id: "BBB-005", match: "IND vs ENG SF", date: "2024-06-27", size: "341 MB", duration: "3h 47m", status: "Uploaded", uploadedBy: "Rahul Kumar", uploadedAt: "2024-06-28 08:30" },
];

export const scorecardsData = [
  { id: "SC-4821", match: "MI vs CSK", date: "2024-05-12", status: "Complete", version: "v2", source: "CricViz", lastEdited: "2024-05-14" },
  { id: "SC-4820", match: "RCB vs KKR", date: "2024-05-10", status: "Partial", version: "v1", source: "Manual", lastEdited: "2024-05-11" },
  { id: "SC-4819", match: "SRH vs PBKS", date: "2024-05-09", status: "Complete", version: "v1", source: "CricViz", lastEdited: "2024-05-10" },
  { id: "SC-4818", match: "GT vs RR", date: "2024-05-08", status: "Missing", version: "—", source: "—", lastEdited: "—" },
  { id: "SC-4816", match: "IND vs ENG SF", date: "2024-06-27", status: "Complete", version: "v3", source: "CricViz", lastEdited: "2024-06-28" },
];

export const usersData: UserRow[] = [
  { id: 1, name: "Admin User", email: "admin@rcb.com", role: "Super Admin", status: "Active", lastLogin: "Today, 9:14 AM", joined: "2023-01-01" },
  { id: 2, name: "Arjun Singh", email: "arjun.s@rcb.com", role: "Scout Manager", status: "Active", lastLogin: "Today, 8:45 AM", joined: "2023-03-15" },
  { id: 3, name: "Priya Mehta", email: "priya.m@rcb.com", role: "Admin", status: "Active", lastLogin: "Yesterday", joined: "2023-02-20" },
  { id: 4, name: "Rahul Kumar", email: "rahul.k@rcb.com", role: "Data Manager", status: "Active", lastLogin: "Today, 7:30 AM", joined: "2023-05-10" },
  { id: 5, name: "Deepak Raj", email: "deepak.r@rcb.com", role: "Operations", status: "Active", lastLogin: "2h ago", joined: "2023-07-22" },
  { id: 6, name: "Sneha Patel", email: "sneha.p@rcb.com", role: "Analyst", status: "Active", lastLogin: "Yesterday", joined: "2024-01-08" },
  { id: 7, name: "Vikram Nair", email: "vikram.n@rcb.com", role: "Scout", status: "Inactive", lastLogin: "3 days ago", joined: "2023-11-15" },
  { id: 8, name: "Ananya Iyer", email: "ananya.i@rcb.com", role: "Viewer", status: "Active", lastLogin: "Today, 10:02 AM", joined: "2024-03-01" },
];

export const playerOptions = [
  { id: "M-00891", name: "Virat Kohli" },
  { id: "M-01023", name: "Rohit Sharma" },
  { id: "M-01456", name: "Yashasvi Jaiswal" },
  { id: "M-02341", name: "Jasprit Bumrah" },
  { id: "M-02567", name: "Mohammed Shami" },
  { id: "M-03012", name: "Ravindra Jadeja" },
  { id: "M-03789", name: "Rishabh Pant" },
  { id: "M-04123", name: "Hardik Pandya" },
  { id: "M-04567", name: "KL Rahul" },
  { id: "M-05001", name: "Shubman Gill" },
];
