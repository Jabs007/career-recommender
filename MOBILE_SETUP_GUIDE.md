# 📱 AI Career Roadmap Mobile App - Complete Setup Guide

This guide will walk you through setting up both the backend API and mobile application.

## 🏗️ Architecture Overview

```
┌─────────────────┐         ┌──────────────────┐         ┌─────────────────┐
│                 │         │                  │         │                 │
│  Mobile App     │ ◄─────► │  FastAPI Backend │ ◄─────► │  ML Models      │
│  (React Native) │   REST  │  (Python)        │         │  (Recommender)  │
│                 │   API   │                  │         │                 │
└─────────────────┘         └──────────────────┘         └─────────────────┘
```

## 📋 Prerequisites

### For Backend:
- Python 3.10+
- pip
- Virtual environment

### For Mobile App:
- Node.js 16+
- npm or yarn
- Expo CLI
- iOS Simulator (Mac) or Android Studio

## 🚀 Step-by-Step Setup

### Part 1: Backend API Setup

1. **Navigate to backend directory**:
```bash
cd mobile-backend
```

2. **Create and activate virtual environment**:
```bash
# Windows
python -m venv venv
.\venv\Scripts\activate

# Mac/Linux
python3 -m venv venv
source venv/bin/activate
```

3. **Install dependencies**:
```bash
pip install -r requirements.txt
```

4. **Start the backend server**:
```bash
python main.py
```

The API will be available at `http://localhost:8000`

5. **Test the API**:
Open your browser and visit:
- Health check: http://localhost:8000
- API docs: http://localhost:8000/docs

### Part 2: Mobile App Setup

1. **Navigate to mobile app directory**:
```bash
cd mobile-app
```

2. **Install dependencies**:
```bash
npm install
```

3. **Configure API endpoint**:

**For testing on physical device**, you need to use your computer's IP address:

- Find your IP address:
  - **Windows**: Run `ipconfig` and look for IPv4 Address
  - **Mac/Linux**: Run `ifconfig` or `ip addr`

- Edit `app.json` and update:
```json
"extra": {
  "apiUrl": "http://YOUR_IP_ADDRESS:8000"
}
```

Example: `"apiUrl": "http://192.168.1.100:8000"`

**For emulator/simulator**, you can use:
- iOS Simulator: `http://localhost:8000`
- Android Emulator: `http://10.0.2.2:8000`

4. **Start the Expo development server**:
```bash
npm start
```

5. **Run the app**:
   - Press `i` for iOS Simulator
   - Press `a` for Android Emulator
   - Scan QR code with Expo Go app on your phone

## 📱 Testing on Physical Device

1. Install **Expo Go** app from:
   - iOS: App Store
   - Android: Google Play Store

2. Make sure your phone and computer are on the **same WiFi network**

3. Update `app.json` with your computer's IP address (see step 3 above)

4. Scan the QR code shown in the terminal with:
   - iOS: Camera app
   - Android: Expo Go app

## 🔧 Troubleshooting

### Backend Issues

**Problem**: `ModuleNotFoundError: No module named 'models'`
**Solution**: Make sure you're running the backend from the project root directory, not from inside `mobile-backend/`

**Problem**: Port 8000 already in use
**Solution**: 
```bash
# Windows
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:8000 | xargs kill -9
```

### Mobile App Issues

**Problem**: Cannot connect to backend
**Solution**: 
- Verify backend is running
- Check firewall settings
- Use IP address instead of localhost for physical devices
- Ensure both devices are on same network

**Problem**: Metro bundler errors
**Solution**:
```bash
# Clear cache
npm start -- --clear

# Or
expo start -c
```

**Problem**: Module not found errors
**Solution**:
```bash
# Delete node_modules and reinstall
rm -rf node_modules
npm install
```

## 📊 API Endpoints

The backend exposes the following endpoints:

- `GET /` - Health check
- `POST /api/v1/recommendations` - Get career recommendations
- `GET /api/v1/departments` - List all departments
- `GET /api/v1/departments/{name}` - Get department details
- `GET /api/v1/programs/search` - Search programs
- `GET /api/v1/stats` - Get system statistics
- `GET /api/v1/grades` - Get available grade options

Full API documentation: http://localhost:8000/docs

## 🎨 App Features

### Home Screen
- Input KCSE results for all subjects
- Describe career interests in natural language
- Get personalized recommendations

### Results Screen
- View ranked program recommendations
- Filter by eligibility status
- See detailed program information
- View salary ranges and job market demand

### Explore Screen
- Browse programs by department
- Search for specific programs
- View platform statistics

## 🚢 Building for Production

### Android APK

1. Install EAS CLI:
```bash
npm install -g eas-cli
```

2. Login to Expo:
```bash
eas login
```

3. Configure build:
```bash
eas build:configure
```

4. Build APK:
```bash
eas build --platform android --profile preview
```

### iOS App

```bash
eas build --platform ios --profile preview
```

## 📝 Environment Variables

### Backend (.env)
```
API_HOST=0.0.0.0
API_PORT=8000
DEBUG=True
ALLOWED_ORIGINS=*
```

### Mobile App (app.json)
```json
"extra": {
  "apiUrl": "http://YOUR_IP:8000"
}
```

## 🔐 Security Notes

For production deployment:
1. Update CORS settings in backend to allow only your app's origin
2. Use HTTPS for API communication
3. Implement authentication and rate limiting
4. Store sensitive data securely

## 📚 Additional Resources

- [Expo Documentation](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/)
- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [React Native Paper](https://callstack.github.io/react-native-paper/)

## 🆘 Getting Help

If you encounter issues:
1. Check the troubleshooting section above
2. Review the API documentation at `/docs`
3. Check Expo logs for detailed error messages
4. Ensure all dependencies are installed correctly

## 🎉 Success Checklist

- [ ] Backend running at http://localhost:8000
- [ ] API docs accessible at http://localhost:8000/docs
- [ ] Mobile app dependencies installed
- [ ] API URL configured correctly
- [ ] App running on device/emulator
- [ ] Can submit KCSE results and get recommendations
- [ ] Can explore programs and departments

Congratulations! Your mobile app is now ready to use! 🚀
