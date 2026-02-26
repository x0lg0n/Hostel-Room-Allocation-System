# 🏠 Smart Hostel Room Allocation System

A modern, full-featured **Single Page Application (SPA)** for managing hostel room inventory and automating room allocation. Built with **Next.js 16**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8?logo=tailwind-css)
![License](https://img.shields.io/badge/License-MIT-green)

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Usage Guide](#usage-guide)
- [Components](#components)
- [Data Models](#data-models)
- [Allocation Algorithm](#allocation-algorithm)
- [Deployment](#deployment)
- [Screenshots](#screenshots)
- [Development](#development)
- [Browser Support](#browser-support)
- [Limitations](#limitations)
- [Future Enhancements](#future-enhancements)
- [Contributing](#contributing)
- [License](#license)

---

## 🎯 Overview

The Smart Hostel Room Allocation System streamlines hostel room management by providing:

- **Automated Room Allocation** - Smart algorithm assigns optimal rooms based on preferences
- **Real-time Inventory Management** - Track available and allocated rooms instantly
- **Advanced Filtering** - Search rooms by capacity, AC, and washroom facilities
- **Local Data Persistence** - No backend required; data stored in browser localStorage

Perfect for hostels, dormitories, and residential facilities looking for a lightweight, efficient solution.

---

## ✨ Features

### 📥 Add Room
- Create rooms with unique room numbers
- Set capacity (number of students)
- Toggle AC and Attached Washroom facilities
- Automatic validation (unique room numbers, positive capacity)
- Instant success/error feedback with toast notifications

### 📊 Room Inventory
- View all rooms in a responsive table
- Status indicators (Available/Allocated)
- Visual cues for AC and washroom availability
- Delete rooms (only available ones)
- Real-time count summary (available/allocated/total)

### 🔍 Search & Filter
- Filter by minimum capacity
- Filter by AC availability (Yes/No/Any)
- Filter by attached washroom (Yes/No/Any)
- Real-time filtering without page reload
- Non-destructive filtering (original data preserved)

### 🎫 Smart Room Allocation
- Input number of students
- Specify preferences (AC, Washroom)
- Optional "Allocated To" field (person/group name)
- Automatic optimal room selection
- Detailed allocation confirmation
- **Free Up** feature to deallocate rooms

### 📈 Room Status Dashboard
- Side-by-side view of Available vs Allocated rooms
- Scrollable lists for large inventories
- Quick deallocation from the status panel
- Color-coded sections (Green for Available, Blue for Allocated)

---

## 🛠️ Tech Stack

| Category | Technology | Version | Purpose |
|----------|------------|---------|---------|
| **Framework** | Next.js | 16.1.6 | React framework with App Router |
| **Library** | React | 19.2.3 | UI component library |
| **Language** | TypeScript | 5.x | Type-safe JavaScript |
| **Styling** | Tailwind CSS | 4.x | Utility-first CSS framework |
| **Build Tool** | Next.js Compiler | - | Fast builds with Turbopack |
| **Persistence** | localStorage API | - | Client-side data storage |
| **Hosting** | Vercel | - | Serverless deployment |

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Browser (Client)                     │
│  ┌───────────────────────────────────────────────────┐  │
│  │              Next.js App Router                   │  │
│  │  ┌─────────────────────────────────────────────┐  │  │
│  │  │           React Components                  │  │  │
│  │  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  │  │  │
│  │  │  │ AddRoom  │  │Inventory │  │ Allocator│  │  │  │
│  │  │  └──────────┘  └──────────┘  └──────────┘  │  │  │
│  │  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  │  │  │
│  │  │  │ Search   │  │  Status  │  │  Toast   │  │  │  │
│  │  │  └──────────┘  └──────────┘  └──────────┘  │  │  │
│  │  └─────────────────────────────────────────────┘  │  │
│  │  ┌─────────────────────────────────────────────┐  │  │
│  │  │         localStorage (hostel_rooms)         │  │  │
│  │  │    JSON: [{id, roomNo, capacity, ...}]      │  │  │
│  │  └─────────────────────────────────────────────┘  │  │
│  └───────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
                          ↓ Deploy
┌─────────────────────────────────────────────────────────┐
│                   Vercel (HTTPS/CDN)                    │
│              Global Edge Network Distribution           │
└─────────────────────────────────────────────────────────┘
```

### Data Flow

```
User Action → Component State → localStorage → Re-render
                     ↓
              Allocation Logic
                     ↓
              Update Status → Display Result
```

---

## 📁 Project Structure

```
frontend/
├── app/                        # Next.js App Router
│   ├── layout.tsx              # Root layout with metadata
│   ├── page.tsx                # Main page component
│   ├── globals.css             # Global styles & animations
│   └── favicon.ico             # App favicon
│
├── components/                 # React components
│   ├── AddRoom.tsx             # Add room form with validation
│   ├── RoomInventory.tsx       # Room table with status
│   ├── RoomAllocator.tsx       # Allocation UI & logic
│   ├── RoomStatus.tsx          # Available/Allocated dashboard
│   ├── SearchFilter.tsx        # Filter controls
│   └── Toast.tsx               # Notification component
│
├── types/                      # TypeScript definitions
│   └── index.ts                # Room, Allocation interfaces
│
├── utils/                      # Utility functions
│   └── storage.ts              # localStorage operations
│
├── public/                     # Static assets
│
├── .gitignore                  # Git ignore rules
├── next.config.ts              # Next.js configuration
├── package.json                # Dependencies & scripts
├── tailwind.config.ts          # Tailwind configuration
├── tsconfig.json               # TypeScript configuration
└── README.md                   # This file
```

---

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed:

- **Node.js** 18.x or higher ([Download](https://nodejs.org/))
- **npm**, **yarn**, **pnpm**, or **bun** package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/hostel-room-allocation.git
   cd hostel-room-allocation/frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

### Environment Variables

No environment variables required. This is a client-side only application.

---

## 📖 Usage Guide

### Adding a Room

1. Navigate to the **Add Room** section
2. Enter a **unique room number** (e.g., 101, A-101)
3. Set the **capacity** (number of students the room can hold)
4. Check **Air Conditioned** if the room has AC
5. Check **Attached Washroom** if applicable
6. Click **Add Room**
7. ✅ Success toast confirms addition
8. ❌ Error toast for duplicates or invalid input

### Allocating a Room

1. Go to the **Allocate Room** section
2. Enter the **number of students**
3. (Optional) Enter **name/person/group** in "Allocated To"
4. Select preferences:
   - ☑️ Need AC
   - ☑️ Need Attached Washroom
5. Click **Allocate Room**
6. View allocation result with room details
7. Room status updates to **Allocated** (blue)

### Filtering Rooms

1. Use the **Search & Filter** panel
2. Set **Minimum Capacity** (e.g., 2 for rooms with 2+ beds)
3. Choose **AC Filter**: Yes / No / Any
4. Choose **Washroom Filter**: Yes / No / Any
5. Room inventory updates instantly

### Viewing Room Status

- **Left Panel (Green)**: All available rooms ready for allocation
- **Right Panel (Blue)**: All allocated rooms with occupant details
- Click **Free Up** on any allocated room to make it available

### Managing Inventory

- View all rooms in the **Room Inventory** table
- Status column shows **Available** (green) or **Allocated** (blue)
- Delete button only active for available rooms
- Allocated rooms must be freed up before deletion

---

## 🧩 Components

### AddRoom
**Location:** `components/AddRoom.tsx`

Form component for creating new rooms.

| Prop | Type | Description |
|------|------|-------------|
| `onRoomAdded` | `() => void` | Callback when room is added |
| `showToast` | `(msg, type) => void` | Toast notification handler |

**Features:**
- Controlled form inputs
- Real-time validation
- Duplicate room number check
- Positive capacity validation

---

### RoomInventory
**Location:** `components/RoomInventory.tsx`

Table component displaying all rooms with status.

| Prop | Type | Description |
|------|------|-------------|
| `rooms` | `Room[]` | Array of rooms to display |
| `onRoomDeleted` | `() => void` | Callback when room is deleted |

**Features:**
- Responsive table layout
- Status badges (Available/Allocated)
- Conditional delete functionality
- Count summary header

---

### RoomAllocator
**Location:** `components/RoomAllocator.tsx`

Core allocation logic and UI.

| Prop | Type | Description |
|------|------|-------------|
| `showToast` | `(msg, type) => void` | Toast notification handler |
| `onRoomAllocated` | `() => void` | Callback after allocation |

**Features:**
- Smart allocation algorithm
- Preference filtering
- Optimal room selection (smallest suitable)
- Allocation result display

---

### RoomStatus
**Location:** `components/RoomStatus.tsx`

Dashboard showing available vs allocated rooms.

| Prop | Type | Description |
|------|------|-------------|
| `allocatedRooms` | `Room[]` | List of allocated rooms |
| `availableRooms` | `Room[]` | List of available rooms |
| `onRoomUpdated` | `() => void` | Callback on deallocation |

**Features:**
- Side-by-side comparison
- Scrollable room lists
- Quick deallocation
- Color-coded sections

---

### SearchFilter
**Location:** `components/SearchFilter.tsx`

Filter controls for room inventory.

| Prop | Type | Description |
|------|------|-------------|
| `onFilterChange` | `(filters) => void` | Filter state callback |

**Features:**
- Capacity input
- Dropdown selects for AC/Washroom
- Non-destructive filtering

---

### Toast
**Location:** `components/Toast.tsx`

Notification component for user feedback.

| Prop | Type | Description |
|------|------|-------------|
| `message` | `string` | Notification text |
| `type` | `'success' \| 'error' \| 'info'` | Notification type |
| `onClose` | `() => void` | Close handler |

**Features:**
- Auto-dismiss after 3 seconds
- Color-coded by type
- Manual close button

---

## 📊 Data Models

### Room Interface

```typescript
interface Room {
  id: string;              // Unique identifier (UUID-like)
  roomNo: string;          // Display room number (e.g., "101")
  capacity: number;        // Maximum students
  hasAC: boolean;          // Air conditioning flag
  hasWashroom: boolean;    // Attached washroom flag
  isAllocated: boolean;    // Allocation status
  allocatedTo?: string;    // Name of occupant/group
  allocatedStudents?: number; // Number of students assigned
}
```

### AllocationRequest Interface

```typescript
interface AllocationRequest {
  students: number;        // Number of students
  needAC: boolean;         // AC requirement
  needWashroom: boolean;   // Washroom requirement
}
```

### AllocationResult Interface

```typescript
interface AllocationResult {
  success: boolean;        // Allocation success flag
  room?: Room;             // Allocated room (if successful)
  message: string;         // Human-readable message
}
```

### Storage Operations

```typescript
// Get all rooms
getRooms(): Room[]

// Save all rooms
saveRooms(rooms: Room[]): void

// Add single room
addRoom(room: Room): Room[]

// Remove room
removeRoom(id: string): Room[]

// Allocate room
allocateRoom(roomId: string, allocatedTo: string, students: number): Room[]

// Deallocate room
deallocateRoom(roomId: string): Room[]

// Clear all data
clearAllRooms(): void
```

---

## 🎯 Allocation Algorithm

The smart allocation algorithm ensures optimal room utilization:

### Step-by-Step Process

```
1. INPUT: students, needAC, needWashroom
         ↓
2. FILTER: Exclude already allocated rooms
         ↓
3. FILTER: capacity >= students
         ↓
4. FILTER: hasAC == needAC (if specified)
         ↓
5. FILTER: hasWashroom == needWashroom (if specified)
         ↓
6. SORT: Remaining rooms by capacity (ascending)
         ↓
7. SELECT: First room (smallest suitable)
         ↓
8. OUTPUT: Room details OR "No room available"
```

### Example

**Input:**
- Students: 2
- Need AC: Yes
- Need Washroom: No

**Available Rooms:**
| Room | Capacity | AC | Washroom |
|------|----------|-----|----------|
| 101 | 4 | Yes | No |
| 102 | 2 | Yes | Yes |
| 103 | 2 | Yes | No |
| 104 | 3 | No | No |

**Process:**
1. Filter by capacity ≥ 2: [101, 102, 103, 104]
2. Filter by AC = Yes: [101, 102, 103]
3. Filter by Washroom (any): [101, 102, 103]
4. Sort by capacity: [102(2), 103(2), 101(4)]
5. **Select: Room 102** (smallest suitable)

---

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/your-username/repo.git
   git push -u origin main
   ```

2. **Connect to Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Sign in with GitHub
   - Click **New Project**
   - Import your repository

3. **Configure Build** (auto-detected)
   - **Framework Preset:** Next.js
   - **Build Command:** `npm run build`
   - **Output Directory:** `.next`

4. **Deploy**
   - Click **Deploy**
   - Wait for build completion (~1-2 minutes)
   - Get your live URL: `https://your-app.vercel.app`

### Deploy to Netlify

1. **Sign in to [Netlify](https://netlify.com)**
2. **Add new site** → Import from Git
3. **Select repository**
4. **Build settings:**
   - Build command: `npm run build`
   - Publish directory: `.next`
5. **Deploy**

### Manual Build

```bash
# Create production build
npm run build

# Preview production build locally
npm run start
```

---

## 📸 Screenshots

### Dashboard Overview
```
┌─────────────────────────────────────────────────────────┐
│  🏠 Smart Hostel Room Allocation                        │
│     12 available    8 allocated                         │
├───────────────────────┬─────────────────────────────────┤
│  📥 Add Room          │  🔍 Search & Filter             │
│  [Form inputs...]    │  [Filter controls...]           │
├───────────────────────┼─────────────────────────────────┤
│  🎫 Allocate Room     │  📊 Room Inventory              │
│  [Allocation form...] │  [Room table...]                │
├───────────────────────┴─────────────────────────────────┤
│  📈 Room Status                                         │
│  ┌─────────────┐  ┌─────────────┐                      │
│  │ Available   │  │ Allocated   │                      │
│  │ [List...]   │  │ [List...]   │                      │
│  └─────────────┘  └─────────────┘                      │
└─────────────────────────────────────────────────────────┘
```

---

## 🔧 Development

### Available Scripts

```bash
# Start development server (http://localhost:3000)
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Run ESLint
npm run lint

# Type check
npx tsc --noEmit
```

### Code Style

- **TypeScript:** Strict mode enabled
- **ESLint:** Next.js recommended config
- **Formatting:** Consistent indentation, semicolons required
- **Naming:** PascalCase for components, camelCase for variables

### Git Workflow

```bash
# Feature branch
git checkout -b feature/new-feature

# Commit changes
git add .
git commit -m "feat: add new feature"

# Push and create PR
git push origin feature/new-feature
```

### Commit Message Convention

- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation changes
- `style:` Code style changes
- `refactor:` Code refactoring
- `test:` Test additions
- `chore:` Build/config changes

---

## 🌍 Browser Support

| Browser | Version | Support |
|---------|---------|---------|
| Chrome | 90+ | ✅ Full |
| Firefox | 88+ | ✅ Full |
| Safari | 14+ | ✅ Full |
| Edge | 90+ | ✅ Full |
| Opera | 76+ | ✅ Full |

### Requirements

- JavaScript enabled
- localStorage support
- Modern CSS support (Flexbox, Grid)
- ES6+ JavaScript support

---

## ⚠️ Limitations

### Data Persistence

| Aspect | Details |
|--------|---------|
| **Storage** | Browser localStorage |
| **Scope** | Per-browser, per-device |
| **Persistence** | Survives page refresh |
| **Clearing** | Lost on cache clear |
| **Sync** | No cross-device sync |

### Functional Limitations

- No user authentication
- No multi-user collaboration
- No server-side backup
- No real-time updates across tabs
- Limited by localStorage quota (~5-10MB)

---

## 🚀 Future Enhancements

### Planned Features

- [ ] Export/Import data (JSON)
- [ ] Print-friendly room reports
- [ ] Room occupancy history
- [ ] Bulk room operations
- [ ] Advanced search with multiple criteria
- [ ] Room images/thumbnails
- [ ] Maintenance status tracking
- [ ] Waiting list for rooms

### Potential Improvements

- [ ] IndexedDB for larger datasets
- [ ] PWA support for offline use
- [ ] Multi-language support (i18n)
- [ ] Accessibility improvements (WCAG 2.1)
- [ ] Performance optimizations for 1000+ rooms

---

## 🤝 Contributing

We welcome contributions! Here's how you can help:

### 📚 Contribution Resources

| Document | Description |
|----------|-------------|
| **[CONTRIBUTING.md](CONTRIBUTING.md)** | Guide on how to contribute (start here!) |
| **[CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)** | Community guidelines and expectations |
| **[SECURITY.md](SECURITY.md)** | Security policy and vulnerability reporting |
| **[CHANGELOG.md](CHANGELOG.md)** | History of all changes |
| **[LICENSE](LICENSE)** | MIT License details |

### 🚀 Quick Start for Contributors

1. Read the [Contributing Guide](CONTRIBUTING.md)
2. Check out [good first issues](../../issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22)
3. Fork the repository
4. Create a branch
5. Make your changes
6. Submit a Pull Request

### 💬 Get in Touch

- 💡 **Ideas?** Open an issue or start a discussion
- 🐛 **Found a bug?** Report it in issues
- ❓ **Questions?** Use GitHub Discussions

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

```
MIT License

Copyright (c) 2026 Smart Hostel Room Allocation System

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## 👥 Credits

- **Framework:** [Next.js](https://nextjs.org/) by Vercel
- **UI Library:** [React](https://react.dev/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Icons:** Heroicons (inline SVG)
- **PRD:** Based on Smart Hostel Room Allocation System PRD v1.2

---

## 📞 Support

For issues, questions, or contributions:

- 🐛 **Report a Bug:** Open an issue on GitHub
- 💡 **Feature Request:** Open an issue with "enhancement" label
- 📧 **Contact:** [Your Email]

---

<div align="center">

**Built with ❤️ using Next.js & React**

[⬆ Back to Top](#smart-hostel-room-allocation-system)

</div>
