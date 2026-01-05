'use server';

import { detectInventoryAnomaly } from '@/ai/flows/inventory-anomaly-detection';
import type { InventoryItem } from '@/lib/types';
import type { InventoryAnomalyDetectionOutput } from '@/ai/flows/inventory-anomaly-detection';

export async function checkInventoryAnomalies(
  items: InventoryItem[]
): Promise<InventoryAnomalyDetectionOutput> {
  const inventoryData = items.map(item => ({
    itemId: item.id,
    itemName: item.name,
    quantity: item.quantity,
    timestamp: item.lastUpdated,
  }));
  
  try {
    const result = await detectInventoryAnomaly({ inventoryData });
    return result;
  } catch (error) {
    console.error('Error detecting inventory anomalies:', error);
    return { anomalies: [] };
  }
}
