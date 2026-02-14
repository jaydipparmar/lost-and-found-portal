# 🔐 How to Login as Admin

## Quick Steps

### Step 1: Create a Regular User Account
1. Start your application (backend and frontend)
2. Go to: `http://localhost:5173`
3. Click **"Sign Up"**
4. Create a new account with your email and password
5. **Remember your email and password!**

### Step 2: Make Yourself Admin

You have **3 options** to make a user an admin:

---

## Option 1: Using MongoDB Compass (Easiest) ⭐ Recommended

### Prerequisites:
- Download [MongoDB Compass](https://www.mongodb.com/products/compass) (free GUI tool)

### Steps:
1. **Open MongoDB Compass**
2. **Connect to your database:**
   - If using **MongoDB Atlas**: Use your connection string
   - If using **Local MongoDB**: Use `mongodb://localhost:27017`

3. **Navigate to your database:**
   - Database: `campus-lost-found`
   - Collection: `users`

4. **Find your user:**
   - Look for the user document with your email
   - Click on it to edit

5. **Change role to admin:**
   - Find the `role` field
   - Change value from `"user"` to `"admin"`
   - Click **"Update"**

6. **Done!** Now you can login as admin

---

## Option 2: Using the Script (Command Line)

### Steps:
1. **Open terminal/command prompt**
2. **Navigate to backend folder:**
   ```bash
   cd backend
   ```

3. **Run the admin creation script:**
   ```bash
   node scripts/createAdmin.js your-email@example.com
   ```
   Replace `your-email@example.com` with the email you used to sign up

4. **You should see:**
   ```
   ✅ User yourname (your-email@example.com) is now an admin
   ```

5. **Done!** Now you can login as admin

---

## Option 3: Using MongoDB Shell (Advanced)

### Steps:
1. **Open MongoDB Shell:**
   - If local: Run `mongosh` or `mongo` in terminal
   - If Atlas: Use MongoDB Shell in Atlas dashboard

2. **Connect to database:**
   ```javascript
   use campus-lost-found
   ```

3. **Update user role:**
   ```javascript
   db.users.updateOne(
     { email: "your-email@example.com" },
     { $set: { role: "admin" } }
   )
   ```
   Replace `your-email@example.com` with your actual email

4. **Verify:**
   ```javascript
   db.users.findOne({ email: "your-email@example.com" })
   ```
   Should show `"role": "admin"`

5. **Done!** Now you can login as admin

---

## Step 3: Login as Admin

1. **Go to login page:**
   - URL: `http://localhost:5173/login`
   - Or click **"Login"** in the navbar

2. **Enter your credentials:**
   - Email: The email you used to sign up
   - Password: Your password

3. **Click "Login"**

4. **You should see:**
   - Your name in the navbar
   - **"Admin"** link in the navbar (if you're admin)

5. **Access Admin Panel:**
   - Click **"Admin"** in the navbar
   - Or go directly to: `http://localhost:5173/admin`

---

## Verify You're Admin

### Check 1: Navbar
- After login, you should see **"Admin"** link in the navbar
- If you don't see it, you're not admin yet

### Check 2: Admin Panel Access
- Try to go to: `http://localhost:5173/admin`
- If you can access it, you're admin!
- If you get redirected, you're not admin

### Check 3: Check User Object
- Open browser console (F12)
- Check localStorage or network tab
- User object should have `role: "admin"`

---

## Troubleshooting

### Issue: "Script not found" or "Cannot find module"
**Solution:**
- Make sure you're in the `backend` folder
- Make sure you ran `npm install` in backend
- Check that `scripts/createAdmin.js` file exists

### Issue: "User not found"
**Solution:**
- Make sure you signed up first
- Check the email spelling is correct
- Verify user exists in database

### Issue: "Still not admin after update"
**Solution:**
- Logout and login again (token needs refresh)
- Clear browser cache/localStorage
- Restart backend server

### Issue: "Cannot connect to MongoDB"
**Solution:**
- Check MongoDB is running (if local)
- Verify MongoDB Atlas connection (if cloud)
- Check `.env` file has correct `MONGODB_URI`

---

## Quick Reference

### MongoDB Compass Connection Strings:

**Local MongoDB:**
```
mongodb://localhost:27017
```

**MongoDB Atlas:**
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/campus-lost-found
```

### Script Command:
```bash
cd backend
node scripts/createAdmin.js your-email@example.com
```

### MongoDB Shell Command:
```javascript
db.users.updateOne(
  { email: "your-email@example.com" },
  { $set: { role: "admin" } }
)
```

---

## Admin Features

Once you're admin, you can:

✅ View all users
✅ View all items
✅ View all claims
✅ Approve/reject claim requests
✅ Delete items
✅ Mark items as returned
✅ View statistics dashboard

---

## Security Note

⚠️ **Important:**
- Only make trusted users admin
- Admin can delete any item
- Admin can approve/reject any claim
- Admin can view all user data

---

## Need Help?

1. **Check database connection** - Make sure MongoDB is accessible
2. **Verify user exists** - Check you signed up first
3. **Check role field** - Should be exactly `"admin"` (lowercase)
4. **Logout and login again** - Token needs to refresh

---

**That's it! You're now an admin! 🎉**
