"use client";

import type { Recipe } from "@/lib/types";
import { startOfWeek, addDays, format, isSameDay } from "date-fns";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ScrollArea } from "@/components/ui/scroll-area";
import { CalendarDays } from "lucide-react";

interface MealPlanProps {
  recipes: Recipe[];
  onSelectRecipe: (recipe: Recipe) => void;
  isLoading: boolean;
}

export function MealPlan({ recipes, onSelectRecipe, isLoading }: MealPlanProps) {
  const weekStartsOn = 1; // Monday
  const weekStart = startOfWeek(new Date(), { weekStartsOn });
  const weekDays = Array.from({ length: 7 }).map((_, i) => addDays(weekStart, i));

  if (isLoading) {
    return (
        <div className="space-y-2">
            {[...Array(7)].map((_, i) => <Skeleton key={i} className="h-16 w-full" />)}
        </div>
    );
  }

  return (
    <ScrollArea className="h-[calc(100vh-200px)]">
      <div className="space-y-2 pr-4">
        {weekDays.map((day) => {
          const formattedDay = format(day, "yyyy-MM-dd");
          const assignedRecipes = recipes.filter(r => r.assignedDates.includes(formattedDay));
          const isToday = isSameDay(day, new Date());

          return (
            <Card key={formattedDay} className={`transition-colors ${isToday ? 'border-primary' : ''}`}>
              <CardContent className="p-4 flex items-start gap-4">
                <div className={`text-center w-16 flex-shrink-0 p-2 rounded-md ${isToday ? 'bg-primary text-primary-foreground' : 'bg-secondary'}`}>
                  <p className="font-bold text-lg">{format(day, "eee")}</p>
                  <p className="text-2xl font-bold">{format(day, "d")}</p>
                </div>
                <div className="flex-grow min-w-0">
                  {assignedRecipes.length > 0 ? (
                    <div className="space-y-1">
                      {assignedRecipes.map(recipe => (
                        <button 
                          key={recipe.id}
                          onClick={() => onSelectRecipe(recipe)}
                          className="w-full text-left p-2 rounded-md bg-accent/50 hover:bg-accent transition-colors truncate font-semibold"
                        >
                          {recipe.name}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="flex items-center justify-center h-full text-sm text-muted-foreground">
                      <p>No meals planned.</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </ScrollArea>
  );
}
