# 🔐 Secret Chat Application

A secure, real-time 1:1 chat web application disguised as a news website with hidden chat functionality.

## 🌟 Features

### 🗞️ News Website (Front Cover)
- **10 Mock News Headlines**: Professional-looking news interface
- **Interactive News Cards**: Click to read detailed articles
- **Responsive Design**: Modern, dark theme UI

### 🔐 Secret Chat System
- **Hidden Unlock**: Click the 5th news item 5 times to access chat
- **No Visual Clues**: Completely secret mechanism
- **Reset on Return**: Need 5 clicks every time you return from chat

### 💬 Chat Features
- **Real-time Messaging**: Socket.IO powered instant communication
- **User Authentication**: JWT-based secure login/registration
- **Contact Management**: See and chat with other users
- **Message History**: Persistent conversation storage
- **Fake Notifications**: All notifications show "Weather News: Seems to be 30 Degree"

### 🚨 Security & Privacy
- **Inactivity Detection**: Auto-redirects to news page when:
  - User switches tabs/apps
  - User switches windows
  - 30 seconds of inactivity
  - Phone locks or browser changes
- **Hidden Message Content**: Notifications never reveal actual messages
- **Secure Backend**: Helmet, CORS, rate limiting, input validation

## 🏗️ Architecture

```
├── backend/                 # Node.js + Express + Socket.IO
│   ├── src/
│   │   ├── app.js          # Express app configuration
│   │   ├── server.js       # HTTP server + Socket.IO
│   │   ├── socket.js       # Real-time communication
│   │   ├── config.js       # Environment configuration
│   │   ├── routes/         # API endpoints
│   │   ├── models/         # MongoDB schemas
│   │   ├── middleware/     # Auth, validation, security
│   │   └── seed.js         # Database seeding
│   └── package.json
├── frontend/                # React + Vite
│   ├── src/
│   │   ├── pages/          # Home (News), Chat, Login, Register
│   │   ├── components/     # MessageList, MessageInput
│   │   ├── api/            # HTTP client functions
│   │   ├── utils/          # Socket connection utility
│   │   └── styles.css      # Complete styling
│   └── package.json
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js (>=14.17.3)
- MongoDB Atlas account (or local MongoDB)
- Git

### 1. Clone & Setup
```bash
git clone <your-repo-url>
cd chat-app
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create `.env` file:
```env
PORT=4000
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/database
JWT_SECRET=your-secret-key
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
BCRYPT_SALT_ROUNDS=12
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
```

### 4. Database Seeding
```bash
cd ../backend
npm run seed
```
This creates two test users:
- `alice@example.com` / `Test1234!`
- `bob@example.com` / `Test1234!`

### 5. Run Application
```bash
# Terminal 1 - Backend
cd backend
npm start

# Terminal 2 - Frontend  
cd frontend
npm run dev
```

Access at: `http://localhost:5173`

## 🎯 How to Use

### 1. **Access the News Site**
- Open `http://localhost:5173`
- You'll see a professional news website

### 2. **Unlock Secret Chat**
- Click the 5th news item "No Application Revolutionizes Technology" **5 times**
- No popups or interruptions - just click 5 times
- You'll be silently redirected to the chat page

### 3. **Use the Chat**
- Login with test credentials
- Start chatting with other users
- All notifications show fake weather updates

### 4. **Return to News**
- Use "Back to News" button
- Or get auto-redirected due to inactivity
- Need 5 clicks again to re-enter chat

## 🔧 Configuration

### Environment Variables
- `PORT`: Backend server port (default: 4000)
- `MONGO_URI`: MongoDB connection string
- `JWT_SECRET`: Secret for JWT tokens
- `FRONTEND_URL`: Frontend URL for CORS
- `BCRYPT_SALT_ROUNDS`: Password hashing rounds

### Security Features
- **Helmet**: HTTP security headers
- **CORS**: Cross-origin resource sharing
- **Rate Limiting**: Login/register protection
- **Input Validation**: Sanitized user inputs
- **JWT Authentication**: Secure token-based auth

## 🛠️ Development

### Backend Scripts
- `npm start`: Start production server
- `npm run dev`: Start development server with nodemon
- `npm run seed`: Seed database with test users

### Frontend Scripts
- `npm run dev`: Start Vite development server
- `npm run build`: Build for production
- `npm run preview`: Preview production build

## 📱 Browser Support
- Modern browsers with ES6+ support
- Mobile responsive design
- Notification API support for alerts

## 🔒 Privacy Features
- **Fake Notifications**: Never reveal message content
- **Inactivity Detection**: Auto-logout for privacy
- **No Click Tracking**: Hidden unlock mechanism
- **Secure Storage**: JWT tokens in localStorage

## 🎨 Customization
- Modify `mockNews` array in `frontend/src/pages/Home.jsx`
- Change notification text in `frontend/src/pages/Chat.jsx`
- Update styling in `frontend/src/styles.css`
- Modify inactivity timeout in Chat component

## 🚨 Troubleshooting

### Common Issues
1. **CORS Errors**: Ensure backend CORS allows frontend origin
2. **MongoDB Connection**: Check connection string and network access
3. **Port Conflicts**: Change PORT in .env if 4000 is busy
4. **Node Version**: Ensure Node.js >=14.17.3

### Debug Mode
```bash
# Backend with detailed logging
cd backend
NODE_ENV=development npm run dev

# Frontend with console logs
cd frontend
npm run dev
```

## 📄 License
This project is for educational and personal use.

## 🤝 Contributing
Feel free to submit issues and enhancement requests!

---

**Remember**: The chat feature is completely hidden! Only those who know the secret can access it. 🎭

