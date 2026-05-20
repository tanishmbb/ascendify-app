export const currentUser = {
  id: "u1",
  name: "Arjun Reddy",
  avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Arjun",
  gpa: 6.8,
  year: "3rd Year",
  branch: "Computer Science",
  tier: "Trailblazer",
  velocityScore: 18,
  totalXp: 14500,
  domains: [
    { name: "Logic & DS", rank: "Top 3%", xp: 8500 },
    { name: "Technical Dev", rank: "Top 12%", xp: 4200 },
    { name: "Soft Skills", rank: "Top 40%", xp: 1800 },
  ],
  radarData: [
    { subject: "Logic & DS", A: 95, fullMark: 100 },
    { subject: "Technical Dev", A: 85, fullMark: 100 },
    { subject: "System Arch", A: 60, fullMark: 100 },
    { subject: "Volunteering", A: 40, fullMark: 100 },
    { subject: "Soft Skills", A: 65, fullMark: 100 },
    { subject: "UI/UX", A: 30, fullMark: 100 },
  ],
  activityFeed: [
    {
      id: 1,
      type: "leetcode",
      title: "Solved 'Median of Two Sorted Arrays'",
      xp: "+150 XP",
      time: "2 hours ago",
      verified: true
    },
    {
      id: 2,
      type: "github",
      title: "Merged PR in campus-event-manager",
      xp: "+300 XP",
      time: "1 day ago",
      verified: true
    },
    {
      id: 3,
      type: "event",
      title: "Attended 'System Design 101' Workshop",
      xp: "+50 XP",
      time: "2 days ago",
      verified: true
    }
  ]
};

export const campusFeed = [
  {
    id: 1,
    user: "Rahul",
    action: "just solved a LeetCode Hard",
    domain: "Logic & DS",
    time: "5m ago"
  },
  {
    id: 2,
    user: "Priya's",
    action: "Django project got 3 endorsements",
    domain: "Technical Dev",
    time: "12m ago"
  },
  {
    id: 3,
    user: "The Top 5%",
    action: "in Frontend grew by 2 students today",
    domain: "System",
    time: "1h ago"
  },
  {
    id: 4,
    user: "Karthik",
    action: "completed a 30-day coding streak",
    domain: "Consistency",
    time: "2h ago"
  }
];

export const leaderboardData = {
  "Logic & DS": [
    { rank: 1, name: "Sneha Rao", xp: 18500, tier: "Grandmaster", trend: "up" },
    { rank: 2, name: "Arjun Reddy", xp: 14500, tier: "Trailblazer", trend: "up" },
    { rank: 3, name: "Vikram S", xp: 14200, tier: "Trailblazer", trend: "down" },
    { rank: 89, name: "Ananya P", xp: 4100, tier: "Explorer", trend: "up" },
  ],
  "Soft Skills": [
    { rank: 1, name: "Rohan M", xp: 12000, tier: "Social Catalyst", trend: "up" },
    { rank: 2, name: "Neha K", xp: 11500, tier: "Social Catalyst", trend: "up" },
    { rank: 3, name: "Anish T", xp: 10800, tier: "Leader", trend: "up" },
    { rank: 4, name: "Ananya P", xp: 10500, tier: "Leader", trend: "up" },
  ]
};

export const adminStats = {
  totalStudents: 4200,
  placementReady: 380,
  weakDomain: "Soft Skills",
  weakDomainStat: "68%",
  heatmapData: [
    { name: "Logic & DS", strong: 30, average: 50, weak: 20 },
    { name: "Frontend", strong: 20, average: 40, weak: 40 },
    { name: "Backend", strong: 15, average: 35, weak: 50 },
    { name: "Soft Skills", strong: 10, average: 22, weak: 68 },
    { name: "UI/UX", strong: 5, average: 25, weak: 70 },
  ]
};
