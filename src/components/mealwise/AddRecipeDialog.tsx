"use client";

import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import { useAuth } from '@/hooks/use-auth';
import { useToast } from '@/hooks/use-toast';

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

const recipeSchema = z.object({
  name: z.string().min(3, "Recipe name must be at least 3 characters long."),
  ingredients: z.string().min(1, "Please add at least one ingredient."),
  instructions: z.string().min(1, "Please add at least one instruction step."),
});

type RecipeFormData = z.infer<typeof recipeSchema>;

interface AddRecipeDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

export function AddRecipeDialog({ isOpen, onOpenChange }: AddRecipeDialogProps) {
  const { user } = useAuth();
  const { toast } = useToast();
  const { register, handleSubmit, control, formState: { errors, isSubmitting }, reset } = useForm<RecipeFormData>({
    resolver: zodResolver(recipeSchema),
  });

  const onSubmit = async (data: RecipeFormData) => {
    if (!user) {
      toast({ title: "Error", description: "You must be logged in to add a recipe.", variant: "destructive" });
      return;
    }

    try {
      const recipesCollection = collection(db, `users/${user.uid}/recipes`);
      await addDoc(recipesCollection, {
        name: data.name,
        ingredients: data.ingredients.split('\n').filter(line => line.trim() !== ''),
        instructions: data.instructions.split('\n').filter(line => line.trim() !== ''),
        assignedDates: [],
        createdAt: serverTimestamp(),
      });
      toast({ title: "Success!", description: "Recipe added successfully." });
      reset();
      onOpenChange(false);
    } catch (error) {
      console.error("Error adding document: ", error);
      toast({ title: "Error", description: "Failed to add recipe. Please try again.", variant: "destructive" });
    }
  };
  
  const handleOpenChange = (open: boolean) => {
    if (!open) {
      reset();
    }
    onOpenChange(open);
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[425px] md:sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Add a New Recipe</DialogTitle>
          <DialogDescription>Fill in the details below to save a new recipe to your collection.</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">
              Name
            </Label>
            <div className="col-span-3">
              <Input id="name" {...register('name')} className="w-full" />
              {errors.name && <p className="text-destructive text-sm mt-1">{errors.name.message}</p>}
            </div>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="ingredients" className="text-right">
              Ingredients
            </Label>
            <div className="col-span-3">
              <Textarea id="ingredients" {...register('ingredients')} placeholder="One ingredient per line..." className="w-full min-h-[120px]" />
              {errors.ingredients && <p className="text-destructive text-sm mt-1">{errors.ingredients.message}</p>}
            </div>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="instructions" className="text-right">
              Instructions
            </Label>
            <div className="col-span-3">
              <Textarea id="instructions" {...register('instructions')} placeholder="One instruction step per line..." className="w-full min-h-[150px]" />
              {errors.instructions && <p className="text-destructive text-sm mt-1">{errors.instructions.message}</p>}
            </div>
          </div>
          <DialogFooter>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Saving...' : 'Save Recipe'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
