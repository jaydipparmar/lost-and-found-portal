# Quick Start Guide

Follow these steps to run the Campus Lost & Found Portal on your local machine.

## Prerequisites

Before starting, make sure you have installed:
- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (local installation) OR **MongoDB Atlas** account (free)

Check if Node.js is installed:
```bash
node --version
npm --version
```

---

## Step 1: Install Dependencies

### Backend Dependencies

1. Open terminal/command prompt
2. Navigate to backend folder:
   ```bash
   cd backend
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

### Frontend Dependencies

1. Open a NEW terminal/command prompt window
2. Navigate to frontend folder:
   ```bash
   cd frontend
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

---

## Step 2: Setup MongoDB

### Option A: MongoDB Atlas (Cloud - Recommended for Beginners)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up for free account
3. Create a free cluster
4. Create database user (username and password)
5. Whitelist IP: Click "Allow Access from Anywhere" (0.0.0.0/0)
6. Get connection string:
   - Click "Connect" → "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database password
   - Example: `mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/campus-lost-found?retryWrites=true&w=majority`

### Option B: Local MongoDB

1. Install MongoDB locally: [Download](https://www.mongodb.com/try/download/community)
2. Start MongoDB service:
   - Windows: MongoDB should start automatically
   - Mac/Linux: `sudo systemctl start mongod` or `brew services start mongodb-community`
3. Connection string: `mongodb://localhost:27017/campus-lost-found`

---

## Step 3: Configure Backend

1. In the `backend` folder, create a `.env` file:
   ```bash
   cd backend
   ```

2. Copy the example file:
   - **Windows**: `copy .env.example .env`
   - **Mac/Linux**: `cp .env.example .env`

3. Open `.env` file and update it:
   ```env
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/campus-lost-found
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   FRONTEND_URL=http://localhost:5173
   MAX_FILE_SIZE=5242880
   UPLOAD_PATH=./uploads
   ```

   **Important**: Replace `MONGODB_URI` with your actual MongoDB connection string!

4. Create uploads folder:
   ```bash
   mkdir uploads
   ```

---

## Step 4: Run Backend Server

1. Make sure you're in the `backend` folder
2. Start the server:
   ```bash
   npm run dev
   ```

   You should see:
   ```
   ✅ Connected to MongoDB
   🚀 Server running on port 5000
   ```

3. **Keep this terminal open** - the server needs to keep running!

---

## Step 5: Run Frontend

1. Open a **NEW terminal/command prompt** window
2. Navigate to frontend folder:
   ```bash
   cd frontend
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

   You should see:
   ```
   VITE v4.x.x  ready in xxx ms

   ➜  Local:   http://localhost:5173/
   ➜  Network: use --host to expose
   ```

4. **Keep this terminal open too!**

---

## Step 6: Open in Browser

1. Open your web browser
2. Go to: `http://localhost:5173`
3. You should see the Campus Lost & Found Portal homepage!

---

## Step 7: Create Your First Account

1. Click **"Sign Up"** in the top right
2. Fill in the form:
   - Name: Your name
   - College Name: Your college name
   - Email: Your email
   - Password: At least 6 characters
3. Click **"Sign Up"**
4. You'll be automatically logged in and redirected to Dashboard

---

## Step 8: Create Admin User (Optional)

To access the admin panel, you need to make a user an admin:

### Method 1: Using MongoDB Compass (Easiest)

1. Download [MongoDB Compass](https://www.mongodb.com/products/compass)
2. Connect to your MongoDB (same connection string)
3. Navigate to `campus-lost-found` database → `users` collection
4. Find your user document
5. Edit the `role` field: Change `"user"` to `"admin"`
6. Save

### Method 2: Using Script

1. Stop the backend server (Ctrl+C)
2. Run:
   ```bash
   cd backend
   node scripts/createAdmin.js your-email@example.com
   ```
3. Restart backend: `npm run dev`

---

## Testing the Application

### Test User Features:
1. ✅ Sign up / Login
2. ✅ Post a lost item (with image)
3. ✅ Post a found item
4. ✅ Search for items
5. ✅ Filter by category
6. ✅ View item details
7. ✅ Claim an item (if logged in)
8. ✅ View your dashboard

### Test Admin Features (if admin):
1. ✅ Go to `/admin` route
2. ✅ View statistics
3. ✅ View all users
4. ✅ View all items
5. ✅ Approve/reject claims
6. ✅ Delete items

---

## Common Issues & Solutions

### Issue 1: "Cannot connect to MongoDB"
**Solution:**
- Check MongoDB connection string in `.env`
- Make sure MongoDB is running (if local)
- Check MongoDB Atlas IP whitelist (if using Atlas)
- Verify username/password are correct

### Issue 2: "Port 5000 already in use"
**Solution:**
- Change `PORT` in backend `.env` to another port (e.g., 5001)
- Update frontend `.env` `VITE_API_URL` accordingly

### Issue 3: "Port 5173 already in use"
**Solution:**
- Vite will automatically use next available port
- Or change port in `frontend/vite.config.js`

### Issue 4: "Module not found" errors
**Solution:**
- Make sure you ran `npm install` in both backend and frontend folders
- Delete `node_modules` and `package-lock.json`, then run `npm install` again

### Issue 5: "Cannot upload image"
**Solution:**
- Make sure `backend/uploads` folder exists
- Check file size (max 5MB)
- Check file type (jpg, png, gif, webp only)

### Issue 6: "CORS error"
**Solution:**
- Make sure backend is running on port 5000
- Check `FRONTEND_URL` in backend `.env` matches frontend URL
- Restart backend server

---

## Stopping the Application

1. **Stop Frontend**: In frontend terminal, press `Ctrl+C`
2. **Stop Backend**: In backend terminal, press `Ctrl+C`

---

## Next Steps

- Read the full [README.md](README.md) for detailed documentation
- Check [API_DOCUMENTATION.md](API_DOCUMENTATION.md) for API endpoints
- See [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) to deploy to production

---

## Need Help?

1. Check the error message in terminal
2. Verify all environment variables are set correctly
3. Make sure both servers are running
4. Check MongoDB connection
5. Review the [README.md](README.md) for more details

---

**Happy Coding! 🚀**
