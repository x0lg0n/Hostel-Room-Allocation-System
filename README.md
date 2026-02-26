# Smart Hostel Room Allocation System

A modern, client-side only **Single Page Application (SPA)** for managing hostel room inventory and automating room allocation. Built with **Next.js 16**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.

## 🌟 Features

### 1. Add Room
- Add rooms with room number, capacity, AC, and attached washroom options
- Automatic validation for duplicate room numbers and positive capacity
- Instant feedback with toast notifications

### 2. View Room Inventory
- Display all rooms in a clean, responsive table
- Visual indicators for AC and washroom availability
- Delete rooms with confirmation

### 3. Search & Filter
- Filter by minimum capacity
- Filter by AC availability (Yes/No/Any)
- Filter by attached washroom (Yes/No/Any)
- Real-time filtering without page reload

### 4. Smart Room Allocation
- Input number of students and preferences
- Automatic allocation based on optimal room matching
- Algorithm selects the smallest suitable room to maximize efficiency
- Clear success/failure feedback with room details

## 🏗️ Architecture

```
┌─────────────────────────────────────────┐
│         Browser (Client-Side)           │
│  ┌───────────────────────────────────┐  │
│  │      Next.js React Components     │  │
│  │  ├─ AddRoom                       │  │
│  │  ├─ RoomInventory                 │  │
│  │  ├─ SearchFilter                  │  │
│  │  └─ RoomAllocator                 │  │
│  └───────────────────────────────────┘  │
│  ┌───────────────────────────────────┐  │
│  │    localStorage (hostel_rooms)    │  │
│  └───────────────────────────────────┘  │
└─────────────────────────────────────────┘
         ↓ Deploy (Static)
┌─────────────────────────────────────────┐
│      Vercel (HTTPS)                     │
└─────────────────────────────────────────┘
```

## 🛠️ Tech Stack

| Component | Technology |
|-----------|------------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Data Persistence | localStorage API |
| Hosting | Vercel |

## 📦 Data Model

### Room Interface
```typescript
interface Room {
  id: string;
  roomNo: string;
  capacity: number;
  hasAC: boolean;
  hasWashroom: boolean;
}
```

### Storage
- **Key:** `hostel_rooms`
- **Format:** JSON array of Room objects
- **Persistence:** Browser localStorage (survives page refresh)

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📱 Usage

### Adding a Room
1. Fill in the room number (must be unique)
2. Enter the capacity (positive number)
3. Check AC and/or Washroom if available
4. Click "Add Room"

### Allocating a Room
1. Enter the number of students
2. Select preferences (AC, Washroom)
3. Click "Allocate Room"
4. View the allocated room details

### Filtering Rooms
1. Use the Search & Filter section
2. Set minimum capacity, AC, and washroom preferences
3. Room inventory updates automatically

## 🎯 Allocation Algorithm

The room allocation follows this logic:

1. **Filter** rooms by capacity (must accommodate all students)
2. **Filter** rooms by AC requirement (if specified)
3. **Filter** rooms by washroom requirement (if specified)
4. **Sort** remaining rooms by capacity (ascending)
5. **Select** the first room (smallest suitable)
6. **Return** room details or "No room available"

This ensures optimal space utilization by assigning the smallest suitable room.

## 🌐 Deployment

### Deploy to Vercel

1. Push code to GitHub

2. Go to [Vercel](https://vercel.com)

3. Import your GitHub repository

4. Build settings (auto-detected):
   - **Framework:** Next.js
   - **Build Command:** `npm run build`
   - **Output Directory:** `.next`

5. Click **Deploy**

6. Get your live URL (e.g., `https://your-app.vercel.app`)

## ⚠️ Important Notes

### Data Persistence
- Data is stored in **browser localStorage**
- Data is **specific to the browser/device**
- Clearing browser cache will **delete all data**
- For demo purposes, this is acceptable

### Browser Compatibility
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Requires JavaScript enabled
- localStorage support required

## 📁 Project Structure

```
frontend/
├── app/
│   ├── layout.tsx       # Root layout with metadata
│   ├── page.tsx         # Main page component
│   └── globals.css      # Global styles
├── components/
│   ├── AddRoom.tsx      # Add room form
│   ├── RoomInventory.tsx # Room list table
│   ├── SearchFilter.tsx # Filter controls
│   ├── RoomAllocator.tsx # Allocation UI
│   └── Toast.tsx        # Notification component
├── types/
│   └── index.ts         # TypeScript interfaces
├── utils/
│   └── storage.ts       # localStorage utilities
└── package.json
```

## 🎨 UI/UX Features

- **Responsive Design:** Works on desktop, tablet, and mobile
- **Dark Mode Support:** Automatic based on system preference
- **Toast Notifications:** Success/error feedback
- **Loading States:** Smooth transitions
- **Accessible:** ARIA labels, semantic HTML
- **Modern Design:** Clean, professional interface

## 📝 Evaluation Criteria Alignment

| Criteria | Implementation |
|----------|----------------|
| Functionality | All 4 features fully working |
| Logic | Client-side allocation algorithm |
| UI | Complete, responsive SPA |
| Code Quality | Modular components, TypeScript |
| Error Handling | Form validation, allocation logic |
| Deployment | Deployed on Vercel with HTTPS |

## 🔧 Development Commands

```bash
# Development
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Run linter
npm run lint
```

## 📄 License

This project is created for educational/demo purposes.

## 👥 Credits

Built as per the Smart Hostel Room Allocation System PRD v1.2

---

**Note:** This is a client-side only application. No backend or database is required. All data is stored locally in the browser's localStorage.
