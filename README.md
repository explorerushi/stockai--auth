# Firebase Authentication App

A complete React application with Firebase Authentication for login and signup functionality.

## 📋 Features

- ✅ Email/Password authentication
- ✅ Login and signup forms
- ✅ Real-time auth state management
- ✅ Automatic redirect after successful authentication
- ✅ Error handling with user-friendly messages
- ✅ Modern, responsive design
- ✅ Beautiful gradient backgrounds
- ✅ Loading states and animations

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- A Firebase account

### Installation

1. **Extract the zip file and navigate to the project:**
   ```bash
   cd firebase-auth-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Setup Firebase:**
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Create a new project or select an existing one
   - Navigate to **Authentication → Sign-in method**
   - Enable **Email/Password** authentication
   - Go to **Project Settings → Your apps → Web app**
   - Copy your Firebase configuration

4. **Add Firebase Credentials:**
   - Open `src/firebase.js`
   - Replace the `firebaseConfig` object with your credentials
   ```javascript
   const firebaseConfig = {
     apiKey: "YOUR_API_KEY_HERE",
     authDomain: "YOUR_AUTH_DOMAIN_HERE",
     projectId: "YOUR_PROJECT_ID_HERE",
     storageBucket: "YOUR_STORAGE_BUCKET_HERE",
     messagingSenderId: "YOUR_MESSAGING_SENDER_ID_HERE",
     appId: "YOUR_APP_ID_HERE"
   };
   ```

5. **Start the development server:**
   ```bash
   npm run dev
   ```

6. **Open your browser:**
   The app will automatically open at `http://localhost:3000`

## 📁 Project Structure

```
firebase-auth-app/
├── src/
│   ├── components/
│   │   ├── LoginForm.jsx       # Login component
│   │   ├── SignupForm.jsx      # Signup component
│   │   └── SetupInstructions.jsx # Setup guide
│   ├── App.jsx                 # Main app component
│   ├── firebase.js             # Firebase configuration
│   ├── main.jsx                # React entry point
│   └── index.css               # Styling
├── public/                     # Static files
├── index.html                  # HTML template
├── vite.config.js              # Vite configuration
├── package.json                # Dependencies
└── README.md                   # This file
```

## 🎨 Features Explained

### Login Page
- Clean, modern interface with blue gradient background
- Email and password input fields
- Error handling for invalid credentials
- Link to switch to signup page
- Automatic redirect to `https://vercel.com/explorerushis-projects` after successful login

### Signup Page
- Beautiful purple gradient background
- Email, password, and confirm password fields
- Password validation (minimum 6 characters)
- Password matching verification
- Error handling for various scenarios
- Link to switch to login page
- Automatic redirect after successful registration

### Setup Instructions
- Collapsible section with Firebase setup steps
- Links to Firebase Console
- Clear instructions for getting credentials
- Helpful tips and warnings

## 🔧 Available Scripts

### Development Server
```bash
npm run dev
```
Starts the development server at `http://localhost:3000`

### Build for Production
```bash
npm run build
```
Creates an optimized production build in the `dist` folder

### Preview Production Build
```bash
npm run preview
```
Serves the production build locally

## 🔒 Security

- **Never commit `.env` files** to version control
- **Keep your Firebase credentials safe** - Never share them publicly
- **Add authorized domains** in Firebase Console → Authentication → Settings
- **Setup Firebase security rules** for production use

## 🚀 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Click "New Project" and import your repository
4. Add environment variables in project settings
5. Click "Deploy"

### Deploy to Netlify

1. Push your code to GitHub
2. Go to [Netlify](https://netlify.com)
3. Click "New site from Git" and select your repository
4. Set build command to `npm run build`
5. Set publish directory to `dist`
6. Add environment variables in build settings
7. Click "Deploy"

## 📝 Environment Variables

Create a `.env.local` file in the root directory (optional for development):

```
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

## 🐛 Troubleshooting

### Firebase Configuration Error
- Make sure you've replaced the config in `src/firebase.js` with your actual credentials
- Check that Email/Password authentication is enabled in Firebase Console

### Port Already in Use
- The default port is 3000. If it's in use, Vite will use the next available port
- You can also specify a port: `npm run dev -- --port 3001`

### Build Fails
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again
- Then run `npm run build`

## 📚 Learn More

- [React Documentation](https://react.dev)
- [Firebase Authentication](https://firebase.google.com/docs/auth)
- [Vite Documentation](https://vitejs.dev)

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Support

For issues or questions, please check:
1. Firebase Console settings
2. Browser console for error messages
3. Network tab to check API calls

---

**Created:** November 2025  
**Last Updated:** November 2025
