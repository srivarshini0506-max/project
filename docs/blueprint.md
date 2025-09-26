# **App Name**: MealWise

## Core Features:

- User Authentication: Authenticate user via Firebase Auth (anonymous or custom token). Use unique userId for all Firestore operations.
- Recipe Management: Create, read, update, and delete recipes in Firestore. Each recipe includes name, ingredients, and instructions.
- Meal Planning: Assign recipes to specific days of the week, stored as assignedDates in Firestore documents.
- Recipe List Display: Display user's saved recipes in a scrollable list format.
- Meal Plan Display: Show the meal plan for the week, with assigned recipes for each day.
- Recipe Detail View: Modal view to show recipe details and allow assignment/removal from the meal plan.

## Style Guidelines:

- Primary color: Light purple (#A855F7) to evoke a sense of creativity and sophistication in meal planning.
- Background color: Very light purple (#F5F3FF), a desaturated tint of the primary color, creating a calm backdrop.
- Accent color: Soft blue (#60A5FA), analogous to purple, providing a contrasting color for interactive elements and highlights.
- Body and headline font: 'PT Sans' (sans-serif) for a clean and modern readability.
- Use minimalist icons from Tabler Icons or similar for visual cues (add, delete, view details, etc.).
- Responsive layout with clear sections for the recipe list and meal plan. Use Tailwind CSS grid and flexbox utilities.
- Subtle transitions and hover effects using Tailwind CSS transition utilities.