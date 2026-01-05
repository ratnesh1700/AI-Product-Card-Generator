# Quick Start Guide

## Get Your OpenAI API Key

1. Go to https://platform.openai.com/api-keys
2. Sign up or log in
3. Create a new API key
4. Copy the key (you won't be able to see it again!)

## Setup (5 minutes)

### 1. Add Your API Key
```bash
cd server
nano .env  # or use any text editor
```

Add your OpenAI API key:
```
OPENAI_API_KEY=sk-your-actual-key-here
PORT=3001
```

### 2. Start the Backend
Open Terminal 1:
```bash
cd server
npm start
```

You should see:
```
Server running on http://localhost:3001
OpenAI API Key configured: Yes
```

### 3. Start the Frontend
Open Terminal 2:
```bash
cd client
npm run dev
```

You should see:
```
VITE v5.x.x ready in xxx ms
➜ Local: http://localhost:5173/
```

### 4. Open the App
Open your browser to: **http://localhost:5173**

## Try It Out

1. Enter a product name: `Wireless Headphones`
2. Enter a category: `Electronics`
3. Click "✨ Generate Details"
4. See the magic! ✨

## Troubleshooting

**Problem**: "OpenAI API key not configured" error
- **Solution**: Make sure you added your API key to `server/.env`

**Problem**: "Failed to fetch" error
- **Solution**: Make sure the backend server is running on port 3001

**Problem**: Port already in use
- **Solution**: Change the PORT in `server/.env` to another number like 3002

## What's Next?

Check out the main `README.md` for:
- Complete documentation
- Architecture details
- Design choices explanation
- Security considerations

Enjoy building amazing product cards! 🚀
