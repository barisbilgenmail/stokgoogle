import type { InventoryItem } from './types';

export const initialInventory: InventoryItem[] = [
  {
    id: 'item-001',
    name: 'Wireless Mouse',
    description: 'Ergonomic wireless mouse with a long-lasting battery.',
    quantity: 50,
    lastUpdated: new Date('2023-10-01T10:00:00Z').toISOString(),
  },
  {
    id: 'item-002',
    name: 'Mechanical Keyboard',
    description: 'RGB backlit mechanical keyboard with blue switches.',
    quantity: 30,
    lastUpdated: new Date('2023-10-01T10:05:00Z').toISOString(),
  },
  {
    id: 'item-003',
    name: 'USB-C Hub',
    description: '7-in-1 USB-C hub with HDMI, SD card reader, and USB 3.0 ports.',
    quantity: 75,
    lastUpdated: new Date('2023-10-02T11:30:00Z').toISOString(),
  },
  {
    id: 'item-004',
    name: '4K Webcam',
    description: 'High-definition 4K webcam with built-in microphone.',
    quantity: 8,
    lastUpdated: new Date('2023-10-03T14:00:00Z').toISOString(),
  },
  {
    id: 'item-005',
    name: 'Laptop Stand',
    description: 'Adjustable aluminum laptop stand for improved ergonomics.',
    quantity: 120,
    lastUpdated: new Date('2023-10-03T15:10:00Z').toISOString(),
  },
  {
    id: 'item-006',
    name: 'Noise-Cancelling Headphones',
    description: 'Over-ear headphones with active noise cancellation.',
    quantity: 45,
    lastUpdated: new Date('2023-10-04T09:00:00Z').toISOString(),
  },
  {
    id: 'item-007',
    name: '27-inch Monitor',
    description: 'QHD 27-inch IPS monitor with 144Hz refresh rate.',
    quantity: 25,
    lastUpdated: new Date('2023-10-04T09:20:00Z').toISOString(),
  },
  {
    id: 'item-008',
    name: 'Standing Desk Converter',
    description: 'Sit-stand desk converter for a healthier workspace.',
    quantity: 15,
    lastUpdated: new Date('2023-10-05T16:00:00Z').toISOString(),
  },
];
