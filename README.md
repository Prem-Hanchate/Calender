# 🗓️ Modern Calendar Application

A beautiful, feature-rich calendar application with stunning UI, comprehensive task management, security features, and productivity tools. Built with React, TypeScript, and Tailwind CSS.

![Calendar App](https://img.shields.io/badge/React-18.2-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5.2-blue) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.3-teal)

## 🎉 What's New (January 2026)

- ✅ **Subtasks/Checklist** - Break down tasks into smaller steps with progress tracking
- ⌨️ **Keyboard Shortcuts** - Speed up your workflow with 7+ keyboard shortcuts
- 📊 **Progress Visualization** - Visual progress bars for subtask completion
- 🚀 **Performance Improvements** - Enhanced code structure and error handling
- 📖 **Comprehensive Documentation** - PROJECT_ANALYSIS.md with future roadmap

## ✨ Features

### 🎨 Modern UI Design
- **Dark & Light Themes** - Toggle between beautiful dark and light modes with smooth transitions
- **Glow Effects** - Stunning glowing elements and hover animations
- **Floating Orbs** - Animated background orbs for visual appeal
- **Responsive Design** - Works perfectly on desktop and mobile devices
- **Smooth Animations** - Framer Motion animations throughout the app

### 📅 Calendar Features
- **Interactive Calendar Grid** - Click any date to add or view tasks
- **Month Navigation** - Easily browse through different months
- **Current Day Highlight** - Today's date is clearly marked
- **Visual Task Indicators** - See all tasks at a glance on calendar dates
- **Proper Day Alignment** - Months start on correct weekdays

### ✅ Task Management
- **Full CRUD Operations** - Add, edit, delete, and complete tasks
- **Task Priorities** - Low, Medium, High priority levels with color coding (Blue, Yellow, Red)
- **Task Categories** - Organize tasks by custom categories (Work, Personal, Health, Shopping)
- **Task Types** - Regular, Important, and Holiday task types
- **Due Time** - Set specific times for tasks
- **Task Descriptions** - Add detailed notes to each task
- **Completion Tracking** - Mark tasks as complete/incomplete with timestamps
- **Score System** - Earn 15 points per completed task
- **Subtasks/Checklist** - 🆕 Add checklist items to your tasks with progress tracking

### ⌨️ Keyboard Shortcuts (NEW!)
- **Ctrl+N** - Create new task for today
- **Ctrl+T** - Go to today's date
- **Ctrl+K** - Open Pomodoro timer
- **Ctrl+L** - Lock/Unlock calendar
- **Ctrl+D** - Toggle dark/light theme
- **Ctrl+E** - Export tasks
- **?** - Show all keyboard shortcuts

### 🔍 Search & Filter
- **Real-time Search** - Search tasks by title or description
- **Filter by Status** - Show All, Completed, or Incomplete tasks
- **Filter by Type** - Filter by Regular, Important, or Holiday tasks
- **Filter by Priority** - Filter by Low, Medium, or High priority
- **Filter by Category** - Filter by specific categories
- **Multiple Filters** - Combine multiple filters simultaneously
- **Clear All Filters** - Quick reset of all active filters

### 🎯 Productivity Tools
- **Pomodoro Timer** - Built-in focus timer for better productivity
  - 25-minute work sessions
  - 5-minute break sessions
  - Visual progress indicator
  - Notification alerts when timer completes
  - Floating widget design

### 🔔 Notifications & Reminders
- **Browser Notifications** - Get notified about upcoming tasks
- **Reminder Options** - Set reminders (15min, 30min, 1hr, 1 day before due time)
- **Permission Request** - Automatic notification permission handling
- **Timer Alerts** - Pomodoro timer completion notifications

### 🎨 Drag & Drop
- **Drag Tasks Between Dates** - Easily reschedule tasks by dragging
- **Visual Feedback** - Smooth drag animations
- **Touch Support** - Works on touch-enabled devices

### 💾 Data Management
- **Export Tasks** - Download all tasks as JSON format
- **Import Tasks** - Import tasks from JSON files
- **Local Storage** - Automatic saving of all data
- **Data Backup** - Export for backup purposes
- **Merge Imports** - Imported tasks merge with existing ones

### 🔒 Security & Privacy
- **Password Protection** - Secure your calendar with a password
- **Lock/Unlock Feature** - Manually lock the calendar anytime
- **Password Hashing** - Secure SHA-256 password encryption
- **Auto-Lock** - Automatically locks after 15 minutes of inactivity
- **Activity Monitoring** - Prevents auto-lock during active use
- **Show/Hide Password** - Toggle password visibility
- **CryptoJS Encryption** - Encrypted storage for sensitive data
- **Local Data Only** - All data stays on your device

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Installation Steps

1. **Clone the Repository**
```bash
git clone https://github.com/Prem-Hanchate/Calender.git
cd Calender
```

2. **Install Dependencies**
```bash
npm install
```

3. **Start Development Server**
```bash
npm run dev
```

4. **Open in Browser**
Navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## 🎮 How to Use

### Basic Task Management

**Adding a Task:**
1. Click on any date in the calendar (or press **Ctrl+N** for today)
2. Fill in task details:
   - Title (required)
   - Description (optional)
   - Priority: Low, Medium, or High
   - Category: Select existing or create new
   - Due Time (optional)
   - Reminder (optional)
   - Type: Regular, Important, or Holiday
   - **Subtasks**: Add checklist items with progress tracking
3. Click "Save Task"

**Working with Subtasks (NEW!):**
1. In the task modal, find the "Subtasks" section
2. Type a subtask title and press Enter or click +
3. Check/uncheck subtasks to track progress
4. See completion percentage in real-time
5. Delete subtasks with the trash icon

**Editing a Task:**
1. Click on an existing task
2. Modify any details including subtasks
3. Click "Update Task"

**Deleting a Task:**
1. Click on a task to open edit modal
2. Click the trash icon
3. Task is removed permanently

**Completing Tasks:**
- Click the circle icon next to any task
- Completed tasks show checkmark and strike-through
- Earn 15 points per completed task

### Search and Filter

**Search Tasks:**
- Type in the search bar to find tasks by title or description
- Results update in real-time as you type

**Apply Filters:**
1. Click "Filters" button to show filter options
2. Select status: All, Completed, or Incomplete
3. Choose task types, priorities, or categories
4. Multiple filters work simultaneously
5. Click "Clear All Filters" to reset

### Drag and Drop
1. Click and hold on any task
2. Drag it to a different date
3. Release to reschedule the task

### Pomodoro Timer

**Start a Session:**
1. Click the Timer icon in header
2. Choose "Work" (25 min) or "Break" (5 min)
3. Click "Start" button
4. Timer alerts when complete

**Timer Controls:**
- Pause/Resume anytime
- Reset to restart session
- Close widget when not in use

### Import/Export Data

**Export Tasks:**
1. Click the Download icon (or press **Ctrl+E**)
2. Tasks saved as JSON file
3. Filename includes current date

**Import Tasks:**
1. Click the Upload icon
2. Select JSON file from your device
3. Imported tasks merge with existing ones

### Keyboard Shortcuts (NEW!)

Press **?** anytime to view all shortcuts, or use these common ones:
- **Ctrl+N**: Create new task for today
- **Ctrl+T**: Jump to today's date
- **Ctrl+K**: Open Pomodoro timer
- **Ctrl+L**: Lock/Unlock calendar
- **Ctrl+D**: Toggle dark/light theme
- **Ctrl+E**: Export all tasks
3. Imported tasks merge with existing ones

### Security Features

**Set Password:**
1. Click Settings icon in header
2. Enter a new password
3. Password is hashed and stored securely

**Lock Calendar:**
1. Click Lock icon (password required)
2. Calendar locks immediately
3. Enter password to unlock and access

**Auto-Lock:**
- Automatically locks after 15 minutes of inactivity
- Activity tracking prevents lock during active use

## 🛠️ Tech Stack

### Core Technologies
- **React 18.2** - Modern component-based UI library
- **TypeScript 5.2** - Type-safe JavaScript with enhanced developer experience

### Styling & Animation
- **Tailwind CSS 3.3** - Utility-first CSS framework for rapid styling
- **Framer Motion 10.16** - Production-ready animation library
- **Custom CSS3** - Advanced animations and glow effects

### Functionality Libraries
- **@dnd-kit/core** - Smooth drag and drop functionality
- **date-fns** - Lightweight date manipulation and formatting
- **crypto-js** - Encryption and secure password hashing

### Build Tools
- **Vite 5.0** - Lightning-fast build tool and dev server
- **PostCSS** - CSS transformation and optimization
- **Autoprefixer** - Automatic CSS vendor prefixes

### UI Components
- **Lucide React** - Beautiful, consistent icon library

## 📁 Project Structure

```
Calender/
├── public/
│   └── calendar-icon.svg         # App favicon
├── src/
│   ├── components/
│   │   ├── Calendar.tsx          # Main calendar grid
│   │   ├── CalendarDay.tsx       # Individual day cell
│   │   ├── FloatingOrbs.tsx      # Animated background orbs
│   │   ├── MonthGrid.tsx         # Month view component
│   │   ├── WeekView.tsx          # Week view component
│   │   ├── PomodoroTimer.tsx     # Productivity timer
│   │   ├── SearchBar.tsx         # Search and filter UI
│   │   ├── SecurityLock.tsx      # Password lock screen
│   │   ├── TaskList.tsx          # Task list display
│   │   ├── TaskModal.tsx         # Task creation/edit modal
│   │   ├── ViewSelector.tsx      # View switching controls
│   │   ├── SubtasksEditor.tsx    # 🆕 Subtask management component
│   │   └── KeyboardShortcutsModal.tsx  # 🆕 Shortcuts help modal
│   ├── utils/
│   │   ├── calendarUtils.ts      # Calendar logic and date utilities
│   │   ├── filterUtils.ts        # Search and filter logic
│   │   ├── indianFestivals.ts    # Festival data
│   │   ├── notificationUtils.ts  # Browser notifications
│   │   ├── securityUtils.ts      # Encryption and authentication
│   │   └── keyboardShortcuts.ts  # 🆕 Keyboard shortcuts utility
│   ├── App.tsx                   # Main app component
│   ├── main.tsx                  # App entry point
│   ├── types.ts                  # TypeScript type definitions
│   ├── index.css                 # Global styles and animations
│   └── vite-env.d.ts            # Vite type declarations
├── PROJECT_ANALYSIS.md           # 🆕 Comprehensive project analysis
├── FEATURES.md                   # Feature documentation
├── IMPLEMENTATION_SUMMARY.md     # Implementation details
├── index.html                    # HTML entry point
├── package.json                  # Dependencies and scripts
├── tsconfig.json                 # TypeScript configuration
├── tailwind.config.js            # Tailwind CSS configuration
├── vite.config.ts                # Vite build configuration
└── README.md                     # Project documentation
```

## 🎯 Key Features Explained

### Priority System
- **High Priority (Red)**: Urgent tasks that need immediate attention
- **Medium Priority (Yellow)**: Important tasks with moderate urgency
- **Low Priority (Blue)**: Tasks that can be completed when time permits

### Category System
- **Pre-defined Categories**: Work, Personal, Health, Shopping
- **Custom Categories**: Create new categories on-the-fly
- **Multi-Category Filtering**: View tasks from specific categories
- **Color-Coded**: Easy visual identification

### Reminder System
- **Flexible Timing**: 15 minutes, 30 minutes, 1 hour, or 1 day before
- **Browser Notifications**: Native notification support
- **Permission Handling**: Automatic permission request on first use
- **Task Due Time Integration**: Reminders based on set due times

### Security Architecture
- **SHA-256 Hashing**: Industry-standard password encryption
- **Auto-Lock Timer**: Configurable 15-minute inactivity timeout
- **Activity Detection**: Smart tracking prevents premature locking
- **Local Encryption**: CryptoJS encryption for sensitive data
- **No External Storage**: All data remains on your device

## 🔧 Customization

### Change Theme Colors
Edit [tailwind.config.js](tailwind.config.js):
```javascript
theme: {
  extend: {
    colors: {
      accent: {
        teal: '#14b8a6',  // Primary accent
        green: '#10b981', // Secondary accent
      }
    }
  }
}
```

### Adjust Auto-Lock Time
In [src/utils/securityUtils.ts](src/utils/securityUtils.ts):
```typescript
autoLockMinutes: 15, // Change to desired minutes (e.g., 30, 60)
```

### Modify Task Score Points
In [src/App.tsx](src/App.tsx):
```typescript
setTotalScore(tasks.filter(t => t.completed).length * 15); 
// Change 15 to your preferred points per task
```

### Add Custom Categories
In [src/App.tsx](src/App.tsx):
```typescript
const [categories, setCategories] = useState<string[]>([
  'Work', 'Personal', 'Health', 'Shopping', 'Your Custom Category'
]);
```

### Adjust Animation Speed
In [src/index.css](src/index.css), modify animation timings:
```css
transition: all 0.3s ease; /* Change 0.3s to preferred duration */
```

## 📱 Browser Compatibility

| Browser | Support |
|---------|---------|
| Chrome  | ✅ Latest |
| Firefox | ✅ Latest |
| Safari  | ✅ Latest |
| Edge    | ✅ Latest |
| Mobile Browsers | ✅ Supported |

## 🔐 Privacy & Data Security

- ✅ All data stored locally in your browser
- ✅ No external servers or cloud storage
- ✅ No tracking or analytics
- ✅ Export your data anytime
- ✅ Password never leaves your device
- ✅ Encrypted storage for sensitive information
- ✅ Complete control over your data

## 🚀 Performance Features

- ⚡ Lightning-fast initial load with Vite
- ⚡ Optimized animations with Framer Motion
- ⚡ Efficient React rendering and updates
- ⚡ LocalStorage for instant data access
- ⚡ Minimal bundle size for quick downloads
- ⚡ Lazy loading for better performance

## 📋 Project Analysis & Roadmap

For a comprehensive analysis of the project's strengths, areas for improvement, and future development roadmap, see [PROJECT_ANALYSIS.md](PROJECT_ANALYSIS.md).

**Key Highlights:**
- ⭐ **Overall Rating**: 4/5 stars
- ✅ **Excellent**: UI/UX, Core functionality, Code structure
- 🚀 **Coming Soon**: Recurring tasks, Collaborative features, Time tracking, Advanced analytics
- 📊 **Future Plans**: Backend integration, Mobile PWA, AI features

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Fork this repository
- Create feature branches
- Submit pull requests
- Report bugs or issues
- Suggest new features

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🎉 Acknowledgments

- Built with ❤️ using React and TypeScript
- Styled with Tailwind CSS
- Icons provided by Lucide React
- Animations powered by Framer Motion
- Drag & Drop by dnd-kit
- Security by CryptoJS

## 📧 Contact

For questions, suggestions, or issues, please:
- Open an issue on [GitHub](https://github.com/Prem-Hanchate/Calender/issues)
- Submit a pull request
- Reach out via GitHub

---

**Made with 💙 by Prem Hanchate**

**Enjoy your modern calendar app! 🎊**
