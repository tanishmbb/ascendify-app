import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { username } = await req.json();

    if (!username) {
      return NextResponse.json({ error: "Username is required" }, { status: 400 });
    }

    // Fetch user profile
    const userRes = await fetch(`https://api.github.com/users/${username}`);
    if (!userRes.ok) {
      if (userRes.status === 404) return NextResponse.json({ error: "User not found" }, { status: 404 });
      throw new Error("Failed to fetch user");
    }
    const userData = await userRes.json();

    // Fetch repos
    const reposRes = await fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=pushed`);
    const reposData = reposRes.ok ? await reposRes.json() : [];

    // Calculate mock XP based on GitHub data
    const publicRepos = userData.public_repos || 0;
    const followers = userData.followers || 0;
    
    // Simulate commit activity XP
    const repoStars = reposData.reduce((acc: number, repo: any) => acc + (repo.stargazers_count || 0), 0);
    const languages = new Set(reposData.filter((r: any) => r.language).map((r: any) => r.language));
    
    // XP Formula (simplified for prototype)
    const baseXP = 500;
    const repoXP = publicRepos * 100;
    const starXP = repoStars * 50;
    const languageXP = languages.size * 200;
    const totalXP = baseXP + repoXP + starXP + languageXP;

    // Determine mock domain and tier based on XP
    let tier = "Explorer";
    let rank = "Top 40%";
    if (totalXP > 5000) { tier = "Grandmaster"; rank = "Top 5%"; }
    else if (totalXP > 3000) { tier = "Trailblazer"; rank = "Top 10%"; }
    else if (totalXP > 1500) { tier = "Architect"; rank = "Top 20%"; }

    const profileCard = {
      username: userData.login,
      name: userData.name || userData.login,
      avatar: userData.avatar_url,
      totalXP,
      tier,
      rank,
      stats: {
        repos: publicRepos,
        stars: repoStars,
        languages: Array.from(languages).slice(0, 3)
      }
    };

    return NextResponse.json(profileCard);
  } catch (error) {
    console.error("GitHub API error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
