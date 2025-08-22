# browsi-backend

This is the backend for the **"Browsi"** webtoon aggregator application.  
It uses **Node.js**, **Express.js**, **Firebase Firestore**, and **JWT Authentication** to handle server-side logic.

---

## Setup

1. Clone this repository  
   ```bash
   git clone https://github.com/MayHua59/browsi-backend.git
   cd browsi-backend
   ```

2. Install dependencies  
   ```bash
   npm install
   ```

3. Set up your Firebase service account  
   - Go to **Firebase Console > Project Settings > Service Accounts**
   - Click **Generate new private key**
   - Download the `serviceAccountKey.json` file  
   - Place it in the project's root directory (**DO NOT commit this file**)

4. Create a `.env` file in the root directory:
   ```env
   GOOGLE_APPLICATION_CREDENTIALS="./serviceAccountKey.json"
   JWT_SECRET="your_jwt_secret"
   PORT=5000
   ```

5. Start the server:
   ```bash
   npm start
   ```

---

## API Endpoints

### **1. Authentication**
| Method | Endpoint | Description | Auth Required |
|---------|----------|-------------|---------------|
| **POST** | `/auth/register` | Register a new user with `username`, `email`, and `password`. | No |
| **POST** | `/auth/login` | Login with `email` and `password`, returns a JWT token. | No |
| **POST** | `/auth/logout` | Logout and invalidate token (optional blacklist). | Yes |
| **POST** | `/auth/forgot-password` | Request password reset link via email. | No |
| **POST** | `/auth/reset-password` | Reset password with token from email. | No |
| **GET** | `/auth/me` | Get current user details. | Yes |

---

### **2. Webtoons**
| Method | Endpoint | Description | Auth Required |
|---------|----------|-------------|---------------|
| **GET** | `/webtoons` | Fetch all webtoons, optional query filters like `?genre=romance&title=love`. | No |
| **GET** | `/webtoons/:id` | Fetch a specific webtoon by ID. | No |
| **POST** | `/webtoons` | Add a new webtoon (admin-only action). | Yes (Admin) |
| **PATCH** | `/webtoons/:id` | Update webtoon details. | Yes (Admin) |
| **DELETE** | `/webtoons/:id` | Delete a webtoon. | Yes (Admin) |

---

### **3. Favorites**
| Method | Endpoint | Description | Auth Required |
|---------|----------|-------------|---------------|
| **GET** | `/favorites` | Get all favorites for the logged-in user. | Yes |
| **POST** | `/favorites` | Add a webtoon to user's favorites. Requires `{ webtoonId }`. | Yes |
| **DELETE** | `/favorites/:favoriteId` | Remove a webtoon from user's favorites. | Yes |

---

### **4. Search**
| Method | Endpoint | Description | Auth Required |
|---------|----------|-------------|---------------|
| **GET** | `/search` | Search by title, author, or genre. Example: `/search?title=romance` | No |

---

## Example Usage

### **Register**
```bash
curl -X POST http://localhost:5000/auth/register \
-H "Content-Type: application/json" \
-d '{"username": "john123", "email": "john@example.com", "password": "Pass123!"}'
```

### **Login**
```bash
curl -X POST http://localhost:5000/auth/login \
-H "Content-Type: application/json" \
-d '{"email": "john@example.com", "password": "Pass123!"}'
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "abc123",
    "username": "john123",
    "email": "john@example.com"
  }
}
```

### **Fetch Webtoons**
```bash
curl -X GET http://localhost:5000/webtoons
```

### **Add to Favorites**
```bash
curl -X POST http://localhost:5000/favorites \
-H "Content-Type: application/json" \
-H "Authorization: Bearer YOUR_JWT_TOKEN" \
-d '{"webtoonId": "webtoon_001"}'
```

---

## Tech Stack
- **Backend Framework**: Node.js + Express.js
- **Database**: Firebase Firestore
- **Authentication**: JWT (JSON Web Token)
- **Hosting**: Can be deployed on Vercel, Firebase Functions, or any Node server

---

## Roadmap
- [ ] Implement Admin roles for adding/editing webtoons
- [ ] Add pagination for webtoon listings
- [ ] Add rate limiting for search
- [ ] Add unit and integration tests
- [ ] Dockerize for easier deployment

---

## License
MIT License © 2025 May Hua
