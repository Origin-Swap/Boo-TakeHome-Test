# Boo.world Question Page Clone (Next.js Take-Home)

This is a recreation of the Boo.world question page, built with **Next.js (Pages Router)** and **TailwindCSS**.

## 🚀 How to Run

1.  Install dependencies:
    ```bash
    npm install
    # or
    yarn install
    ```

2.  Run the development server:
    ```bash
    npm run dev
    # or
    yarn dev
    ```

3.  Open [http://localhost:3000/u/questions/what-would-you-choose-a-relationship-full-of](http://localhost:3000/u/questions/what-would-you-choose-a-relationship-full-of) to see the specific page recreation.

## ⏱ Time Log

* **Start Time:** 11:02 PM UTC+7
* **End Time:** 02:43 AM UTC+7
* **Total Duration:** ~3 hours 41 minutes

## 📝 Overview & Decisions

* **Router:** Used Next.js **Pages Router** as strictly requested (`src/pages`).
* **Styling:** Styled exclusively with **TailwindCSS**.
* **Icons:** Used `lucide-react` for a close approximation of the original icons.
* **Responsive:** Implemented a mobile drawer menu and sticky sidebar layout for desktop to match the original behavior closely.
* **Data:** Data is mocked locally in `src/data/questions.ts` to simulate the API response.

## ✅ Completed Features
* Responsive Sidebar (Drawer on Mobile, Sticky Rail on Desktop).
* Main Feed Layout (Universes Left, Content Center, Related Right).
* User Post Cards with image support.
* "Universes" sticky navigation.
* Polished UI matching the reference (Rounded corners, shadows, fonts).

## ⏭ Improvements (with more time)
* Implement real filtering logic for "Best" and "New" tabs.
* Add animation for the "Like" button interactions.
* More detailed "Universes" list with real scrolling behavior.
