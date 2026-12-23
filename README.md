# internship-practice

This repository contains my practice exercises during my Web Developer internship.

## React Basics

Practice exercises while learning React with TypeScript.

### How to run

```bash
cd react-basics
npm install
npm run dev
```

### Exercises

#### 1. React Props

Create a `TaskCard` component using props to display task information. Render 3 task cards inside `TaskBoard`.

**Files:** `TaskCard.tsx`, `TaskBoard.tsx` in `react-basics/src/components`

#### 2. Props Destructuring

**Task:** Refactor `TaskCard` to use destructuring and add a `status` prop with a default value.

**Files:** `TaskCard.tsx`, `TaskBoard.tsx`

#### 3. Props Children

**Task:** Create a reusable `Card` component that wraps any content using `children`.

**Files:** `Card.tsx`, `TaskCard.tsx`, `TaskBoard.tsx`

#### 4. React Events

**Task:** Add two buttons to `TaskCard`. "Xem chi tiết" shows the task details, and "Hoàn thành" shows a done message with the task title.

**Files:** `TaskCard.tsx`

#### 5. React Conditionals

**Task:** Use `useState` and conditional rendering so a task can be marked as done. Tasks of 3 hours or more show an extra label.

**Files:** `TaskCard.tsx`

#### 6. React Lists

**Task:** Store tasks in an array and render them with `map` and a unique `key`.

**Files:** `TaskBoard.tsx`, `TaskCard.tsx`

#### 7. React Forms

**Task:** Create a `TaskForm` with a controlled input, a live preview and a character counter.

**Files:** `TaskForm.tsx`, `TaskBoard.tsx`

#### 8. React Forms Submit

**Task:** Submit the form to add a new task to the list. Empty titles are not allowed.

**Files:** `TaskForm.tsx`, `TaskBoard.tsx`, `TaskCard.tsx`
