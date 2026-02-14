# Environment Variables Setup Guide

## Quick Setup

### Backend .env File

1. Navigate to `backend` folder
2. Copy the example file:
   - **Windows**: `copy env.example .env`
   - **Mac/Linux**: `cp env.example .env`

3. Open `.env` file and update these values:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB Connection
# Replace with your MongoDB connection string
MONGODB_URI=mongodb://localhost:27017/campus-lost-found
# OR for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/campus-lost-found?retryWrites=true&w=majority

# JWT Secret - Use a random string (at least 32 characters)
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-min-32-characters

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:5173

# File Upload Configuration
MAX_FILE_SIZE=5242880
UPLOAD_PATH=./uploads
```

### Frontend .env File

1. Navigate to `frontend` folder
2. Copy the example file:
   - **Windows**: `copy env.example .env`
   - **Mac/Linux**: `cp env.example .env`

3. Open `.env` file (usually fine as-is for local development):

```env
# Backend API URL
VITE_API_URL=http://localhost:5000/api
```

---

## Detailed Configuration

### Backend Environment Variables

#### PORT
- **Default**: `5000`
- **Description**: Port number for the backend server
- **Example**: `5000`

#### NODE_ENV
- **Default**: `development`
- **Options**: `development` or `production`
- **Description**: Environment mode

#### MONGODB_URI
- **Required**: Yes
- **Description**: MongoDB connection string
- **Local MongoDB**: `mongodb://localhost:27017/campus-lost-found`
- **MongoDB Atlas**: `mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/campus-lost-found?retryWrites=true&w=majority`
- **How to get**: 
  - Local: Use default if MongoDB is running locally
  - Atlas: Go to MongoDB Atlas → Connect → Connect your application → Copy connection string

#### JWT_SECRET
- **Required**: Yes
- **Description**: Secret key for JWT token signing
- **Security**: Use a long, random string (minimum 32 characters)
- **Generate**: You can use online generators or: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`
- **Example**: `a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6`

#### FRONTEND_URL
- **Default**: `http://localhost:5173`
- **Description**: Frontend URL for CORS configuration
- **Production**: Update to your frontend domain (e.g., `https://your-app.vercel.app`)

#### MAX_FILE_SIZE
- **Default**: `5242880` (5MB in bytes)
- **Description**: Maximum file upload size
- **Options**: Adjust based on your needs (in bytes)

#### UPLOAD_PATH
- **Default**: `./uploads`
- **Description**: Directory for storing uploaded images
- **Note**: Make sure this folder exists or create it: `mkdir uploads`

### Frontend Environment Variables

#### VITE_API_URL
- **Default**: `http://localhost:5000/api`
- **Description**: Backend API base URL
- **Local**: `http://localhost:5000/api`
- **Production**: `https://your-backend-domain.com/api`
- **Note**: Must include `/api` at the end

---

## Step-by-Step Setup

### 1. Backend Setup

```bash
# Navigate to backend folder
cd backend

# Copy example file
# Windows:
copy env.example .env

# Mac/Linux:
cp env.example .env

# Edit .env file with your text editor
# Update MONGODB_URI with your connection string
# Update JWT_SECRET with a random string
```

### 2. Frontend Setup

```bash
# Navigate to frontend folder
cd frontend

# Copy example file
# Windows:
copy env.example .env

# Mac/Linux:
cp env.example .env

# Usually no changes needed for local development
# Edit .env if your backend runs on different port
```

### 3. Create Uploads Folder

```bash
# In backend folder
cd backend
mkdir uploads
```

---

## MongoDB Atlas Setup (If Using Cloud)

1. **Sign up** at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. **Create cluster** (free tier available)
3. **Create database user**:
   - Go to "Database Access"
   - Add new user
   - Save username and password
4. **Whitelist IP**:
   - Go to "Network Access"
   - Add IP: `0.0.0.0/0` (for all IPs) or your specific IP
5. **Get connection string**:
   - Go to "Database" → "Connect"
   - Choose "Connect your application"
   - Copy connection string
   - Replace `<password>` with your database password
   - Replace `<database>` with `campus-lost-found`

**Example connection string:**
```
mongodb+srv://myuser:mypassword@cluster0.abc123.mongodb.net/campus-lost-found?retryWrites=true&w=majority
```

---

## Verification

After setting up `.env` files:

1. **Backend**: Start server and check for MongoDB connection message
   ```bash
   cd backend
   npm run dev
   # Should see: ✅ Connected to MongoDB
   ```

2. **Frontend**: Check browser console for API connection
   ```bash
   cd frontend
   npm run dev
   # Open browser and check console for errors
   ```

---

## Security Notes

⚠️ **Important Security Tips:**

1. **Never commit `.env` files** to Git (already in .gitignore)
2. **Use strong JWT_SECRET** in production (32+ random characters)
3. **Don't share** your `.env` files publicly
4. **Use different secrets** for development and production
5. **Rotate secrets** periodically in production

---

## Troubleshooting

### Issue: "Cannot find module" or "Environment variable not found"
- Make sure `.env` file exists in the correct folder
- Check file name is exactly `.env` (not `.env.txt`)
- Restart the server after creating/editing `.env`

### Issue: "MongoDB connection failed"
- Verify `MONGODB_URI` is correct
- Check MongoDB is running (if local)
- Verify Atlas IP whitelist (if using Atlas)
- Check username/password are correct

### Issue: "CORS error"
- Verify `FRONTEND_URL` matches your frontend URL exactly
- Check for typos (http vs https, port numbers)
- Restart backend after changing `FRONTEND_URL`

---

## Example .env Files

### Backend .env (Local Development)
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/campus-lost-found
JWT_SECRET=dev-secret-key-change-in-production-12345678901234567890
FRONTEND_URL=http://localhost:5173
MAX_FILE_SIZE=5242880
UPLOAD_PATH=./uploads
```

### Backend .env (Production)
```env
PORT=5000
NODE_ENV=production
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/campus-lost-found
JWT_SECRET=super-secure-random-string-min-32-chars-production-key
FRONTEND_URL=https://your-frontend-domain.com
MAX_FILE_SIZE=5242880
UPLOAD_PATH=./uploads
```

### Frontend .env (Local Development)
```env
VITE_API_URL=http://localhost:5000/api
```

### Frontend .env (Production)
```env
VITE_API_URL=https://your-backend-domain.com/api
```

---

That's it! Your environment is now configured. 🎉
