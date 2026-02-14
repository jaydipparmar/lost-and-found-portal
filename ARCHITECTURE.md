# Architecture Overview

## System Architecture

```
┌─────────────────┐
│   React Frontend │
│   (Vite + Tailwind) │
└────────┬────────┘
         │ HTTP/REST API
         │ (JWT Auth)
         ▼
┌─────────────────┐
│  Express Backend │
│   (Node.js)      │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│   MongoDB       │
│   (Atlas/Local) │
└─────────────────┘
```

## Frontend Architecture

### Component Hierarchy
```
App
├── AuthProvider (Context)
├── Router
│   ├── Navbar
│   └── Routes
│       ├── Home
│       │   ├── SearchBar
│       │   ├── Filters
│       │   └── ItemGrid
│       │       └── ItemCard[]
│       ├── Login
│       ├── Signup
│       ├── Dashboard
│       │   ├── Tabs
│       │   ├── MyItems
│       │   └── MyClaims
│       ├── PostItem
│       ├── ItemDetails
│       └── AdminPanel
└── Toaster (Notifications)
```

### State Management
- **Context API**: Global authentication state
- **React Hook Form**: Form state management
- **Local State**: Component-level state with useState
- **URL State**: Query parameters for filters/search

### Routing
- **React Router DOM**: Client-side routing
- **Protected Routes**: Wrapper components for auth
- **Admin Routes**: Additional role-based protection

## Backend Architecture

### MVC Pattern
```
Routes (Controllers)
    ↓
Middleware (Auth, Validation, Upload)
    ↓
Models (Mongoose Schemas)
    ↓
MongoDB Database
```

### Request Flow
1. **Request** → Express Router
2. **Authentication** → JWT Middleware
3. **Validation** → Express Validator
4. **Business Logic** → Route Handler
5. **Database** → Mongoose Models
6. **Response** → JSON to Client

## Database Schema

### Collections

#### Users Collection
```javascript
{
  _id: ObjectId,
  name: String,
  collegeName: String,
  email: String (unique, indexed),
  password: String (hashed),
  role: String ('user' | 'admin'),
  avatar: String,
  createdAt: Date,
  updatedAt: Date
}
```

#### Items Collection
```javascript
{
  _id: ObjectId,
  title: String (indexed for search),
  description: String (indexed for search),
  category: String,
  location: String (indexed for search),
  date: Date,
  image: String (file path),
  type: String ('lost' | 'found'),
  status: String ('available' | 'claimed' | 'returned'),
  postedBy: ObjectId (ref: User),
  claimedBy: ObjectId (ref: User),
  createdAt: Date,
  updatedAt: Date
}
```

#### Claims Collection
```javascript
{
  _id: ObjectId,
  item: ObjectId (ref: Item),
  claimant: ObjectId (ref: User),
  message: String,
  status: String ('pending' | 'approved' | 'rejected'),
  reviewedBy: ObjectId (ref: User),
  createdAt: Date,
  updatedAt: Date
}
```

## Authentication Flow

```
1. User submits credentials
   ↓
2. Backend validates credentials
   ↓
3. Backend generates JWT token
   ↓
4. Token sent to frontend
   ↓
5. Frontend stores token in localStorage
   ↓
6. Token included in Authorization header
   ↓
7. Backend validates token on each request
   ↓
8. Request proceeds if valid
```

## File Upload Flow

```
1. User selects image file
   ↓
2. Frontend validates file (size, type)
   ↓
3. FormData created with file
   ↓
4. POST request to /api/items
   ↓
5. Multer middleware processes file
   ↓
6. File saved to uploads/ directory
   ↓
7. File path stored in database
   ↓
8. Image URL returned to frontend
```

## Claim Request Flow

```
1. User views item details
   ↓
2. User clicks "Claim This Item"
   ↓
3. User submits claim message
   ↓
4. POST /api/claims
   ↓
5. Backend creates claim record (status: pending)
   ↓
6. Admin views claim in admin panel
   ↓
7. Admin approves/rejects claim
   ↓
8. If approved:
   - Claim status → approved
   - Item status → claimed
   - Item claimedBy → claimant ID
   ↓
9. Claimant notified (via UI)
```

## Security Layers

### 1. Authentication Layer
- JWT tokens with expiration
- Password hashing with bcrypt
- Token validation middleware

### 2. Authorization Layer
- Role-based access control (RBAC)
- Owner/admin checks for item operations
- Admin-only routes

### 3. Input Validation Layer
- Express Validator for request validation
- React Hook Form for client-side validation
- File type and size validation

### 4. Data Sanitization
- Mongoose schema validation
- Input trimming and normalization
- SQL injection prevention (NoSQL)

## Error Handling

### Frontend Error Handling
- Try-catch blocks in async functions
- Error boundaries (can be added)
- Toast notifications for user feedback
- API interceptor for 401 errors

### Backend Error Handling
- Express error middleware
- Validation error formatting
- Database error handling
- File upload error handling

## Performance Optimizations

### Frontend
- Code splitting (can be added)
- Image lazy loading
- Pagination for item lists
- Debounced search input
- Memoization (can be added)

### Backend
- Database indexing (title, description, location)
- Pagination for queries
- Population optimization
- File size limits

## Scalability Considerations

### Current Limitations
- Single server instance
- Local file storage
- No caching layer
- No CDN for images

### Future Improvements
1. **Horizontal Scaling**
   - Load balancer
   - Multiple server instances
   - Session storage (Redis)

2. **File Storage**
   - Cloud storage (S3, Cloudinary)
   - CDN for image delivery

3. **Caching**
   - Redis for frequently accessed data
   - Browser caching headers

4. **Database**
   - Read replicas
   - Sharding for large datasets

5. **Search**
   - Elasticsearch for advanced search
   - Full-text search optimization

## API Design Principles

### RESTful Design
- Resource-based URLs
- HTTP methods (GET, POST, PUT, DELETE)
- Status codes (200, 201, 400, 401, 403, 404, 500)
- JSON responses

### Consistency
- Uniform response format
- Consistent error handling
- Standardized pagination

### Security
- Authentication required for mutations
- Authorization checks
- Input validation
- Rate limiting (can be added)

## Testing Strategy (Future)

### Unit Tests
- Component tests (React Testing Library)
- Utility function tests
- Model tests (Mongoose)

### Integration Tests
- API endpoint tests
- Authentication flow tests
- File upload tests

### E2E Tests
- User registration flow
- Item posting flow
- Claim submission flow
- Admin approval flow

## Monitoring & Logging

### Current
- Console logging
- Error logging
- Request logging (can be enhanced)

### Recommended
- Application monitoring (New Relic, Datadog)
- Error tracking (Sentry)
- Analytics (Google Analytics)
- Performance monitoring

## Deployment Architecture

### Development
```
Local Machine
├── Frontend (Vite dev server: 5173)
├── Backend (Express: 5000)
└── MongoDB (Local: 27017)
```

### Production
```
Internet
├── Frontend (Vercel/Netlify)
│   └── CDN Distribution
├── Backend (Render/Railway)
│   └── Load Balancer (if scaled)
└── MongoDB Atlas
    └── Replica Set
```

## Technology Choices Rationale

### Frontend: React + Vite
- **React**: Component-based, large ecosystem
- **Vite**: Fast dev server, optimized builds
- **Tailwind**: Utility-first, rapid development
- **React Router**: Standard routing solution
- **Context API**: Simple state management for auth

### Backend: Node.js + Express
- **Node.js**: JavaScript everywhere, fast I/O
- **Express**: Minimal, flexible framework
- **MongoDB**: Document-based, flexible schema
- **Mongoose**: ODM with validation
- **JWT**: Stateless authentication

## Code Organization

### Frontend Structure
```
src/
├── components/     # Reusable UI components
├── pages/         # Route components
├── context/       # React Context providers
├── services/      # API service layer
├── utils/         # Utility functions
├── App.jsx        # Root component
└── main.jsx       # Entry point
```

### Backend Structure
```
backend/
├── models/        # Mongoose schemas
├── routes/        # Express route handlers
├── middleware/    # Custom middleware
├── uploads/       # File storage
├── scripts/       # Utility scripts
└── server.js      # Entry point
```

## Key Design Decisions

1. **JWT over Sessions**: Stateless, scalable
2. **MongoDB over SQL**: Flexible schema for items
3. **Context API over Redux**: Simpler for auth state
4. **Multer over Cloud Storage**: Simpler initial setup
5. **Express Validator**: Built-in validation
6. **React Hook Form**: Better form handling

## Future Enhancements

1. **Real-time Updates**: WebSockets for live notifications
2. **Email Notifications**: Nodemailer for claim updates
3. **Image Compression**: Optimize uploaded images
4. **Advanced Search**: Elasticsearch integration
5. **Mobile App**: React Native version
6. **Analytics Dashboard**: Admin analytics
7. **Bulk Operations**: Admin bulk actions
8. **Export Data**: CSV/PDF exports
9. **Multi-language**: i18n support
10. **Dark Mode**: Theme switching

---

This architecture provides a solid foundation for a production-ready campus lost and found portal with room for future enhancements.
