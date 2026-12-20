# Saved Sections

Temporarily removed from the homepage (`src/App.jsx`) for later use.

## `ProblemSolutionStage.backup.jsx`
The full "THE PROBLEM / THE SOLUTION" talking-characters scroll stage (also still kept in `src/components/ProblemSolutionStage.jsx`).

### To restore on the homepage
1. Add the import back to `src/App.jsx`:
   ```jsx
   import ProblemSolutionStage from './components/ProblemSolutionStage';
   ```
2. Render it inside `<main>` above `<Courses />`:
   ```jsx
   <main>
     <ProblemSolutionStage />
     <Courses
       ...
     />
   </main>
   ```
