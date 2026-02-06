# AI Career Roadmap Mobile App

React Native mobile application for the AI Career Roadmap Recommender system.

## 📱 Features

- **Career Recommendations**: Get personalized program recommendations based on KCSE results and career interests
- **Eligibility Checking**: Automatic validation of academic requirements
- **Program Exploration**: Browse and search through 1,500+ programs
- **Department Insights**: Explore different career fields and departments
- **Job Market Data**: View salary ranges and market demand
- **Cross-Platform**: Works on both iOS and Android

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator (for Mac) or Android Studio (for Android development)

### Installation

1. Install dependencies:
```bash
cd mobile-app
npm install
```

2. Configure API endpoint:
Edit `app.json` and update the `extra.apiUrl` to point to your backend:
```json
"extra": {
  "apiUrl": "http://YOUR_IP_ADDRESS:8000"
}
```

**Note**: For testing on a physical device, use your computer's local IP address instead of `localhost`.

3. Start the development server:
```bash
npm start
```

4. Run on your device:
   - **iOS**: Press `i` in the terminal or scan the QR code with the Expo Go app
   - **Android**: Press `a` in the terminal or scan the QR code with the Expo Go app
   - **Web**: Press `w` in the terminal

## 📦 Building for Production

### Android APK

```bash
npm install -g eas-cli
eas build --platform android --profile preview
```

### iOS

```bash
eas build --platform ios --profile preview
```

## 🛠️ Tech Stack

- **React Native** - Mobile framework
- **Expo** - Development platform
- **React Navigation** - Navigation library
- **React Native Paper** - UI component library
- **Axios** - HTTP client
- **Expo Vector Icons** - Icon library

## 📱 Screens

1. **Home Screen**: Input KCSE results and career interests
2. **Results Screen**: View personalized recommendations with filtering
3. **Explore Screen**: Browse programs and departments

## 🔧 Configuration

The app connects to the FastAPI backend. Make sure the backend is running before using the app.

Backend URL can be configured in `app.json`:
```json
"extra": {
  "apiUrl": "http://localhost:8000"
}
```

## 📄 License

MIT License
