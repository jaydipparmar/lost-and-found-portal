# API Documentation

## Base URL
- Development: `http://localhost:5000/api`
- Production: `https://your-backend-domain.com/api`

## Authentication

Most endpoints require authentication. Include the JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

---

## Authentication Endpoints

### Sign Up
**POST** `/auth/signup`

Create a new user account.

**Request Body:**
```json
{
  "name": "John Doe",
  "collegeName": "State University",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "message": "User created successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "collegeName": "State University",
    "role": "user"
  }
}
```

---

### Login
**POST** `/auth/login`

Authenticate user and receive JWT token.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "collegeName": "State University",
    "role": "user"
  }
}
```

---

### Get Current User
**GET** `/auth/me`

Get authenticated user's information.

**Headers:**
- `Authorization: Bearer <token>`

**Response:**
```json
{
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "collegeName": "State University",
    "role": "user"
  }
}
```

---

## Item Endpoints

### Get All Items
**GET** `/items`

Get paginated list of items with optional filters.

**Query Parameters:**
- `type` (optional): `lost` or `found`
- `category` (optional): `Electronics`, `Clothing`, `Books`, `Accessories`, `Documents`, `Keys`, `Other`
- `status` (optional): `available`, `claimed`, `returned`
- `search` (optional): Search term for title, description, or location
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 12)

**Example:**
```
GET /items?type=lost&category=Electronics&status=available&search=phone&page=1&limit=12
```

**Response:**
```json
{
  "items": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "title": "Lost iPhone 13",
      "description": "Black iPhone 13 with blue case",
      "category": "Electronics",
      "location": "Library",
      "date": "2024-01-15T00:00:00.000Z",
      "image": "/uploads/item-1234567890.jpg",
      "type": "lost",
      "status": "available",
      "postedBy": {
        "_id": "507f1f77bcf86cd799439012",
        "name": "John Doe",
        "email": "john@example.com",
        "collegeName": "State University"
      },
      "claimedBy": null,
      "createdAt": "2024-01-15T10:00:00.000Z",
      "updatedAt": "2024-01-15T10:00:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 12,
    "total": 50,
    "pages": 5
  }
}
```

---

### Get Single Item
**GET** `/items/:id`

Get detailed information about a specific item.

**Response:**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "title": "Lost iPhone 13",
  "description": "Black iPhone 13 with blue case",
  "category": "Electronics",
  "location": "Library",
  "date": "2024-01-15T00:00:00.000Z",
  "image": "/uploads/item-1234567890.jpg",
  "type": "lost",
  "status": "available",
  "postedBy": {
    "_id": "507f1f77bcf86cd799439012",
    "name": "John Doe",
    "email": "john@example.com",
    "collegeName": "State University"
  },
  "claimedBy": null,
  "createdAt": "2024-01-15T10:00:00.000Z",
  "updatedAt": "2024-01-15T10:00:00.000Z"
}
```

---

### Create Item
**POST** `/items`

Create a new lost or found item.

**Headers:**
- `Authorization: Bearer <token>`
- `Content-Type: multipart/form-data`

**Request Body (Form Data):**
- `title` (string, required): Item title (3-100 characters)
- `description` (string, required): Item description (10-1000 characters)
- `category` (string, required): One of: `Electronics`, `Clothing`, `Books`, `Accessories`, `Documents`, `Keys`, `Other`
- `location` (string, required): Location where item was lost/found
- `date` (string, required): ISO 8601 date string
- `type` (string, required): `lost` or `found`
- `image` (file, optional): Image file (max 5MB, formats: jpeg, jpg, png, gif, webp)

**Response:**
```json
{
  "message": "Item created successfully",
  "item": {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Lost iPhone 13",
    "description": "Black iPhone 13 with blue case",
    "category": "Electronics",
    "location": "Library",
    "date": "2024-01-15T00:00:00.000Z",
    "image": "/uploads/item-1234567890.jpg",
    "type": "lost",
    "status": "available",
    "postedBy": {
      "_id": "507f1f77bcf86cd799439012",
      "name": "John Doe",
      "email": "john@example.com",
      "collegeName": "State University"
    },
    "createdAt": "2024-01-15T10:00:00.000Z",
    "updatedAt": "2024-01-15T10:00:00.000Z"
  }
}
```

---

### Update Item
**PUT** `/items/:id`

Update an existing item (owner or admin only).

**Headers:**
- `Authorization: Bearer <token>`
- `Content-Type: multipart/form-data` (if updating image)

**Request Body (Form Data, all fields optional):**
- `title` (string): Item title
- `description` (string): Item description
- `category` (string): Category
- `location` (string): Location
- `date` (string): ISO 8601 date string
- `status` (string): `available`, `claimed`, `returned` (admin only)
- `image` (file): New image file

**Response:**
```json
{
  "message": "Item updated successfully",
  "item": { ... }
}
```

---

### Delete Item
**DELETE** `/items/:id`

Delete an item (owner or admin only).

**Headers:**
- `Authorization: Bearer <token>`

**Response:**
```json
{
  "message": "Item deleted successfully"
}
```

---

### Get User's Items
**GET** `/items/user/my-items`

Get all items posted by the authenticated user.

**Headers:**
- `Authorization: Bearer <token>`

**Response:**
```json
{
  "items": [ ... ]
}
```

---

## Claim Endpoints

### Create Claim Request
**POST** `/claims`

Submit a claim request for an item.

**Headers:**
- `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "itemId": "507f1f77bcf86cd799439011",
  "message": "This is my phone. I can describe the case and provide proof."
}
```

**Response:**
```json
{
  "message": "Claim request submitted successfully",
  "claim": {
    "_id": "507f1f77bcf86cd799439013",
    "item": {
      "_id": "507f1f77bcf86cd799439011",
      "title": "Lost iPhone 13",
      "type": "lost",
      "status": "available"
    },
    "claimant": {
      "_id": "507f1f77bcf86cd799439014",
      "name": "Jane Smith",
      "email": "jane@example.com",
      "collegeName": "State University"
    },
    "message": "This is my phone. I can describe the case and provide proof.",
    "status": "pending",
    "createdAt": "2024-01-16T10:00:00.000Z"
  }
}
```

---

### Get Claims for Item
**GET** `/claims/item/:itemId`

Get all claim requests for a specific item (item owner or admin only).

**Headers:**
- `Authorization: Bearer <token>`

**Response:**
```json
{
  "claims": [
    {
      "_id": "507f1f77bcf86cd799439013",
      "item": "507f1f77bcf86cd799439011",
      "claimant": {
        "_id": "507f1f77bcf86cd799439014",
        "name": "Jane Smith",
        "email": "jane@example.com",
        "collegeName": "State University"
      },
      "message": "This is my phone...",
      "status": "pending",
      "reviewedBy": null,
      "createdAt": "2024-01-16T10:00:00.000Z"
    }
  ]
}
```

---

### Get User's Claims
**GET** `/claims/my-claims`

Get all claim requests submitted by the authenticated user.

**Headers:**
- `Authorization: Bearer <token>`

**Response:**
```json
{
  "claims": [
    {
      "_id": "507f1f77bcf86cd799439013",
      "item": {
        "_id": "507f1f77bcf86cd799439011",
        "title": "Lost iPhone 13",
        "type": "lost",
        "status": "available",
        "image": "/uploads/item-1234567890.jpg",
        "location": "Library"
      },
      "claimant": "507f1f77bcf86cd799439014",
      "message": "This is my phone...",
      "status": "pending",
      "reviewedBy": null,
      "createdAt": "2024-01-16T10:00:00.000Z"
    }
  ]
}
```

---

## Admin Endpoints

All admin endpoints require admin role.

### Get All Users
**GET** `/admin/users`

**Query Parameters:**
- `page` (optional): Page number
- `limit` (optional): Items per page

**Response:**
```json
{
  "users": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "name": "John Doe",
      "email": "john@example.com",
      "collegeName": "State University",
      "role": "user",
      "createdAt": "2024-01-10T10:00:00.000Z"
    }
  ],
  "pagination": { ... }
}
```

---

### Get All Items (Admin)
**GET** `/admin/items`

**Query Parameters:**
- `page` (optional): Page number
- `limit` (optional): Items per page

**Response:**
```json
{
  "items": [ ... ],
  "pagination": { ... }
}
```

---

### Get All Claims (Admin)
**GET** `/admin/claims`

**Query Parameters:**
- `page` (optional): Page number
- `limit` (optional): Items per page

**Response:**
```json
{
  "claims": [ ... ],
  "pagination": { ... }
}
```

---

### Approve Claim
**PUT** `/admin/claims/:id/approve`

Approve a claim request and mark item as claimed.

**Response:**
```json
{
  "message": "Claim approved successfully",
  "claim": { ... }
}
```

---

### Reject Claim
**PUT** `/admin/claims/:id/reject`

Reject a claim request.

**Response:**
```json
{
  "message": "Claim rejected successfully",
  "claim": { ... }
}
```

---

### Mark Item as Returned
**PUT** `/admin/items/:id/returned`

Mark an item as returned.

**Response:**
```json
{
  "message": "Item marked as returned",
  "item": { ... }
}
```

---

### Delete Item (Admin)
**DELETE** `/admin/items/:id`

Delete an item (admin override).

**Response:**
```json
{
  "message": "Item deleted successfully"
}
```

---

### Get Statistics
**GET** `/admin/stats`

Get platform statistics.

**Response:**
```json
{
  "stats": {
    "totalUsers": 150,
    "totalItems": 320,
    "totalClaims": 45,
    "pendingClaims": 12,
    "availableItems": 280,
    "claimedItems": 30,
    "returnedItems": 10
  }
}
```

---

## Error Responses

All endpoints may return error responses in the following format:

**400 Bad Request:**
```json
{
  "message": "Validation error",
  "errors": [
    {
      "msg": "Email is required",
      "param": "email"
    }
  ]
}
```

**401 Unauthorized:**
```json
{
  "message": "Authentication required"
}
```

**403 Forbidden:**
```json
{
  "message": "Admin access required"
}
```

**404 Not Found:**
```json
{
  "message": "Item not found"
}
```

**500 Internal Server Error:**
```json
{
  "message": "Server error fetching items"
}
```

---

## Rate Limiting

Currently, no rate limiting is implemented. Consider adding rate limiting for production use.

## CORS

CORS is configured to allow requests from the frontend URL specified in `FRONTEND_URL` environment variable.
