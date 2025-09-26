"use client";

import { useState, useEffect } from "react";
import type { Recipe } from "@/lib/types";
import { useAuth } from "@/hooks/use-auth";
import { onSnapshot, collection, query, orderBy } from "firebase/firestore";
import { db } from "@/lib/firebase/config";

import { Header } from "./Header";
import { RecipeList } from "./RecipeList";
import { MealPlan } from "./MealPlan";
import { RecipeDetailDialog } from "./RecipeDetailDialog";
import { Skeleton } from "@/components/ui/skeleton";
import { UtensilsCrossed } from "lucide-react";

export function MealwiseDashboard() {
  const { user, loading: authLoading } = useAuth();
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [isDetailOpen, setDetailOpen] = useState(false);

  useEffect(() => {
    if (user) {
      const recipesCollection = collection(db, `users/${user.uid}/recipes`);
      const q = query(recipesCollection, orderBy("createdAt", "desc"));
      
      const unsubscribe = onSnapshot(q, (snapshot) => {
        const recipesData = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        } as Recipe));
        setRecipes(recipesData);
        setLoading(false);
      });

      return () => unsubscribe();
    } else if (!authLoading) {
      setLoading(false);
    }
  }, [user, authLoading]);

  const handleSelectRecipe = (recipe: Recipe) => {
    setSelectedRecipe(recipe);
    setDetailOpen(true);
  };

  if (authLoading) {
    return <DashboardSkeleton />;
  }
  
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
          <div className="lg:col-span-1 xl:col-span-1">
            <h2 className="text-2xl font-bold mb-4 text-foreground/90">Meal Plan</h2>
            <MealPlan recipes={recipes} onSelectRecipe={handleSelectRecipe} isLoading={loading} />
          </div>
          <div className="lg:col-span-1 xl:col-span-2">
            <h2 className="text-2xl font-bold mb-4 text-foreground/90">My Recipes</h2>
            <RecipeList recipes={recipes} onSelectRecipe={handleSelectRecipe} isLoading={loading} />
          </div>
        </div>
      </main>
      
      {selectedRecipe && (
        <RecipeDetailDialog 
          recipe={selectedRecipe}
          isOpen={isDetailOpen}
          onOpenChange={(open) => {
            if (!open) {
              setSelectedRecipe(null);
            }
            setDetailOpen(open);
          }}
        />
      )}
    </div>
  );
}

const DashboardSkeleton = () => (
  <div className="p-4 md:p-6 lg:p-8">
     <header className="flex items-center justify-between p-4 border-b">
      <div className="flex items-center gap-2">
          <UtensilsCrossed className="h-8 w-8 text-primary" />
          <h1 className="text-2xl font-bold text-foreground">MealWise</h1>
      </div>
      <Skeleton className="h-10 w-36" />
    </header>
    <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 mt-8">
      <div className="lg:col-span-1 xl:col-span-1 space-y-4">
        <Skeleton className="h-8 w-48" />
        <div className="space-y-2">
          {[...Array(7)].map((_, i) => <Skeleton key={i} className="h-16 w-full" />)}
        </div>
      </div>
      <div className="lg:col-span-1 xl:col-span-2 space-y-4">
        <Skeleton className="h-8 w-48" />
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => <Skeleton key={i} className="h-28 w-full" />)}
        </div>
      </div>
    </div>
  </div>
);
