# Campus Lost & Found Portal

A modern, full-stack web application for managing lost and found items on college campuses. Built with React, Node.js, Express, and MongoDB.

## 🎯 Features

### User Features
- **Authentication**: Secure signup and login with JWT
- **Post Items**: Post lost or found items with images
- **Search & Filter**: Search items by keywords, filter by category, type, and status
- **Claim Items**: Submit claim requests with detailed messages
- **Dashboard**: View your posted items and claim requests
- **Item Details**: Detailed view with claim functionality

### Admin Features
- **User Management**: View all registered users
- **Item Management**: View, approve, and delete items
- **Claim Management**: Approve or reject claim requests
- **Statistics Dashboard**: View platform statistics
- **Mark Items as Returned**: Update item status

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router DOM** - Routing
- **Context API** - State management
- **Axios** - HTTP client
- **React Hook Form** - Form handling
- **Tailwind CSS** - Styling
- **React Hot Toast** - Notifications
- **Lucide React** - Icons

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Multer** - File uploads
- **Bcryptjs** - Password hashing
- **Express Validator** - Input validation

## 📁 Project Structure

```
campus-lost-found/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Item.js
│   │   └── Claim.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── items.js
│   │   ├── claims.js
│   │   └── admin.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── upload.js
│   ├── uploads/
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ItemCard.jsx
│   │   │   ├── SkeletonLoader.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   └── AdminRoute.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── PostItem.jsx
│   │   │   ├── ItemDetails.jsx
│   │   │   └── AdminPanel.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── utils/
│   │   │   └── imageUrl.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── .env.example
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create `.env` file**
   ```bash
   cp .env.example .env
   ```

4. **Configure environment variables**
   Edit `.env` file with your configuration:
   ```env
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/campus-lost-found
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   FRONTEND_URL=http://localhost:5173
   MAX_FILE_SIZE=5242880
   UPLOAD_PATH=./uploads
   ```

5. **Start MongoDB**
   - Local: Make sure MongoDB is running on your system
   - Atlas: Use your MongoDB Atlas connection string in `MONGODB_URI`

6. **Create uploads directory**
   ```bash
   mkdir uploads
   ```

7. **Start the server**
   ```bash
   npm run dev
   ```
   Server will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create `.env` file** (optional, defaults work for local dev)
   ```bash
   cp .env.example .env
   ```

4. **Configure environment variables** (if needed)
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

5. **Start development server**
   ```bash
   npm run dev
   ```
   Frontend will run on `http://localhost:5173`

## 📊 Database Schemas

### User Schema
```javascript
{
  name: String (required, min: 2)
  collegeName: String (required)
  email: String (required, unique, lowercase)
  password: String (required, min: 6, hashed)
  role: String (enum: ['user', 'admin'], default: 'user')
  avatar: String
  timestamps: true
}
```

### Item Schema
```javascript
{
  title: String (required, max: 100)
  description: String (required, max: 1000)
  category: String (enum: ['Electronics', 'Clothing', 'Books', 'Accessories', 'Documents', 'Keys', 'Other'])
  location: String (required)
  date: Date (required)
  image: String
  type: String (enum: ['lost', 'found'], required)
  status: String (enum: ['available', 'claimed', 'returned'], default: 'available')
  postedBy: ObjectId (ref: 'User', required)
  claimedBy: ObjectId (ref: 'User')
  timestamps: true
}
```

### Claim Schema
```javascript
{
  item: ObjectId (ref: 'Item', required)
  claimant: ObjectId (ref: 'User', required)
  message: String (required, max: 500)
  status: String (enum: ['pending', 'approved', 'rejected'], default: 'pending')
  reviewedBy: ObjectId (ref: 'User')
  timestamps: true
}
```

## 🔐 Authentication Flow

1. **Signup/Login**: User provides credentials
2. **JWT Generation**: Server generates JWT token with user ID
3. **Token Storage**: Frontend stores token in localStorage
4. **Protected Routes**: Token sent in Authorization header for protected routes
5. **Token Validation**: Middleware validates token on each request
6. **Logout**: Token removed from localStorage

## 📡 API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Items
- `GET /api/items` - Get all items (with filters)
- `GET /api/items/:id` - Get single item
- `POST /api/items` - Create item (protected)
- `PUT /api/items/:id` - Update item (protected, owner/admin)
- `DELETE /api/items/:id` - Delete item (protected, owner/admin)
- `GET /api/items/user/my-items` - Get user's items (protected)

### Claims
- `POST /api/claims` - Create claim request (protected)
- `GET /api/claims/item/:itemId` - Get claims for item (protected, owner/admin)
- `GET /api/claims/my-claims` - Get user's claims (protected)

### Admin
- `GET /api/admin/users` - Get all users (admin)
- `GET /api/admin/items` - Get all items (admin)
- `GET /api/admin/claims` - Get all claims (admin)
- `PUT /api/admin/claims/:id/approve` - Approve claim (admin)
- `PUT /api/admin/claims/:id/reject` - Reject claim (admin)
- `PUT /api/admin/items/:id/returned` - Mark item as returned (admin)
- `DELETE /api/admin/items/:id` - Delete item (admin)
- `GET /api/admin/stats` - Get statistics (admin)

## 🎨 UI/UX Features

- **Responsive Design**: Mobile-first approach, works on all devices
- **Skeleton Loaders**: Loading states for better UX
- **Toast Notifications**: User feedback for actions
- **Form Validation**: Client and server-side validation
- **Error Handling**: Graceful error messages
- **Search & Filters**: Easy item discovery
- **Image Upload**: Drag-and-drop image uploads
- **Status Indicators**: Visual status badges

## 🔒 Security Features

- **Password Hashing**: Bcrypt with salt rounds
- **JWT Authentication**: Secure token-based auth
- **Input Validation**: Express-validator for sanitization
- **Protected Routes**: Middleware for route protection
- **File Upload Validation**: Type and size restrictions
- **CORS Configuration**: Controlled cross-origin requests
- **Environment Variables**: Sensitive data in .env

## 🚢 Deployment

### Backend Deployment (Render/Railway)

1. **Create account** on Render or Railway
2. **Create new service** (Node.js/Web Service)
3. **Connect repository** or deploy from CLI
4. **Set environment variables**:
   - `MONGODB_URI` - Your MongoDB Atlas connection string
   - `JWT_SECRET` - Strong random secret
   - `FRONTEND_URL` - Your frontend URL
   - `NODE_ENV` - production
   - `PORT` - Usually auto-set by platform
5. **Build command**: `npm install`
6. **Start command**: `npm start`

### Frontend Deployment (Vercel/Netlify)

1. **Create account** on Vercel or Netlify
2. **Import project** from Git repository
3. **Set build settings**:
   - Build command: `npm run build`
   - Output directory: `dist`
4. **Set environment variables**:
   - `VITE_API_URL` - Your backend API URL
5. **Deploy**

### MongoDB Atlas Setup

1. **Create account** on MongoDB Atlas
2. **Create cluster** (free tier available)
3. **Create database user**
4. **Whitelist IP addresses** (0.0.0.0/0 for all)
5. **Get connection string** and use in backend `.env`

### Environment Variables Summary

**Backend (.env)**
```env
PORT=5000
NODE_ENV=production
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/campus-lost-found
JWT_SECRET=your-production-secret-key
FRONTEND_URL=https://your-frontend-domain.com
MAX_FILE_SIZE=5242880
UPLOAD_PATH=./uploads
```

**Frontend (.env)**
```env
VITE_API_URL=https://your-backend-api.com/api
```

## 👤 Creating Admin User

To create an admin user, you can either:

1. **Use MongoDB directly**:
   ```javascript
   // In MongoDB shell or Compass
   db.users.updateOne(
     { email: "admin@example.com" },
     { $set: { role: "admin" } }
   )
   ```

2. **Create admin script** (create `backend/scripts/createAdmin.js`):
   ```javascript
   import mongoose from 'mongoose';
   import User from '../models/User.js';
   import dotenv from 'dotenv';
   
   dotenv.config();
   
   mongoose.connect(process.env.MONGODB_URI)
     .then(async () => {
       const admin = await User.findOneAndUpdate(
         { email: 'admin@example.com' },
         { role: 'admin' },
         { new: true, upsert: false }
       );
       console.log('Admin user updated:', admin);
       process.exit(0);
     })
     .catch(err => {
       console.error(err);
       process.exit(1);
     });
   ```

## 🧪 Testing the Application

1. **Start backend**: `cd backend && npm run dev`
2. **Start frontend**: `cd frontend && npm run dev`
3. **Sign up** a new user account
4. **Post an item** (lost or found)
5. **Search and filter** items on home page
6. **Claim an item** from another user
7. **View dashboard** to see your items and claims
8. **Login as admin** to manage claims and items

## 📝 Notes

- **Image Storage**: Images are stored locally in `backend/uploads/`. For production, consider using cloud storage (AWS S3, Cloudinary, etc.)
- **File Size Limit**: Default is 5MB, configurable via `MAX_FILE_SIZE`
- **Token Expiry**: JWT tokens expire in 7 days
- **Password Requirements**: Minimum 6 characters
- **Admin Access**: First user can be manually set as admin via database

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 License

This project is open source and available under the MIT License.

## 🆘 Support

For issues and questions:
- Check existing issues
- Create new issue with detailed description
- Include error logs and steps to reproduce

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [MongoDB Documentation](https://docs.mongodb.com)
- [JWT Authentication](https://jwt.io)
- [Tailwind CSS](https://tailwindcss.com)

---

Built with ❤️ for college campuses
