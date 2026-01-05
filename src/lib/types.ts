export type InventoryItem = {
  id: string;
  name: string;
  description: string;
  quantity: number;
  lastUpdated: string; // ISO string
};

export type Anomaly = {
  itemId: string;
  explanation: string;
  severity: "low" | "medium" | "high";
};
