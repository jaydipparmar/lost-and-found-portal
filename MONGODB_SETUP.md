# MongoDB Setup Guide - Fix Connection Error

## Error: `connect ECONNREFUSED ::1:27017`

This error means MongoDB is not running on your local machine. Here are solutions:

---

## Solution 1: Use MongoDB Atlas (Cloud - EASIEST) ⭐ Recommended

### Step 1: Create MongoDB Atlas Account
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register)
2. Sign up for free account (no credit card needed)
3. Choose "Build a Database" → FREE tier (M0)

### Step 2: Create Database User
1. Go to **"Database Access"** (left sidebar)
2. Click **"Add New Database User"**
3. Choose **"Password"** authentication
4. Create username and password (SAVE THESE!)
5. Set privileges to **"Atlas admin"** or **"Read and write to any database"**
6. Click **"Add User"**

### Step 3: Whitelist IP Address
1. Go to **"Network Access"** (left sidebar)
2. Click **"Add IP Address"**
3. Click **"Allow Access from Anywhere"** (adds 0.0.0.0/0)
   - Or add your current IP address
4. Click **"Confirm"**

### Step 4: Get Connection String
1. Go to **"Database"** → Click **"Connect"**
2. Choose **"Connect your application"**
3. Copy the connection string
   - It looks like: `mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority`
4. Replace `<username>` with your database username
5. Replace `<password>` with your database password
6. Add database name at the end: `...mongodb.net/campus-lost-found?retryWrites=true&w=majority`

**Final connection string example:**
```
mongodb+srv://myuser:mypassword123@cluster0.abc123.mongodb.net/campus-lost-found?retryWrites=true&w=majority
```

### Step 5: Update Backend .env File
1. Open `backend/.env` file
2. Update `MONGODB_URI`:
   ```env
   MONGODB_URI=mongodb+srv://your-username:your-password@cluster0.xxxxx.mongodb.net/campus-lost-found?retryWrites=true&w=majority
   ```
3. Save the file
4. Restart backend server: `npm run dev`

✅ **Done!** Your app should now connect to MongoDB Atlas.

---

## Solution 2: Install and Run Local MongoDB

### Windows Installation

#### Option A: MongoDB Community Server
1. Download MongoDB: [Download Link](https://www.mongodb.com/try/download/community)
2. Run installer
3. Choose "Complete" installation
4. **Important**: Check "Install MongoDB as a Service"
5. Complete installation

#### Option B: MongoDB via Chocolatey
```powershell
choco install mongodb
```

### Start MongoDB Service (Windows)

**Method 1: Via Services**
1. Press `Win + R`, type `services.msc`, press Enter
2. Find "MongoDB" service
3. Right-click → "Start"
4. Set to "Automatic" startup (optional)

**Method 2: Via Command Prompt (as Administrator)**
```cmd
net start MongoDB
```

**Method 3: Via PowerShell (as Administrator)**
```powershell
Start-Service MongoDB
```

### Verify MongoDB is Running
```cmd
mongosh
```
Or:
```cmd
mongo
```

If you see MongoDB shell, it's working! Type `exit` to leave.

### Update .env File
Make sure your `backend/.env` has:
```env
MONGODB_URI=mongodb://localhost:27017/campus-lost-found
```

### Restart Backend
```bash
cd backend
npm run dev
```

---

## Solution 3: Use Docker (Alternative)

If you have Docker installed:

```bash
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

Then use in `.env`:
```env
MONGODB_URI=mongodb://localhost:27017/campus-lost-found
```

---

## Troubleshooting

### Issue: "MongoDB service not found"
**Solution**: MongoDB is not installed. Use Solution 1 (MongoDB Atlas) or install MongoDB.

### Issue: "Access denied" or "Authentication failed"
**Solution**: 
- Check username/password in connection string
- Verify database user exists in MongoDB Atlas
- Make sure password doesn't have special characters (or URL-encode them)

### Issue: "IP not whitelisted"
**Solution**: 
- Go to MongoDB Atlas → Network Access
- Add your IP address or use 0.0.0.0/0 (all IPs)

### Issue: "Connection timeout"
**Solution**:
- Check internet connection (for Atlas)
- Verify MongoDB service is running (for local)
- Check firewall settings

---

## Quick Test Connection

After updating `.env`, test the connection:

```bash
cd backend
node -e "require('dotenv').config(); const mongoose = require('mongoose'); mongoose.connect(process.env.MONGODB_URI).then(() => { console.log('✅ Connected!'); process.exit(0); }).catch(err => { console.log('❌ Error:', err.message); process.exit(1); });"
```

---

## Recommended: Use MongoDB Atlas

**Why MongoDB Atlas is better for beginners:**
- ✅ No installation needed
- ✅ Free tier available (512MB)
- ✅ Automatic backups
- ✅ Works from anywhere
- ✅ Easy to set up
- ✅ No local service management

**Local MongoDB is better if:**
- You want offline development
- You need more control
- You're working with sensitive data locally

---

## Next Steps

1. Choose Solution 1 (Atlas) or Solution 2 (Local)
2. Update `backend/.env` with correct `MONGODB_URI`
3. Restart backend: `npm run dev`
4. You should see: `✅ Connected to MongoDB`

---

**Still having issues?** Check:
- `.env` file exists in `backend/` folder
- `MONGODB_URI` is correct (no typos)
- MongoDB service is running (if local)
- IP is whitelisted (if Atlas)
- Internet connection (if Atlas)
