# 🗓️ Modern Calendar Application - Feature-Rich Edition

A beautiful, feature-rich calendar application with a stunning modern UI, comprehensive task management, security features, and productivity tools. Built with React, TypeScript, and Tailwind CSS.

![Calendar App](https://img.shields.io/badge/React-18.2-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5.2-blue) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.3-teal)

## ✨ Features Overview

### 🎨 Modern UI Design
- **Dark & Light Themes** - Toggle between beautiful dark and light modes
- **Glow Effects** - Stunning glowing elements and hover animations
- **Floating Orbs** - Animated background orbs for visual appeal
- **Smooth Transitions** - Framer Motion animations throughout
- **Responsive Design** - Works perfectly on desktop and mobile devices

### 📅 Calendar Features
- **Interactive Calendar Grid** - Click any date to add tasks
- **Month Navigation** - Easily browse through months
- **Current Day Highlight** - Today's date is clearly marked
- **Visual Task Indicators** - See tasks at a glance on calendar
- **Proper Day Alignment** - Months start on correct weekdays

### ✅ Enhanced Task Management
- **Add/Edit/Delete Tasks** - Full CRUD operations
- **Task Priorities** - Low, Medium, High priority levels with color coding
- **Task Categories** - Organize tasks by custom categories (Work, Personal, Health, etc.)
- **Task Types** - Regular, Important, and Holiday task types
- **Due Time** - Set specific times for tasks (not just dates)
- **Task Descriptions** - Add detailed notes to tasks
- **Task Completion** - Mark tasks as complete/incomplete with timestamps
- **Visual Priority Indicators** - Color-coded priorities (Red: High, Yellow: Medium, Blue: Low)

### 🔍 Advanced Search & Filter
- **Search Bar** - Search tasks by title or description
- **Filter by Status** - Show All, Completed, or Incomplete tasks
- **Filter by Type** - Filter Regular, Important, or Holiday tasks
- **Filter by Priority** - Filter by Low, Medium, or High priority
- **Filter by Category** - Filter by custom categories
- **Multiple Filters** - Combine multiple filters simultaneously
- **Clear Filters** - Quick reset of all active filters
- **Filter Status Indicator** - Shows when filters are active

### 🎯 Productivity Features
- **Pomodoro Timer** - Built-in focus timer with work/break modes
  - 25-minute work sessions
  - 5-minute break sessions
  - Visual progress indicator
  - Audio/notification alerts
  - Floating widget design
- **Score Tracking** - Earn 15 points per completed task
- **Real-time Updates** - Score updates as you complete tasks
- **Activity Tracking** - Monitor productivity patterns

### 🔔 Notifications & Reminders
- **Browser Notifications** - Get notified about upcoming tasks
- **Reminder Options** - Set reminders (15min, 30min, 1hr, 1 day before)
- **Permission Request** - Automatic notification permission handling
- **Timer Alerts** - Pomodoro timer completion notifications

### 🎨 Drag & Drop
- **Drag Tasks Between Dates** - Easily reschedule tasks by dragging
- **Visual Feedback** - Smooth drag animations
- **Drop Zones** - Clear indication of where tasks can be dropped
- **Touch Support** - Works on touch devices

### 💾 Data Management & Integration
- **Export Tasks** - Download tasks as JSON format
- **Import Tasks** - Import tasks from JSON files
- **Local Storage** - Automatic saving of all tasks
- **Data Backup** - Export for backup purposes
- **Merge Imports** - Imported tasks merge with existing ones

### 🔒 Security & Privacy
- **Password Protection** - Secure your calendar with a password
- **Lock/Unlock Feature** - Manually lock the calendar anytime
- **Password Hashing** - Secure SHA-256 password encryption
- **Auto-Lock** - Automatically lock after inactivity (15 minutes default)
- **Activity Monitoring** - Tracks user activity to prevent auto-lock during use
- **Secure Login Screen** - Beautiful lock screen with password input
- **Show/Hide Password** - Toggle password visibility
- **Data Encryption** - CryptoJS encryption for sensitive data

### 🎮 User Experience
- **Score Display** - Beautiful score card in header
- **Visual Feedback** - Hover effects and animations
- **Error Handling** - Graceful error messages
- **Intuitive UI** - Easy to navigate interface
- **Keyboard Friendly** - Tab navigation support
- **Touch Optimized** - Mobile-friendly interactions

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Install Dependencies**
```powershell
npm install
```

2. **Start Development Server**
```powershell
npm run dev
```

3. **Open in Browser**
Navigate to `http://localhost:5173`

### Build for Production

```powershell
npm run build
```

The built files will be in the `dist` folder.

## 🎮 How to Use

### Basic Task Management
1. **Adding a Task**
   - Click on any date in the calendar
   - Fill in task details:
     - Title (required)
     - Description (optional)
     - Priority (Low/Medium/High)
     - Category (select or create new)
     - Due Time (optional)
     - Reminder (optional)
     - Type (Regular/Important/Holiday)
   - Click "Save Task"

2. **Editing a Task**
   - Click on an existing task
   - Modify any details
   - Click "Update Task"

3. **Deleting a Task**
   - Click on a task to edit
   - Click the trash icon
   - Task is removed

4. **Completing Tasks**
   - Click the circle icon next to any task
   - Completed tasks show checkmark and strike-through
   - Earn 15 points per completed task

### Search and Filter
1. **Search Tasks**
   - Use the search bar to find tasks by title or description
   - Results update in real-time

2. **Apply Filters**
   - Click "Filters" button to show filter options
   - Select status (All/Completed/Incomplete)
   - Choose task types, priorities, or categories
   - Multiple filters can be active simultaneously
   - Click "Clear All Filters" to reset

### Drag and Drop
1. **Reschedule Tasks**
   - Click and hold on a task
   - Drag to a different date
   - Release to move the task

### Pomodoro Timer
1. **Start Timer**
   - Click the Timer icon in the header
   - Choose Work (25min) or Break (5min) mode
   - Click "Start"
   - Timer will alert when complete

2. **Control Timer**
   - Pause/Resume anytime
   - Reset to restart session
   - Close widget when not needed

### Import/Export
1. **Export Tasks**
   - Click Download icon
   - Tasks exported as JSON file
   - Filename includes current date

2. **Import Tasks**
   - Click Upload icon
   - Select JSON file
   - Tasks merge with existing ones

### Security Features
1. **Set Password**
   - Click Settings icon
   - Enter new password
   - Password is hashed and stored securely

2. **Lock Calendar**
   - Click Lock icon (requires password setup)
   - Calendar locks immediately
   - Enter password to unlock

3. **Auto-Lock**
   - Automatically locks after 15 minutes of inactivity
   - Activity tracking prevents lock during use

## 🛠️ Tech Stack

### Core Framework
- **React 18.2** - Component-based UI library
- **TypeScript 5.2** - Type-safe JavaScript

### Styling & Animation
- **Tailwind CSS 3.3** - Utility-first CSS framework
- **Framer Motion 10.16** - Production-ready animation library
- **Custom CSS3** - Advanced animations and glow effects

### Functionality Libraries
- **@dnd-kit/core** - Drag and drop functionality
- **date-fns** - Date manipulation utilities
- **crypto-js** - Encryption and password hashing

### Build Tools
- **Vite 5.0** - Lightning-fast build tool
- **PostCSS** - CSS transformation
- **Autoprefixer** - CSS vendor prefixes

### Icons
- **Lucide React** - Beautiful, consistent icon set

## 📁 Project Structure

```
Calender/
├── src/
│   ├── components/
│   │   ├── Calendar.tsx              # Main calendar grid
│   │   ├── CalendarDay.tsx           # Individual day cell
│   │   ├── TaskModal.tsx             # Task creation/edit modal
│   │   ├── FloatingOrbs.tsx          # Animated background orbs
│   │   ├── SearchBar.tsx             # Search and filter UI
│   │   ├── SecurityLock.tsx          # Password lock screen
│   │   └── PomodoroTimer.tsx         # Productivity timer
│   ├── utils/
│   │   ├── calendarUtils.ts          # Calendar logic
│   │   ├── filterUtils.ts            # Search and filter logic
│   │   ├── notificationUtils.ts      # Browser notifications
│   │   └── securityUtils.ts          # Encryption and auth
│   ├── types.ts                      # TypeScript definitions
│   ├── App.tsx                       # Main app component
│   ├── main.tsx                      # App entry point
│   └── index.css                     # Global styles
├── index.html                        # HTML entry point
├── package.json                      # Dependencies
├── tsconfig.json                     # TypeScript config
├── tailwind.config.js                # Tailwind config
└── README.md                         # This file
```

## 🎯 Key Features Explained

### Task Priority System
- **High Priority**: Red color, appears first
- **Medium Priority**: Yellow color, standard importance
- **Low Priority**: Blue color, can wait

### Category System
- Pre-defined categories: Work, Personal, Health, Shopping
- Create custom categories on-the-fly
- Filter tasks by multiple categories
- Color-coded for easy identification

### Reminder System
- Set reminders before task due time
- Options: 15min, 30min, 1hr, 1 day before
- Browser notifications at reminder time
- Requires notification permission

### Security Features
- **Password Hashing**: SHA-256 encryption
- **Auto-Lock**: 15-minute inactivity timeout
- **Activity Tracking**: Prevents premature lock
- **Secure Storage**: Encrypted sensitive data

## 🔧 Customization

### Changing Theme Colors
Edit [tailwind.config.js](tailwind.config.js):
```javascript
theme: {
  extend: {
    colors: {
      accent: {
        teal: '#14b8a6',
        green: '#10b981',
      }
    }
  }
}
```

### Adjusting Auto-Lock Time
In [src/utils/securityUtils.ts](src/utils/securityUtils.ts):
```typescript
autoLockMinutes: 15, // Change to desired minutes
```

### Modifying Score Points
In [src/App.tsx](src/App.tsx):
```typescript
setTotalScore(tasks.filter(t => t.completed).length * 15); // Change multiplier
```

### Adding Default Categories
In [src/App.tsx](src/App.tsx):
```typescript
const [categories, setCategories] = useState<string[]>(['Work', 'Personal', 'Your Category']);
```

## 📱 Browser Support

- Chrome (latest) ✅
- Firefox (latest) ✅
- Safari (latest) ✅
- Edge (latest) ✅
- Mobile browsers ✅

## 🔐 Privacy & Data

- All data stored locally in browser
- No external servers or tracking
- Export your data anytime
- Password never leaves your device
- Encrypted storage for sensitive data

## 🚀 Performance

- Fast initial load with Vite
- Optimized animations with Framer Motion
- Efficient React rendering
- LocalStorage for instant access
- Minimal bundle size

## 🤝 Contributing

Feel free to fork and customize for your needs!

## 📄 License

This project is open source and available under the MIT License.

## 🎉 Acknowledgments

- Built with React and TypeScript
- Styled with Tailwind CSS
- Icons by Lucide React
- Animations by Framer Motion
- Drag & Drop by dnd-kit
- Security by CryptoJS

---

**Enjoy your feature-rich modern calendar app! 🎊**

For questions or issues, feel free to reach out!

A beautiful, feature-rich calendar application with a stunning modern UI, task management, and smooth animations. Built with React, TypeScript, and Tailwind CSS.

![Calendar App](https://img.shields.io/badge/React-18.2-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5.2-blue) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.3-teal)

## ✨ Features

### 🎨 Modern UI Design
- **Dark & Light Themes** - Toggle between beautiful dark and light modes
- **Glow Effects** - Stunning glowing elements and hover animations
- **Floating Orbs** - Animated background orbs for visual appeal
- **Smooth Transitions** - Framer Motion animations throughout
- **Responsive Design** - Works perfectly on desktop and mobile devices

### 📅 Calendar Features
- **Interactive Calendar Grid** - Click any date to add tasks
- **Month Navigation** - Easily browse through months
- **Current Day Highlight** - Today's date is clearly marked
- **Visual Task Indicators** - See tasks at a glance on calendar

### ✅ Task Management
- **Add Tasks** - Create new tasks for any date
- **Edit Tasks** - Modify existing task details
- **Delete Tasks** - Remove completed or unwanted tasks
- **Task Types** - Categorize as Regular, Important, or Holiday
- **Task Completion** - Mark tasks as complete/incomplete
- **Persistent Storage** - Tasks saved in browser localStorage

### 🎯 Score Tracking
- **Achievement Score** - Earn points for completing tasks
- **Real-time Updates** - Score updates as you complete tasks
- **Visual Display** - Beautiful score card in the header

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Install Dependencies**
```powershell
npm install
```

2. **Start Development Server**
```powershell
npm run dev
```

3. **Open in Browser**
Navigate to `http://localhost:5173` (or the port shown in terminal)

### Build for Production

```powershell
npm run build
```

The built files will be in the `dist` folder.

### Preview Production Build

```powershell
npm run preview
```

## 🎮 How to Use

### Adding a Task
1. Click on any date in the calendar
2. Fill in the task title (required)
3. Optionally add a description
4. Choose task type (Regular, Important, or Holiday)
5. Click "Save Task"

### Editing a Task
1. Click on an existing task in the calendar
2. Modify the details in the modal
3. Click "Update Task"

### Deleting a Task
1. Click on the task to edit
2. Click the trash icon button
3. Confirm deletion

### Completing Tasks
- Click the circle icon next to any task to mark it complete
- Completed tasks show a checkmark and strike-through
- Each completed task adds 15 points to your score

### Switching Themes
- Click the sun/moon icon in the top-right corner
- Theme preference is applied instantly

## 🛠️ Tech Stack

### Frontend Framework
- **React 18.2** - Component-based UI library
- **TypeScript 5.2** - Type-safe JavaScript

### Styling & Animation
- **Tailwind CSS 3.3** - Utility-first CSS framework
- **Framer Motion 10.16** - Production-ready animation library
- **Custom CSS3** - Advanced animations and glow effects

### Build Tools
- **Vite 5.0** - Lightning-fast build tool
- **PostCSS** - CSS transformation
- **Autoprefixer** - CSS vendor prefixes

### Icons
- **Lucide React** - Beautiful, consistent icon set

## 📁 Project Structure

```
Calender/
├── src/
│   ├── components/
│   │   ├── Calendar.tsx          # Main calendar grid component
│   │   ├── CalendarDay.tsx       # Individual day cell
│   │   ├── TaskModal.tsx         # Task creation/edit modal
│   │   └── FloatingOrbs.tsx      # Animated background orbs
│   ├── utils/
│   │   └── calendarUtils.ts      # Calendar logic & utilities
│   ├── types.ts                  # TypeScript type definitions
│   ├── App.tsx                   # Main app component
│   ├── main.tsx                  # App entry point
│   └── index.css                 # Global styles & animations
├── index.html                    # HTML entry point
├── package.json                  # Dependencies & scripts
├── tsconfig.json                 # TypeScript configuration
├── tailwind.config.js            # Tailwind CSS configuration
├── vite.config.ts                # Vite build configuration
└── README.md                     # This file
```

## 🎨 Design Features

### Color Scheme
- **Dark Theme**: Deep blues and teals with glowing accents
- **Light Theme**: Clean whites and soft teals
- **Accent Colors**: Teal (#14b8a6), Green (#10b981), Emerald (#34d399)

### Animations
- **Hover Effects**: Scale and glow on interactive elements
- **Transitions**: Smooth 300ms transitions throughout
- **Float Animation**: Gentle floating motion for orbs
- **Pulse Glow**: Pulsing glow effect on highlighted elements
- **Modal Animations**: Spring-based entrance/exit animations

### Responsive Design
- Fully responsive grid layout
- Touch-friendly on mobile devices
- Adaptive font sizes and spacing
- Mobile-optimized task display

## 🔧 Customization

### Changing Colors
Edit [tailwind.config.js](tailwind.config.js) to modify the color scheme:

```javascript
theme: {
  extend: {
    colors: {
      accent: {
        teal: '#14b8a6',    // Change to your color
        green: '#10b981',   // Change to your color
      }
    }
  }
}
```

### Modifying Animations
Edit [src/index.css](src/index.css) to adjust animation timings and effects.

### Task Scoring
Modify the score calculation in [src/App.tsx](src/App.tsx):

```typescript
setTotalScore(tasks.filter(t => t.completed).length * 15); // Change multiplier
```

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

Feel free to fork this project and customize it for your needs!

## 📄 License

This project is open source and available under the MIT License.

## 🎉 Acknowledgments

- Inspired by modern calendar design patterns
- Built with love using React and TypeScript
- Icons by Lucide React
- Animations powered by Framer Motion

---

**Enjoy using your modern calendar app! 🎊**

For questions or issues, feel free to open an issue on GitHub.
