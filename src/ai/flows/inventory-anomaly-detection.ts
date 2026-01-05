'use server';

/**
 * @fileOverview An inventory anomaly detection AI agent.
 *
 * - detectInventoryAnomaly - A function that detects anomalies in inventory data.
 * - InventoryAnomalyDetectionInput - The input type for the detectInventoryAnomaly function.
 * - InventoryAnomalyDetectionOutput - The return type for the detectInventoryAnomaly function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const InventoryDataSchema = z.object({
  itemId: z.string().describe('Unique identifier for the inventory item.'),
  itemName: z.string().describe('Name of the inventory item.'),
  quantity: z.number().describe('Current quantity of the item in stock.'),
  timestamp: z.string().describe('Timestamp of the inventory level record (ISO format).'),
});

const InventoryAnomalyDetectionInputSchema = z.object({
  inventoryData: z
    .array(InventoryDataSchema)
    .describe('Historical inventory data for anomaly detection.'),
});
export type InventoryAnomalyDetectionInput = z.infer<
  typeof InventoryAnomalyDetectionInputSchema
>;

const AnomalyExplanationSchema = z.object({
  itemId: z.string().describe('The item ID of the anomaly.'),
  explanation: z.string().describe('Explanation of the anomaly detected.'),
  severity: z
    .enum(['low', 'medium', 'high'])
    .describe('Severity of the anomaly.'),
});

const InventoryAnomalyDetectionOutputSchema = z.object({
  anomalies: z
    .array(AnomalyExplanationSchema)
    .describe('List of anomalies detected in the inventory data.'),
});
export type InventoryAnomalyDetectionOutput = z.infer<
  typeof InventoryAnomalyDetectionOutputSchema
>;

export async function detectInventoryAnomaly(
  input: InventoryAnomalyDetectionInput
): Promise<InventoryAnomalyDetectionOutput> {
  return detectInventoryAnomalyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'inventoryAnomalyDetectionPrompt',
  input: {schema: InventoryAnomalyDetectionInputSchema},
  output: {schema: InventoryAnomalyDetectionOutputSchema},
  prompt: `You are an expert inventory analyst. Analyze the provided inventory data to detect any unusual or unexpected changes in stock levels.

    Provide an explanation for each anomaly detected, including potential causes such as theft, errors, or unexpected demand spikes.
    The severity of the anomaly should be determined by how much the quantity deviates from the norm, the size of the quantity change and the recency of the event.

    Inventory Data:
    {{#each inventoryData}}
    - Item ID: {{itemId}}, Item Name: {{itemName}}, Quantity: {{quantity}}, Timestamp: {{timestamp}}
    {{/each}}`,
});

const detectInventoryAnomalyFlow = ai.defineFlow(
  {
    name: 'detectInventoryAnomalyFlow',
    inputSchema: InventoryAnomalyDetectionInputSchema,
    outputSchema: InventoryAnomalyDetectionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
