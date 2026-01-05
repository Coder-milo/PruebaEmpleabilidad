# 🧪 Employability Test – Next.js + TypeScript

## 📌 Project Overview

This project is a **technical employability assessment** developed using **Next.js and TypeScript**.  
The main goal of the exercise is not to build a project from scratch, but to **analyze, refactor, and improve an existing codebase**, simulating a real-world professional environment where developers frequently work with legacy or imperfect code.

The application consumes the **Rick and Morty public API** and renders a list of characters while applying improvements in code quality, structure, readability, and maintainability.

A **deliberate simplification of the original project structure** was performed to focus strictly on the functional requirements of the assessment and avoid unnecessary complexity.

---

## 🎯 Assessment Objectives

This assessment evaluates the ability to:

- Read, understand, and analyze third-party code
- Detect real issues related to logic, architecture, and typing
- Use **TypeScript as a quality and robustness tool**
- Refactor existing code without breaking functionality
- Understand and apply modern **Next.js architecture**
- Act with professional judgment when dealing with legacy or defective code

---

## 📦 Expected Deliverables

The final solution demonstrates:

- A **functional and stable application**
- Significant **reduction of logical and runtime errors**
- Conscious, justified, and correct use of **TypeScript**
- Clear improvements in **code organization and readability**
- Proper **separation of concerns** between:
  - UI components
  - Business logic
  - Services (API layer)
  - Types and helpers
- Correct handling of application states:
  - Loading
  - Error
  - Empty or no-data scenarios
- No console errors during execution

---

## 🗂️ Project Structure

The final project structure was intentionally simplified and organized as follows:

EMPLOYIBILITY-TEST-TS-NEXT-MAIN
├── src
│ ├── app
│ │ ├── components
│ │ │ └── Card.tsx
│ │ ├── layout.tsx
│ │ └── page.tsx
│ │
│ ├── components
│ │ └── FiltersPanel.tsx
│ │
│ ├── services
│ │ └── api.ts
│ |__types 
|    |__character.ts
|
├── .gitignore
├── next-env.d.ts
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md


---

## 📂 Structure Explanation

- **`app/`**  
  Uses the Next.js App Router.  
  - `page.tsx` handles data rendering and state orchestration.
  - `layout.tsx` defines the root layout.
  - `components/` contains page-specific UI components.

- **`components/`**  
  Contains reusable UI components such as filters and visual elements.

- **`services/`**  
  Centralizes API communication logic, preventing network requests from being mixed with UI concerns.

This structure improves **maintainability, scalability, and readability**, and reflects real-world frontend architecture practices.

---

## 🔍 Problems Identified in the Original Code

During the initial analysis, several issues were detected:

- Tight coupling between UI and business logic
- Inconsistent and unsafe TypeScript usage (`any`, missing types)
- Poor handling of loading, error, and empty states
- Redundant or unnecessary folders and files
- Low readability and maintainability
- High risk of runtime errors due to untyped or undefined data

---

## 🛠️ Technical Decisions During Refactoring

To address these issues, the following decisions were made:

- Enforced a **clear separation of concerns**
- Moved API calls into a dedicated service layer
- Introduced explicit and consistent **TypeScript typings**
- Simplified components to focus on presentation
- Improved error handling and user feedback
- Applied defensive programming practices to avoid runtime failures

Each decision was made with **long-term maintainability and professional standards** in mind.

---

## 🧠 Justification of Changes

The refactor focuses on:

- Reducing technical debt
- Improving code clarity and consistency
- Making the application easier to debug, evaluate, and extend
- Ensuring predictable, type-safe data flow
- Aligning the project with real-world frontend development practices

This approach ensures that any developer joining the project can quickly understand and work with the codebase.

---

## 🚀 Future Improvements

Potential enhancements beyond the scope of this assessment include:

- Unit and integration testing
- Improved global error handling
- Accessibility (a11y) improvements
- Skeleton loaders and enhanced UX
- Performance optimizations and caching strategies
- Advanced state management if the application scales

---

## 🔐 Environment Variables

This project consumes a **public API** and does not require authentication or sensitive credentials.  
For this reason, a `.env` file is **not strictly necessary**.

However, environment variables could be introduced in the future to support multiple environments or configuration scalability.

---

## 👤 Author

**Jose Doria**  
Frontend Developer  
Technical Assessment – Next.js & TypeScript

---

## 📌 Final Notes

This project demonstrates a strong focus on **code quality, clean architecture, and professional decision-making**.  
The goal was not only to make the application work, but to **think and act like a professional frontend developer in a real-world scenario**.

