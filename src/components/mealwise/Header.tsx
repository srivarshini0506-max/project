"use client";

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { PlusCircle, UtensilsCrossed } from 'lucide-react';
import { AddRecipeDialog } from './AddRecipeDialog';

export function Header() {
  const [isAddOpen, setAddOpen] = useState(false);

  return (
    <header className="flex items-center justify-between p-4 border-b sticky top-0 bg-background/80 backdrop-blur-sm z-10">
      <div className="flex items-center gap-2">
          <UtensilsCrossed className="h-8 w-8 text-primary" />
          <h1 className="text-2xl font-bold text-foreground">MealWise</h1>
      </div>
      <Button onClick={() => setAddOpen(true)}>
        <PlusCircle className="mr-2 h-4 w-4" />
        Add New Recipe
      </Button>
      <AddRecipeDialog isOpen={isAddOpen} onOpenChange={setAddOpen} />
    </header>
  );
}
