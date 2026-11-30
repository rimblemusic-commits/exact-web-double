export function calculatePotential(clients: number, rewardPerClient: number) {
  const safeClients = Number.isFinite(clients) ? Math.max(0, clients) : 0;
  const safeReward = Number.isFinite(rewardPerClient) ? Math.max(0, rewardPerClient) : 0;
  return Math.round(safeClients * safeReward);
}

export function clientsForGoal(goal: number, rewardPerClient: number) {
  const safeGoal = Number.isFinite(goal) ? Math.max(0, goal) : 0;
  const safeReward = Number.isFinite(rewardPerClient) ? Math.max(0, rewardPerClient) : 0;
  if (safeGoal === 0) return 0;
  if (safeReward === 0) return null;
  return Math.ceil(safeGoal / safeReward);
}

export function formatRubles(value: number) {
  return `${Math.round(value).toLocaleString("ru-RU")} ₽`;
}

export function sumSelectedOffers(offers: ReadonlyArray<{ id: string; reward: number }>, selected: ReadonlySet<string>) {
  return offers.reduce((sum, offer) => (selected.has(offer.id) ? sum + offer.reward : sum), 0);
}
