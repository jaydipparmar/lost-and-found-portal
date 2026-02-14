# Deployment Guide

This guide will help you deploy the Campus Lost & Found Portal to production.

## Prerequisites

- Git repository (GitHub, GitLab, or Bitbucket)
- MongoDB Atlas account (or MongoDB instance)
- Render/Railway account (for backend)
- Vercel/Netlify account (for frontend)

---

## Step 1: MongoDB Atlas Setup

1. **Create MongoDB Atlas Account**
   - Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
   - Sign up for a free account

2. **Create a Cluster**
   - Click "Build a Database"
   - Choose FREE tier (M0)
   - Select your preferred cloud provider and region
   - Click "Create"

3. **Create Database User**
   - Go to "Database Access"
   - Click "Add New Database User"
   - Choose "Password" authentication
   - Create username and password (save these!)
   - Set user privileges to "Atlas admin" or "Read and write to any database"
   - Click "Add User"

4. **Whitelist IP Addresses**
   - Go to "Network Access"
   - Click "Add IP Address"
   - For development: Add your current IP
   - For production: Click "Allow Access from Anywhere" (0.0.0.0/0)
   - Click "Confirm"

5. **Get Connection String**
   - Go to "Database" → "Connect"
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database user password
   - Example: `mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/campus-lost-found?retryWrites=true&w=majority`

---

## Step 2: Backend Deployment (Render)

### Option A: Render

1. **Create Account**
   - Go to [Render](https://render.com)
   - Sign up with GitHub

2. **Create New Web Service**
   - Click "New +" → "Web Service"
   - Connect your repository
   - Select the repository

3. **Configure Service**
   - **Name**: `campus-lost-found-backend`
   - **Root Directory**: `backend`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: Free tier is fine

4. **Set Environment Variables**
   Click "Environment" and add:
   ```
   NODE_ENV=production
   MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/campus-lost-found?retryWrites=true&w=majority
   JWT_SECRET=your-super-secret-random-string-min-32-characters
   FRONTEND_URL=https://your-frontend-domain.vercel.app
   MAX_FILE_SIZE=5242880
   UPLOAD_PATH=./uploads
   PORT=10000
   ```

5. **Deploy**
   - Click "Create Web Service"
   - Wait for deployment to complete
   - Copy your backend URL (e.g., `https://campus-lost-found-backend.onrender.com`)

### Option B: Railway

1. **Create Account**
   - Go to [Railway](https://railway.app)
   - Sign up with GitHub

2. **Create New Project**
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your repository

3. **Configure Service**
   - Select the `backend` folder
   - Railway will auto-detect Node.js

4. **Set Environment Variables**
   Go to "Variables" tab and add:
   ```
   NODE_ENV=production
   MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/campus-lost-found
   JWT_SECRET=your-super-secret-random-string
   FRONTEND_URL=https://your-frontend-domain.vercel.app
   MAX_FILE_SIZE=5242880
   UPLOAD_PATH=./uploads
   ```

5. **Deploy**
   - Railway will auto-deploy
   - Copy your backend URL from the "Settings" → "Domains"

---

## Step 3: Frontend Deployment (Vercel)

### Option A: Vercel

1. **Create Account**
   - Go to [Vercel](https://vercel.com)
   - Sign up with GitHub

2. **Import Project**
   - Click "Add New..." → "Project"
   - Import your repository
   - Select the repository

3. **Configure Project**
   - **Framework Preset**: Vite
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`

4. **Set Environment Variables**
   Go to "Environment Variables" and add:
   ```
   VITE_API_URL=https://your-backend-url.onrender.com/api
   ```
   (Replace with your actual backend URL)

5. **Deploy**
   - Click "Deploy"
   - Wait for deployment
   - Copy your frontend URL (e.g., `https://campus-lost-found.vercel.app`)

6. **Update Backend CORS**
   - Go back to your backend deployment
   - Update `FRONTEND_URL` environment variable with your Vercel URL
   - Redeploy backend

### Option B: Netlify

1. **Create Account**
   - Go to [Netlify](https://netlify.com)
   - Sign up with GitHub

2. **Import Project**
   - Click "Add new site" → "Import an existing project"
   - Connect to GitHub and select repository

3. **Configure Build Settings**
   - **Base directory**: `frontend`
   - **Build command**: `npm run build`
   - **Publish directory**: `frontend/dist`

4. **Set Environment Variables**
   Go to "Site settings" → "Environment variables" and add:
   ```
   VITE_API_URL=https://your-backend-url.onrender.com/api
   ```

5. **Deploy**
   - Click "Deploy site"
   - Copy your frontend URL

---

## Step 4: Update Environment Variables

After both deployments are complete:

1. **Update Backend `FRONTEND_URL`**
   - Set to your frontend URL (Vercel/Netlify)

2. **Update Frontend `VITE_API_URL`**
   - Set to your backend URL + `/api`

3. **Redeploy both services** to apply changes

---

## Step 5: Create Admin User

1. **SSH into your backend** (if possible) or use MongoDB Compass

2. **Using MongoDB Compass:**
   - Connect to your MongoDB Atlas cluster
   - Navigate to `campus-lost-found` database → `users` collection
   - Find the user you want to make admin
   - Update the document: Set `role: "admin"`

3. **Using MongoDB Shell:**
   ```javascript
   use campus-lost-found
   db.users.updateOne(
     { email: "admin@example.com" },
     { $set: { role: "admin" } }
   )
   ```

4. **Using the provided script:**
   ```bash
   cd backend
   node scripts/createAdmin.js admin@example.com
   ```

---

## Step 6: File Storage (Production Considerations)

The current setup stores images locally. For production, consider:

### Option A: Cloudinary (Recommended)

1. **Sign up** at [Cloudinary](https://cloudinary.com)
2. **Install package**: `npm install cloudinary multer-storage-cloudinary`
3. **Update upload middleware** to use Cloudinary
4. **Store image URLs** in database instead of file paths

### Option B: AWS S3

1. **Create S3 bucket** on AWS
2. **Install AWS SDK**: `npm install aws-sdk multer-s3`
3. **Configure S3** in upload middleware
4. **Set up IAM** credentials

### Option C: Keep Local Storage

- Works for small deployments
- Ensure `uploads` folder persists (Render/Railway may clear it)
- Consider using persistent volumes

---

## Step 7: Domain Setup (Optional)

### Custom Domain for Backend

1. **Render/Railway:**
   - Go to service settings
   - Add custom domain
   - Update DNS records as instructed

### Custom Domain for Frontend

1. **Vercel:**
   - Go to project settings → Domains
   - Add custom domain
   - Update DNS records

2. **Update Environment Variables:**
   - Update `FRONTEND_URL` in backend
   - Update `VITE_API_URL` in frontend (if needed)

---

## Step 8: SSL/HTTPS

Both Render, Railway, Vercel, and Netlify provide SSL certificates automatically. No additional setup needed.

---

## Step 9: Monitoring & Logs

### Backend Logs
- **Render**: View logs in dashboard
- **Railway**: View logs in dashboard

### Frontend Logs
- **Vercel**: View logs in dashboard
- **Netlify**: View logs in dashboard

### Error Tracking (Optional)
Consider adding:
- **Sentry** for error tracking
- **LogRocket** for session replay
- **New Relic** for performance monitoring

---

## Step 10: Testing Production

1. **Test Authentication**
   - Sign up a new user
   - Login
   - Verify JWT token works

2. **Test Item Creation**
   - Post a lost item with image
   - Verify image uploads correctly
   - Check image displays

3. **Test Search & Filters**
   - Search for items
   - Filter by category
   - Verify pagination

4. **Test Claims**
   - Submit a claim request
   - Verify admin can see it

5. **Test Admin Panel**
   - Login as admin
   - Approve/reject claims
   - View statistics

---

## Troubleshooting

### Backend Issues

**MongoDB Connection Error:**
- Verify `MONGODB_URI` is correct
- Check IP whitelist includes Render/Railway IPs
- Verify database user credentials

**CORS Errors:**
- Ensure `FRONTEND_URL` matches exactly (including https://)
- Check for trailing slashes

**File Upload Issues:**
- Verify `uploads` directory exists
- Check file size limits
- Verify Multer configuration

### Frontend Issues

**API Connection Errors:**
- Verify `VITE_API_URL` includes `/api`
- Check backend is running
- Verify CORS settings

**Build Errors:**
- Check Node version compatibility
- Verify all dependencies installed
- Check for TypeScript errors

---

## Security Checklist

- [ ] Strong `JWT_SECRET` (32+ characters, random)
- [ ] MongoDB user has minimal required permissions
- [ ] IP whitelist configured correctly
- [ ] Environment variables not exposed in frontend
- [ ] File upload size limits set
- [ ] Input validation on all endpoints
- [ ] HTTPS enabled (automatic on most platforms)
- [ ] Regular dependency updates

---

## Maintenance

### Regular Tasks

1. **Update Dependencies**
   ```bash
   npm outdated
   npm update
   ```

2. **Monitor Logs**
   - Check for errors regularly
   - Monitor API response times

3. **Database Backups**
   - MongoDB Atlas provides automatic backups
   - Consider manual backups for critical data

4. **Security Updates**
   - Keep dependencies updated
   - Monitor security advisories

---

## Cost Estimation

### Free Tier (Suitable for Small Colleges)

- **MongoDB Atlas**: Free (512MB storage)
- **Render/Railway**: Free tier available
- **Vercel/Netlify**: Free tier available
- **Total**: $0/month

### Paid Tier (For Larger Deployments)

- **MongoDB Atlas**: ~$9/month (2GB storage)
- **Render/Railway**: ~$7/month (starter plan)
- **Vercel/Netlify**: Free tier usually sufficient
- **Total**: ~$16/month

---

## Support

For deployment issues:
1. Check platform documentation
2. Review error logs
3. Verify environment variables
4. Test locally first
5. Check platform status pages

---

Congratulations! Your Campus Lost & Found Portal should now be live! 🎉
