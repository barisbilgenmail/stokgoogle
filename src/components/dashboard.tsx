'use client';

import { useState, useMemo, useTransition } from 'react';
import type { InventoryItem, Anomaly } from '@/lib/types';
import { InventoryTable } from '@/components/inventory-table';
import { AddItemDialog } from '@/components/add-item-dialog';
import { AnomalyDialog } from '@/components/anomaly-dialog';
import { Header } from '@/components/header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Plus, AlertTriangle } from 'lucide-react';
import { checkInventoryAnomalies } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';

interface DashboardProps {
  initialItems: InventoryItem[];
}

export default function Dashboard({ initialItems }: DashboardProps) {
  const [items, setItems] = useState<InventoryItem[]>(initialItems);
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddItemDialogOpen, setAddItemDialogOpen] = useState(false);
  const [isAnomalyDialogOpen, setAnomalyDialogOpen] = useState(false);
  const [anomalies, setAnomalies] = useState<Anomaly[]>([]);
  const [isChecking, startChecking] = useTransition();
  const { toast } = useToast();

  const handleAddItem = (newItem: Omit<InventoryItem, 'id' | 'lastUpdated'>) => {
    const item: InventoryItem = {
      ...newItem,
      id: `item-${Date.now()}`,
      lastUpdated: new Date().toISOString(),
    };
    setItems(prevItems => [item, ...prevItems]);
  };

  const handleUpdateQuantity = (itemId: string, newQuantity: number) => {
    setItems(prevItems =>
      prevItems.map(item =>
        item.id === itemId
          ? { ...item, quantity: newQuantity, lastUpdated: new Date().toISOString() }
          : item
      )
    );
  };

  const handleCheckAnomalies = () => {
    setAnomalyDialogOpen(true);
    startChecking(async () => {
      const result = await checkInventoryAnomalies(items);
      if (result && result.anomalies.length > 0) {
        setAnomalies(result.anomalies);
      } else {
        setAnomalies([]);
        if(!isAnomalyDialogOpen){ // if dialog is closed by user while checking
            toast({
                title: "No anomalies found",
                description: "Your inventory levels appear to be stable.",
            })
        }
      }
    });
  };

  const filteredItems = useMemo(() => {
    if (!searchTerm) return items;
    return items.filter(item =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [items, searchTerm]);

  return (
    <div className="flex flex-col h-full">
      <Header />
      <main className="flex-1 container mx-auto p-4 md:p-6 lg:p-8">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="relative w-full sm:max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search inventory..."
                className="pl-10"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex gap-2 sm:ml-auto w-full sm:w-auto">
              <Button onClick={handleCheckAnomalies} variant="outline" disabled={isChecking} className="flex-1 sm:flex-none">
                <AlertTriangle className="mr-2 h-4 w-4" />
                {isChecking ? 'Checking...' : 'Check Anomalies'}
              </Button>
              <Button onClick={() => setAddItemDialogOpen(true)} className="flex-1 sm:flex-none bg-accent hover:bg-accent/90">
                <Plus className="mr-2 h-4 w-4" />
                Add Item
              </Button>
            </div>
          </div>
          <InventoryTable items={filteredItems} onUpdateQuantity={handleUpdateQuantity} />
        </div>
      </main>

      <AddItemDialog
        isOpen={isAddItemDialogOpen}
        onOpenChange={setAddItemDialogOpen}
        onAddItem={handleAddItem}
      />
      <AnomalyDialog
        isOpen={isAnomalyDialogOpen}
        onOpenChange={setAnomalyDialogOpen}
        anomalies={anomalies}
        isChecking={isChecking}
      />
    </div>
  );
}
