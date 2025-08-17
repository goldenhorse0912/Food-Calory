# Simple Calories App - Project Plan

This document outlines the **daily plan** for completing the **Simple Calories App** project, scheduled from **August 15 to August 20**. The plan ensures timely delivery of a **functional and client-ready application** for the Toptal screening process.

---

## 📦 Technology Stack

- **Backend:** Node.js + Express + MongoDB (Mongoose ORM)  
- **Frontend:** React + Material UI  
- **Authentication:** Token-based authentication  
- **API:** REST  
- **Date Handling:** Day.js  

---

## 📅 Daily Work Plan

### **Day 1 - Aug 15**
**Goal:** Project setup + backend foundation  
- Set up Git repository and connect to Toptal repo.  
- Initialize Node.js + Express project.  
- Install dependencies: `express`, `mongoose`, `cors`, `dotenv`, `day.js`, `jsonwebtoken`.  
- Create `.env` file for tokens and calorie limit.  
- Define **User** and **FoodEntry** Mongoose models.  
- Implement basic auth middleware.  
- Test API connection with Postman.  

---

### **Day 2 - Aug 16**
**Goal:** Backend CRUD API for food entries  
- Implement **create, read (with date filter), update, delete** endpoints.  
- Restrict access:  
  - Users see their own entries.  
  - Admins see all entries.  
- Add `excludeFromCalculation` field to model.  
- Write calorie total calculation logic (excluding cheated items).  
- Test all routes with sample data in Postman.  

---

### **Day 3 - Aug 17**
**Goal:** Backend reports + calorie warnings  
- Implement `/api/report` for admin with:  
  - Entries in last 7 days vs previous 7 days.  
  - Avg calories per user in last 7 days.  
- Add logic to **flag days exceeding calorie limit**.  
- Finalize backend validations.  
- Freeze backend for frontend integration.  

---

### **Day 4 - Aug 18**
**Goal:** Frontend setup + food entry list screen  
- Create React app and install: `@mui/material`, `axios`, `react-router-dom`.  
- Build **token-based login screen**.  
- Build **food list page** with:  
  - Date filter fields.  
  - Calorie total and warning banner.  

---

### **Day 5 - Aug 19**
**Goal:** Frontend forms + admin dashboard  
- Add **Add/Edit Food Entry** modal/form.  
- Add `exclude-from-calculation` checkbox.  
- Build **Admin Dashboard** with:  
  - CRUD table for all entries.  
  - Reports display.  
- Test switching between user and admin tokens.  

---

### **Day 6 - Aug 20**
**Goal:** Final testing + presentation prep  
- Test complete flow for both **user** and **admin** roles.  
- Validate edge cases (invalid input, date filters, calorie warnings).  
- Record short **video demo** of features.  
- Commit and push all code to repo.  

---

## ✅ Deliverables
- Fully functional **Calories Tracking App** (User + Admin roles).  
- REST API with authentication and reports.  
- React frontend with Material UI components.  
- Short video demo showcasing app functionality.  
- Code pushed and documented in GitHub repo.  

---
