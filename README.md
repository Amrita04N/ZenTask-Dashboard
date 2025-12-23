
# ZenTask - Modern Task Management Dashboard

ZenTask is a high-performance, aesthetically pleasing task management application built with **React**, **Redux Toolkit**, and **Tailwind CSS**. It demonstrates advanced state management, mock API handling, and responsive UI/UX design.

## ✨ Features

- **Dynamic Task Management**: Add, Edit, Delete, and Toggle status (Pending/Completed).
- **Advanced Filtering**: Filter by 'All', 'Pending', or 'Completed' status.
- **Real-time Search**: Instant search that works seamlessly with active filters.
- **Mock API Integration**: Simulated asynchronous operations with `createAsyncThunk`.
- **Theme Engine**: Light and Dark mode toggle with persistent state.
- **Responsive Design**: Fully optimized for Mobile, Tablet, and Desktop.
- **Data Persistence**: Tasks are saved to `localStorage` to persist across sessions.

## 🚀 Technical Stack

- **Framework**: React 18
- **Language**: TypeScript
- **State Management**: Redux Toolkit (RTK)
- **Styling**: Tailwind CSS
- **Icons**: Custom SVG icons (Lucide-inspired)
- **Data Fetching**: Async Thunks simulating REST API calls

## 📦 Getting Started (The Baby Steps)

To run this project locally, follow these simple steps:

1. **Prerequisites**: Ensure you have [Node.js](https://nodejs.org/) installed.
2. **Download**: Extract the provided files into a folder named `zentask`.
3. **Install Dependencies**: Open your terminal in that folder and run:
   ```bash
   npm install
   ```
4. **Start the App**: Run the development server:
   ```bash
   npm start
   ```
5. **View in Browser**: Open [http://localhost:3000](http://localhost:3000).

## 🌍 Deployment Instructions (How to Deploy Like a Pro)

The easiest way to put this online for free is using **Vercel** or **Netlify**:

### Option 1: Vercel (Easiest)
1. Push your code to a GitHub repository.
2. Go to [Vercel.com](https://vercel.com) and sign in with GitHub.
3. Click **"Add New"** -> **"Project"**.
4. Import your `zentask` repository.
5. Click **"Deploy"**. Vercel will automatically detect React and handle the build.

### Option 2: Netlify (Drag & Drop)
1. In your terminal, run `npm run build`. This creates a `dist` (or `build`) folder.
2. Go to [Netlify.com](https://netlify.com) and log in.
3. Navigate to the "Sites" tab and find the **"Drag and drop your site folder here"** section.
4. Drag your `dist` (or `build`) folder into that area.
5. Your site is live!

---

*Prepared for: Technical Assessment - Senior Frontend Engineer Role*
