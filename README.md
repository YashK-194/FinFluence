# FinFluence - Investment Social Media App

FinFluence is a mobile-first social media platform where YouTube influencers can discover and invest in startup ideas through a Tinder-like interface. Swipe right to invest, left to pass.

## Features

- 🔥 **Tinder-like Interface**: Swipe through investment opportunities
- 📱 **Mobile-First Design**: Optimized for mobile devices
- 🔐 **Firebase Authentication**: Secure login/signup
- 💼 **Investment Tracking**: Monitor your investments and portfolio
- 📊 **Trending Projects**: Discover hot investment opportunities
- 🔍 **Smart Search**: Find projects by category, creator, or keywords
- 📚 **Saved Projects**: Bookmark interesting opportunities
- 👤 **User Profiles**: Track investment history and performance

## Tech Stack

- **Frontend**: Next.js 15, React 19, Tailwind CSS
- **Authentication**: Firebase Auth
- **Database**: Firebase Firestore
- **Animations**: React Spring
- **Gestures**: @use-gesture/react
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Firebase project

### Installation

1. Clone the repository:

```bash
git clone <your-repo-url>
cd finfluence
```

2. Install dependencies:

```bash
npm install
```

3. Set up Firebase:

   - Create a new Firebase project at [https://console.firebase.google.com](https://console.firebase.google.com)
   - Enable Authentication (Email/Password)
   - Enable Firestore Database
   - Copy your Firebase configuration

4. Configure Environment Variables:

   - Copy the environment example file:

   ```bash
   cp .env.example .env.local
   ```

   - Open `.env.local` and replace the placeholder values with your actual Firebase configuration:

   ```bash
   NEXT_PUBLIC_FIREBASE_API_KEY=your-actual-api-key
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
   NEXT_PUBLIC_FIREBASE_APP_ID=your-app-id
   ```

5. Set up Firebase:

   - Create a new Firebase project at [https://console.firebase.google.com](https://console.firebase.google.com)
   - Enable Authentication (Email/Password)
   - Enable Firestore Database
   - Get your Firebase configuration from Project Settings > General > Your apps

6. Run the development server:

```bash
npm run dev
```

7. Open [http://localhost:3000](http://localhost:3000) in your browser

## Environment Variables

The application uses environment variables to keep sensitive information secure. All Firebase configuration and other sensitive data should be stored in `.env.local`.

### Required Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```bash
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your-api-key-here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=your-app-id-here
```

### Optional Environment Variables

```bash
# Firebase Analytics (Optional)
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=G-XXXXXXXXXX

# App Configuration
NEXT_PUBLIC_APP_NAME=FinFluence
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Security Notes

- Never commit `.env.local` or any file containing sensitive credentials to version control
- The `.env.example` file shows the structure but contains no real values
- All client-side Firebase config variables must start with `NEXT_PUBLIC_`
- Environment variables are validated on app startup to prevent runtime errors

## Firebase Setup

### Authentication

1. In Firebase Console, go to Authentication → Sign-in method
2. Enable "Email/Password" provider

### Firestore Database

1. Go to Firestore Database → Create database
2. Choose "Start in test mode" for development
3. The app will automatically create the necessary collections:
   - `users` - User profiles and data
   - `projects` - Investment opportunities
   - `investments` - User investment records

### Security Rules (Production)

For production, update your Firestore security rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can read and write their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }

    // All authenticated users can read projects
    match /projects/{projectId} {
      allow read: if request.auth != null;
    }

    // Users can manage their own investments
    match /investments/{investmentId} {
      allow read, write: if request.auth != null && request.auth.uid == resource.data.userId;
    }
  }
}
```

## App Structure

```
src/
├── app/                    # Next.js app router pages
│   ├── feed/              # Main swipe interface
│   ├── login/             # Login page
│   ├── signup/            # Registration page
│   ├── profile/           # User profile
│   ├── trending/          # Trending projects
│   ├── search/            # Search functionality
│   ├── saved/             # Bookmarked projects
│   └── layout.js          # Root layout
├── components/            # Reusable components
│   └── BottomNavbar.js   # Navigation component
├── contexts/              # React contexts
│   └── AuthContext.js    # Authentication context
└── lib/                   # Utilities
    └── firebase.js        # Firebase configuration
```

## Key Features Explained

### Swipe Interface

- Built with React Spring for smooth animations
- Gesture detection using @use-gesture/react
- Swipe right = invest, swipe left = pass
- Touch-friendly with visual feedback

### Authentication Flow

- Email/password authentication via Firebase
- Automatic redirects for authenticated/unauthenticated users
- Persistent login state across sessions

### Mobile-First Design

- Responsive design optimized for mobile
- Touch-friendly interface elements
- Safe area handling for iOS devices
- Progressive Web App ready

## Future Enhancements

- [ ] Video upload and streaming
- [ ] Real payment integration
- [ ] Push notifications
- [ ] Social features (following, comments)
- [ ] Advanced analytics
- [ ] Admin dashboard
- [ ] Multi-language support

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support, email support@finfluence.com or create an issue in the repository.
