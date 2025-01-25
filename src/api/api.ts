export async function getLeaderboardPublicAll() {
  const data = await fetch('https://botfightwebserver.onrender.com/api/v1/public/leaderboard/all')
  const leaderboard = await data.json()
  console.log(leaderboard)
  return leaderboard
}