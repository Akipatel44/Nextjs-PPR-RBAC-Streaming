export type Campaign = {
  id: string;
  name: string;
  ownerClientId: string;
};

export const DEMO_CAMPAIGNS: Campaign[] = [
  { id: "cmp_a", name: "Spring Sale", ownerClientId: "A" },
  { id: "cmp_b", name: "Product Launch", ownerClientId: "B" },
  { id: "cmp_c", name: "Retention Push", ownerClientId: "C" },
];

export function getCampaignById(campaignId: string) {
  return DEMO_CAMPAIGNS.find((c) => c.id === campaignId) ?? null;
}
