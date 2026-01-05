'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { MoreHorizontal, Minus, Plus } from 'lucide-react';
import type { InventoryItem } from '@/lib/types';
import { Label } from './ui/label';

interface InventoryTableActionsProps {
  item: InventoryItem;
  onUpdateQuantity: (itemId: string, newQuantity: number) => void;
}

export function InventoryTableActions({ item, onUpdateQuantity }: InventoryTableActionsProps) {
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [quantity, setQuantity] = useState(item.quantity);

  useEffect(() => {
    if (popoverOpen) {
      setQuantity(item.quantity);
    }
  }, [popoverOpen, item.quantity]);


  const handleSave = () => {
    onUpdateQuantity(item.id, quantity);
    setPopoverOpen(false);
  };

  return (
    <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="h-8 w-8">
          <MoreHorizontal className="h-4 w-4" />
          <span className="sr-only">Update quantity</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-56" align="end">
        <div className="grid gap-4">
          <div className="space-y-2">
            <h4 className="font-medium leading-none">Update Quantity</h4>
            <p className="text-sm text-muted-foreground truncate">{item.name}</p>
          </div>
          <div className="grid gap-2">
            <Label htmlFor={`quantity-${item.id}`}>Quantity</Label>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => setQuantity(q => Math.max(0, q - 1))}>
                <Minus className="h-4 w-4" />
              </Button>
              <Input
                id={`quantity-${item.id}`}
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value, 10) || 0)}
                className="w-full text-center"
              />
              <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => setQuantity(q => q + 1)}>
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <Button onClick={handleSave} size="sm">Save Changes</Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
