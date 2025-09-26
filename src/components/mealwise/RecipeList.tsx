"use client";

import type { Recipe } from "@/lib/types";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Utensils } from "lucide-react";

interface RecipeListProps {
  recipes: Recipe[];
  onSelectRecipe: (recipe: Recipe) => void;
  isLoading: boolean;
}

export function RecipeList({ recipes, onSelectRecipe, isLoading }: RecipeListProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4">
        {[...Array(6)].map((_, i) => (
            <Skeleton key={i} className="h-28 w-full" />
        ))}
      </div>
    );
  }

  if (recipes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center text-center p-8 border-2 border-dashed rounded-lg h-64">
        <Utensils className="h-12 w-12 text-muted-foreground mb-4" />
        <h3 className="text-xl font-semibold">No Recipes Yet</h3>
        <p className="text-muted-foreground">Click "Add New Recipe" to get started!</p>
      </div>
    );
  }

  return (
    <ScrollArea className="h-[calc(100vh-200px)]">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4 pr-4">
        {recipes.map((recipe) => (
          <Card 
            key={recipe.id}
            className="cursor-pointer hover:shadow-md transition-shadow hover:border-primary"
            onClick={() => onSelectRecipe(recipe)}
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && onSelectRecipe(recipe)}
          >
            <CardHeader>
              <CardTitle className="truncate">{recipe.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                {recipe.ingredients.length} ingredients
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </ScrollArea>
  );
}
