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

// This type will be used for creating new items, where the id is not yet known.
export type NewInventoryItem = Omit<InventoryItem, 'id' | 'lastUpdated'>;
