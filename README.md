# React Developer Machine Test

A production-ready React application featuring Firebase Phone Authentication, Redux State Management, and a modern, responsive UI built with Tailwind CSS.

## Technology Stack

- **Framework**: React + Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **State Management**: Redux Toolkit + Redux Thunk
- **Form Handling**: React Hook Form
- **Routing**: React Router DOM
- **Authentication**: Firebase Phone Authentication
- **Database**: Firebase Firestore
- **Icons**: Lucide React
- **Notifications**: React Hot Toast

## Features

1. **Phone Authentication Flow**: Request OTP, verify OTP, with loading states and error handling.
2. **User Existence Check**: Automatically routes verified users to their Home Dashboard or Registration page.
3. **Registration Screen**: Captures Full Name and Email with real-time validation.
4. **Home Dashboard**: Displays user profile information and account status.
5. **Auto Login**: Firebase auth state listener persists user sessions across reloads.
6. **Protected Routes**: Restricts unauthorized access to private pages.
7. **Premium UI/UX**: Soft shadows, rounded corners, dynamic glassmorphism cards, and responsive design.

## Folder Structure

```
src/
├── components/     # Reusable UI components
├── pages/          # Application screens (Login, Otp, Registration, Home)
├── routes/         # Protected and Public route wrappers
├── redux/          # Redux Toolkit store, slices, and async thunks
├── firebase/       # Firebase initialization and config
├── types/          # TypeScript interfaces and global declarations
├── assets/         # Static assets like images/icons
├── utils/          # Utility functions
├── hooks/          # Custom React hooks
└── layouts/        # Layout components
```

## Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Variables**
   Create a `.env` file in the root directory and add your Firebase configuration:
   ```env
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   ```

3. **Firebase Setup**
   - Go to the [Firebase Console](https://console.firebase.google.com/).
   - Create a new project and add a Web App.
   - Enable **Phone Authentication** in the Authentication > Sign-in method section.
   - Add Test Phone Numbers (e.g., Phone: `+919876543210`, OTP: `123456`).
   - Create a **Firestore Database** and set rules to allow authenticated users to read/write their own data.

4. **Run the Development Server**
   ```bash
   npm run dev
   ```

## Testing

Use the designated Firebase test phone numbers to bypass actual SMS delivery during development.
Example Test Credentials:
- **Phone Number**: +91 98765 43210
- **OTP**: 123456

## Code Quality

- Strict TypeScript types applied everywhere.
- Clean and scalable file structure.
- Loading states handled properly via Redux.
- Centralized Async actions using Redux Thunks.
- Responsive Mobile-First Design.
