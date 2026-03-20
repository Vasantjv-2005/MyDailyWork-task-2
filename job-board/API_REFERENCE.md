# JobBoard API Reference

Complete API specification for the JobBoard backend integration.

## Base URL
```
http://localhost:5000
```

## Authentication

All protected endpoints require a Bearer token in the Authorization header:

```
Authorization: Bearer {token}
```

## Endpoints

### Authentication

#### Sign Up
Create a new user account.

**Endpoint:** `POST /auth/signup`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "secure_password",
  "role": "employer"
}
```

**Response (200):**
```json
{
  "token": "jwt_token_here",
  "user": {
    "id": "user_123",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "employer"
  }
}
```

**Error Responses:**
- `400` - Invalid request or user already exists
- `500` - Server error

---

#### Login
Authenticate user and receive token.

**Endpoint:** `POST /auth/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "secure_password"
}
```

**Response (200):**
```json
{
  "token": "jwt_token_here",
  "user": {
    "id": "user_123",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "employer"
  }
}
```

**Error Responses:**
- `401` - Invalid credentials
- `404` - User not found
- `500` - Server error

---

### Jobs

#### Get All Jobs
Retrieve all available job listings.

**Endpoint:** `GET /jobs`

**Query Parameters:** (Optional)
- `skip` - Number of jobs to skip (default: 0)
- `limit` - Number of jobs to return (default: 20)
- `search` - Search term for title/company

**Response (200):**
```json
[
  {
    "id": "job_123",
    "title": "Senior React Developer",
    "company": "TechCorp",
    "location": "San Francisco, CA",
    "description": "Detailed job description...",
    "salary": "$120k - $160k",
    "createdAt": "2024-01-15T10:30:00Z"
  },
  {
    "id": "job_124",
    "title": "Full Stack Developer",
    "company": "StartupXYZ",
    "location": "New York, NY",
    "description": "Detailed job description...",
    "salary": "$100k - $140k",
    "createdAt": "2024-01-14T15:45:00Z"
  }
]
```

**Error Responses:**
- `500` - Server error

---

#### Get Job by ID
Retrieve detailed information about a specific job.

**Endpoint:** `GET /jobs/{id}`

**Response (200):**
```json
{
  "id": "job_123",
  "title": "Senior React Developer",
  "company": "TechCorp",
  "location": "San Francisco, CA",
  "description": "Detailed job description...",
  "salary": "$120k - $160k",
  "createdAt": "2024-01-15T10:30:00Z"
}
```

**Error Responses:**
- `404` - Job not found
- `500` - Server error

---

#### Create Job
Post a new job listing (Employer only).

**Endpoint:** `POST /jobs`

**Headers:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "Senior React Developer",
  "company": "TechCorp",
  "location": "San Francisco, CA",
  "description": "Detailed job description...",
  "salary": "$120k - $160k"
}
```

**Response (201):**
```json
{
  "id": "job_123",
  "title": "Senior React Developer",
  "company": "TechCorp",
  "location": "San Francisco, CA",
  "description": "Detailed job description...",
  "salary": "$120k - $160k",
  "createdAt": "2024-01-15T10:30:00Z"
}
```

**Error Responses:**
- `400` - Invalid request
- `401` - Unauthorized or not an employer
- `500` - Server error

---

#### Apply for Job
Submit an application for a job posting.

**Endpoint:** `POST /jobs/{id}/apply`

**Headers:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:** (Optional)
```json
{
  "message": "I'm very interested in this position..."
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Application submitted successfully"
}
```

**Error Responses:**
- `400` - Already applied or invalid request
- `401` - Unauthorized or not a candidate
- `404` - Job not found
- `500` - Server error

---

## Data Models

### User
```typescript
interface User {
  id: string;
  name: string;
  email: string;
  role: 'employer' | 'candidate';
}
```

### Job
```typescript
interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  description: string;
  salary?: string;
  createdAt: string;
}
```

### Application
```typescript
interface Application {
  id: string;
  jobId: string;
  userId: string;
  status: 'pending' | 'reviewed' | 'accepted' | 'rejected';
  appliedAt: string;
}
```

## Error Handling

All error responses follow this format:

```json
{
  "error": "Error message",
  "status": 400,
  "timestamp": "2024-01-15T10:30:00Z"
}
```

### Common Error Codes

| Code | Message | Cause |
|------|---------|-------|
| 400 | Bad Request | Invalid request format or parameters |
| 401 | Unauthorized | Missing or invalid authentication token |
| 403 | Forbidden | User doesn't have permission for this action |
| 404 | Not Found | Resource doesn't exist |
| 409 | Conflict | Resource already exists (e.g., duplicate email) |
| 500 | Internal Server Error | Server-side error |

## Rate Limiting

- Rate limit: 100 requests per minute per IP
- Headers returned:
  ```
  X-RateLimit-Limit: 100
  X-RateLimit-Remaining: 95
  X-RateLimit-Reset: 1234567890
  ```

## CORS Headers

Required CORS headers from backend:

```
Access-Control-Allow-Origin: http://localhost:3000
Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS
Access-Control-Allow-Headers: Content-Type, Authorization
Access-Control-Allow-Credentials: true
```

## Pagination

For paginated endpoints, use these query parameters:

```
GET /jobs?skip=20&limit=10
```

Response format:
```json
{
  "data": [...],
  "total": 150,
  "skip": 20,
  "limit": 10
}
```

## Testing the API

### Using cURL

```bash
# Signup
curl -X POST http://localhost:5000/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "role": "employer"
  }'

# Get all jobs
curl http://localhost:5000/jobs

# Create job (requires auth)
curl -X POST http://localhost:5000/jobs \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "React Developer",
    "company": "TechCorp",
    "location": "San Francisco, CA",
    "description": "Job description...",
    "salary": "$100k - $150k"
  }'
```

### Using Postman

1. Import the endpoints listed above
2. Set `Base URL` to `http://localhost:5000`
3. For authenticated requests, add Bearer token to Authorization header
4. Test each endpoint

## Implementation Checklist

- [ ] User authentication (signup/login)
- [ ] Token generation and validation
- [ ] Job CRUD operations
- [ ] Role-based access control
- [ ] Application tracking
- [ ] Error handling
- [ ] CORS configuration
- [ ] Input validation
- [ ] Rate limiting
- [ ] Logging and monitoring

## Frontend Integration

The frontend automatically handles:
- Token storage in localStorage
- Request authorization headers
- Error handling and user feedback
- Loading states
- Response parsing

See `lib/api.ts` for the complete frontend integration code.

## Security Recommendations

1. **Authentication**
   - Use strong password hashing (bcrypt)
   - Implement JWT with appropriate expiration
   - Refresh token rotation

2. **Data Validation**
   - Validate all inputs on backend
   - Sanitize user data
   - Check request content-type

3. **Authorization**
   - Verify user role for protected actions
   - Check resource ownership
   - Implement proper access controls

4. **HTTPS**
   - Use HTTPS in production
   - Set secure cookie flags
   - Implement HSTS headers

5. **Rate Limiting**
   - Implement per-IP rate limiting
   - Prevent brute force attacks
   - Monitor unusual activity

## Support

For issues or questions about the API:
1. Check the error messages and status codes
2. Verify your request format matches the specification
3. Ensure authentication tokens are valid
4. Check backend logs for detailed errors
