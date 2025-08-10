# Reflection Document

## How I Implemented React and TypeScript Features

I built a simple task management dashboard using **React** for the component-based UI structure and **TypeScript** for strong typing and better maintainability.  
I created separate components for each major feature:
- **TaskForm** for adding new tasks
- **TaskList** and **TaskItem** for displaying tasks
- **TaskFilter** for filtering and sorting
- **Dashboard** to tie everything together

I used **TypeScript interfaces** to define the shape of task objects and filter options, which ensured consistent props and state across components. This reduced runtime errors and made it easier to understand the data flow.  
Utility functions for task creation, storage, and filtering were placed in a dedicated `taskUtils.ts` file to keep logic separate from UI.

## Challenges I Encountered and How I Overcame Them

1. **State Management Across Components**  
   Initially, it was tricky to manage task state across multiple components without creating deeply nested props. I solved this by centralizing task state in the `Dashboard` component and passing only necessary handlers and data to children.

2. **LocalStorage Persistence**  
   I wanted tasks to persist between page reloads. At first, loading from localStorage caused errors when parsing invalid JSON. I fixed this by wrapping the parsing logic in a `try/catch` block and falling back to an empty array if parsing failed.

3. **Filtering and Sorting**  
   Handling multiple filters together was challenging. I overcame this by writing a single `filterAndSort` utility function that handles all filter conditions and sorts based on user selection.

4. **Form Validation**  
   I needed a simple way to ensure the task title wasn’t empty before adding a task. I solved this by using a controlled form and disabling the submit button when the input was empty.

## My Approach to Component Composition and State Management

I used a **top-down approach** for state management:
- All task data and filter settings live in the `Dashboard` component.
- Child components (`TaskForm`, `TaskFilter`, `TaskList`) receive props and event handlers from `Dashboard`.
- This kept data flow predictable and unidirectional.

I separated UI and logic wherever possible:
- **UI components** only display data and call provided event handlers.
- **Utility functions** handle logic for creating, filtering, sorting, and saving tasks.

This approach made the app easier to maintain, test, and extend, while keeping the code beginner-friendly and readable.
