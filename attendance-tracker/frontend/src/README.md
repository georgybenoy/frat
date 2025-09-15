# Classroom Attendance System

A modern, responsive web application for managing classroom attendance built with React, TypeScript, TailwindCSS, and Firebase.

## Features

- **Authentication**: Email/password and Google Sign-In support
- **Dashboard**: Real-time attendance statistics and recent activity
- **Student Enrollment**: Add new students with photo upload capability
- **Attendance Logs**: Filterable, sortable attendance records with CSV export
- **Camera Previews**: Live video feeds for entry and exit monitoring
- **Responsive Design**: Mobile-friendly interface with collapsible sidebar

## Folder Structure

```
src/
├── components/
│   ├── layout/           # Layout components
│   │   ├── Sidebar.tsx   # Navigation sidebar with app branding
│   │   ├── Topbar.tsx    # Top navigation bar with user info
│   │   └── MainLayout.tsx # Main layout wrapper component
│   ├── common/           # Reusable UI components
│   │   ├── Button.tsx    # Customizable button component
│   │   ├── Input.tsx     # Form input with label and error handling
│   │   ├── Card.tsx      # Content card with rounded corners and shadow
│   │   └── Table.tsx     # Sortable data table component
│   ├── dashboard/        # Dashboard-specific components
│   │   └── StatsCard.tsx # Colored stat cards for metrics display
│   ├── students/         # Student management components
│   │   ├── EnrollmentForm.tsx # Student enrollment form
│   │   └── PhotoUpload.tsx    # Photo upload with preview functionality
│   └── ui/               # ShadCN UI components (pre-built)
├── pages/
│   ├── Login.tsx         # Authentication page with email/Google login
│   ├── Dashboard.tsx     # Main dashboard with attendance overview
│   ├── StudentEnrollment.tsx # Student enrollment page
│   ├── AttendanceLogs.tsx    # Attendance records management
│   └── CameraPreviews.tsx    # Live camera feed monitoring
├── api/
│   └── firebase.ts       # Firebase configuration and initialization
├── styles/
│   └── globals.css       # Global styles and Tailwind configuration
├── App.tsx               # Main application component with routing
└── main.tsx              # Application entry point
```

## Component Details

### Layout Components (`components/layout/`)
- **Sidebar**: Navigation menu with app logo, navigation links, and version info
- **Topbar**: Header bar showing page title, current date, notifications, and user avatar
- **MainLayout**: Responsive layout wrapper handling sidebar visibility on mobile

### Common Components (`components/common/`)
- **Button**: Flexible button with multiple variants (primary, secondary, outline, ghost)
- **Input**: Form input with integrated label and error message display
- **Card**: Content container with consistent styling and shadow effects
- **Table**: Data table with sorting functionality and responsive design

### Dashboard Components (`components/dashboard/`)
- **StatsCard**: Colored metric cards for displaying attendance statistics

### Student Components (`components/students/`)
- **EnrollmentForm**: Complete form for adding new students with validation
- **PhotoUpload**: Drag-and-drop photo upload with image preview functionality

### Pages (`pages/`)
- **Login**: Authentication interface with email/password and Google Sign-In
- **Dashboard**: Overview page with attendance stats and recent activity
- **StudentEnrollment**: Student registration interface
- **AttendanceLogs**: Attendance record management with filtering and CSV export
- **CameraPreviews**: Live camera feed monitoring for entry/exit points

## Design System

### Colors
- **Primary**: Blue (#3B82F6) for interactive elements
- **Success**: Green (#10B981) for positive states
- **Warning**: Yellow (#F59E0B) for caution states
- **Error**: Red (#EF4444) for error states
- **Background**: Light gray (#F9FAFB) for page background

### Typography
- **Font**: Inter (sans-serif)
- **Headings**: Medium weight with appropriate sizing
- **Body**: Normal weight for readability

### Layout
- **Cards**: Highly rounded corners (rounded-2xl) with subtle shadows
- **Spacing**: Consistent 6-unit spacing system
- **Responsive**: Mobile-first approach with collapsible sidebar

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Firebase**
   - Update `/api/firebase.ts` with your Firebase project credentials
   - Enable Authentication and Firestore in your Firebase console

3. **Run Development Server**
   ```bash
   npm run dev
   ```

4. **Demo Credentials**
   - Email: demo@example.com
   - Password: demo123

## Technology Stack

- **React 18** with TypeScript for type-safe development
- **TailwindCSS** for utility-first styling
- **Firebase** for authentication and data storage
- **Lucide React** for consistent iconography
- **Modern Web APIs** for camera access and file handling

## Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

Note: Camera functionality requires HTTPS in production environments.