"use client";

import { useState } from 'react';
import type { Recipe } from "@/lib/types";
import { doc, updateDoc, deleteDoc, arrayUnion, arrayRemove } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import { useAuth } from '@/hooks/use-auth';
import { useToast } from '@/hooks/use-toast';
import { format, startOfWeek, addDays, parseISO } from 'date-fns';

import { Button } from "@/components/ui/button";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription
} from "@/components/ui/dialog";
import {
    AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
  } from "@/components/ui/alert-dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Trash2, X } from "lucide-react";

interface RecipeDetailDialogProps {
  recipe: Recipe | null;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

export function RecipeDetailDialog({ recipe, isOpen, onOpenChange }: RecipeDetailDialogProps) {
  const { user } = useAuth();
  const { toast } = useToast();
  const [selectedDate, setSelectedDate] = useState<string>('');

  if (!recipe) return null;

  const weekStartsOn = 1; // Monday
  const weekStart = startOfWeek(new Date(), { weekStartsOn });
  const weekDays = Array.from({ length: 7 }).map((_, i) => format(addDays(weekStart, i), "yyyy-MM-dd"));
  
  const handleAssignDate = async () => {
    if (!user || !selectedDate) return;
    try {
      const recipeRef = doc(db, `users/${user.uid}/recipes`, recipe.id);
      await updateDoc(recipeRef, {
        assignedDates: arrayUnion(selectedDate)
      });
      toast({ title: "Success", description: "Recipe assigned to meal plan." });
      setSelectedDate('');
    } catch (error) {
      toast({ title: "Error", description: "Failed to assign recipe.", variant: "destructive" });
    }
  };

  const handleRemoveDate = async (dateToRemove: string) => {
    if (!user) return;
    try {
      const recipeRef = doc(db, `users/${user.uid}/recipes`, recipe.id);
      await updateDoc(recipeRef, {
        assignedDates: arrayRemove(dateToRemove)
      });
      toast({ title: "Success", description: "Recipe removed from meal plan." });
    } catch (error) {
      toast({ title: "Error", description: "Failed to remove recipe.", variant: "destructive" });
    }
  };

  const handleDeleteRecipe = async () => {
    if (!user) return;
    try {
      await deleteDoc(doc(db, `users/${user.uid}/recipes`, recipe.id));
      toast({ title: "Success", description: "Recipe deleted." });
      onOpenChange(false);
    } catch (error) {
      toast({ title: "Error", description: "Failed to delete recipe.", variant: "destructive" });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-xl md:max-w-2xl lg:max-w-3xl h-[80vh]">
        <DialogHeader>
          <DialogTitle className="text-3xl font-bold">{recipe.name}</DialogTitle>
          <DialogDescription>View ingredients, instructions, and manage your meal plan.</DialogDescription>
        </DialogHeader>
        
        <ScrollArea className="flex-1 -mx-6 px-6">
            <div className="grid md:grid-cols-3 gap-6 py-4">
                <div className="md:col-span-1 space-y-4">
                    <h3 className="font-semibold text-lg border-b pb-2">Ingredients</h3>
                    <ul className="list-disc list-inside space-y-1 text-foreground/80">
                    {recipe.ingredients.map((item, index) => <li key={index}>{item}</li>)}
                    </ul>
                </div>
                <div className="md:col-span-2 space-y-4">
                    <h3 className="font-semibold text-lg border-b pb-2">Instructions</h3>
                    <ol className="list-decimal list-inside space-y-2 text-foreground/80">
                    {recipe.instructions.map((item, index) => <li key={index}>{item}</li>)}
                    </ol>
                </div>
            </div>
            
            <div className="space-y-4 pt-4 border-t">
              <h3 className="font-semibold text-lg">Meal Plan</h3>
              <div className="flex items-center gap-2">
                <Select value={selectedDate} onValueChange={setSelectedDate}>
                    <SelectTrigger className="w-[280px]">
                    <SelectValue placeholder="Assign to a day this week..." />
                    </SelectTrigger>
                    <SelectContent>
                    {weekDays.map(day => (
                        <SelectItem key={day} value={day}>{format(parseISO(day), "EEEE, MMM d")}</SelectItem>
                    ))}
                    </SelectContent>
                </Select>
                <Button onClick={handleAssignDate} disabled={!selectedDate}>Assign</Button>
              </div>

              {recipe.assignedDates.length > 0 && (
                <div>
                  <h4 className="font-medium mb-2">Assigned Dates:</h4>
                  <div className="flex flex-wrap gap-2">
                    {recipe.assignedDates.sort().map(date => (
                      <Badge key={date} variant="secondary" className="pl-3 pr-1">
                        {format(parseISO(date), "eee, MMM d")}
                        <button onClick={() => handleRemoveDate(date)} className="ml-1 p-0.5 rounded-full hover:bg-destructive/20 text-destructive">
                          <X className="h-3 w-3"/>
                        </button>
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
        </ScrollArea>

        <DialogFooter className="pt-4 border-t">
            <AlertDialog>
                <AlertDialogTrigger asChild>
                    <Button variant="destructive">
                        <Trash2 className="mr-2 h-4 w-4"/>
                        Delete Recipe
                    </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                    <AlertDialogHeader>
                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                        This will permanently delete the recipe "{recipe.name}". This action cannot be undone.
                    </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={handleDeleteRecipe}>Delete</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
