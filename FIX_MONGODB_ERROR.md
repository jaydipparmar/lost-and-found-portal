# 🔧 Fix MongoDB Connection Error

## Error: `connect ECONNREFUSED ::1:27017`

**This means MongoDB is not running on your computer.**

---

## ✅ QUICK FIX: Use MongoDB Atlas (Cloud - 5 minutes)

### Step 1: Sign Up for MongoDB Atlas
1. Go to: https://www.mongodb.com/cloud/atlas/register
2. Click "Try Free" or "Sign Up"
3. Fill in your details (no credit card needed)

### Step 2: Create Free Cluster
1. After signup, click **"Build a Database"**
2. Choose **FREE** tier (M0)
3. Select a cloud provider (AWS recommended)
4. Choose a region close to you
5. Click **"Create"** (takes 1-3 minutes)

### Step 3: Create Database User
1. In the setup wizard, create a database user:
   - **Username**: `admin` (or your choice)
   - **Password**: Create a strong password (SAVE IT!)
   - Click **"Create Database User"**

### Step 4: Add IP Address
1. Choose **"Add My Current IP Address"**
2. Or click **"Allow Access from Anywhere"** (0.0.0.0/0)
3. Click **"Finish and Close"**

### Step 5: Get Connection String
1. Click **"Connect"** button on your cluster
2. Choose **"Connect your application"**
3. Copy the connection string
   - It looks like: `mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority`

### Step 6: Update Your .env File

1. Open `backend/.env` file
2. Replace the connection string:

**Find this line:**
```env
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/campus-lost-found?retryWrites=true&w=majority
```

**Replace with your actual connection string:**
```env
MONGODB_URI=mongodb+srv://admin:YOUR_PASSWORD@cluster0.abc123.mongodb.net/campus-lost-found?retryWrites=true&w=majority
```

**Important:**
- Replace `admin` with your database username
- Replace `YOUR_PASSWORD` with your database password
- Replace `cluster0.abc123` with your actual cluster address
- Make sure to add `/campus-lost-found` before the `?`

**Example:**
```env
MONGODB_URI=mongodb+srv://admin:mypassword123@cluster0.xyz789.mongodb.net/campus-lost-found?retryWrites=true&w=majority
```

### Step 7: Test Connection

Run this command to test:
```bash
cd backend
npm run test-db
```

Or restart your server:
```bash
npm run dev
```

You should see: `✅ Connected to MongoDB`

---

## Alternative: Install Local MongoDB

If you prefer to use local MongoDB:

### Windows Installation

1. **Download MongoDB:**
   - Go to: https://www.mongodb.com/try/download/community
   - Select: Windows → MSI → Download

2. **Install MongoDB:**
   - Run the installer
   - Choose "Complete" installation
   - ✅ **IMPORTANT**: Check "Install MongoDB as a Service"
   - ✅ Check "Install MongoDB Compass" (optional GUI tool)
   - Click "Install"

3. **Start MongoDB Service:**
   - Press `Win + R`
   - Type: `services.msc`
   - Press Enter
   - Find "MongoDB" service
   - Right-click → "Start"
   - Set to "Automatic" (optional)

4. **Verify MongoDB is Running:**
   ```bash
   mongosh
   ```
   If you see MongoDB shell, it's working! Type `exit` to leave.

5. **Update .env:**
   ```env
   MONGODB_URI=mongodb://localhost:27017/campus-lost-found
   ```

6. **Restart backend:**
   ```bash
   npm run dev
   ```

---

## Troubleshooting

### Issue: "Authentication failed"
- Check username/password in connection string
- Make sure password doesn't have special characters (or URL-encode them)
- Verify database user exists in MongoDB Atlas

### Issue: "IP not whitelisted"
- Go to MongoDB Atlas → Network Access
- Add your IP or use 0.0.0.0/0

### Issue: "Connection timeout"
- Check internet connection
- Verify connection string is correct
- Check firewall settings

### Issue: "Cannot find .env file"
- Make sure you're in `backend` folder
- Create `.env` file manually
- Copy from `env.example` if it exists

---

## Test Your Connection

After updating `.env`, test it:

```bash
cd backend
npm run test-db
```

This will show you if the connection works!

---

## Summary

**Easiest Solution:** Use MongoDB Atlas (cloud)
- ✅ No installation needed
- ✅ Free tier available
- ✅ Works immediately
- ✅ 5 minutes setup

**Your .env should have:**
```env
MONGODB_URI=mongodb+srv://your-username:your-password@cluster0.xxxxx.mongodb.net/campus-lost-found?retryWrites=true&w=majority
```

**Then restart:**
```bash
npm run dev
```

---

Need help? Check `MONGODB_SETUP.md` for detailed instructions!
