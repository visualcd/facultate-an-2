# API Documentation - Jurnal de Fitness și Nutriție Personal

## Base URL

- **Development:** `http://localhost:3001`
- **Production:** `https://your-api-domain.com`

## Authentication

Majoritatea endpoint-urilor necesită autentificare prin JWT token.

### Header Format

```
Authorization: Bearer <your-jwt-token>
```

### Obținere Token

Token-ul se obține prin endpoint-urile `/api/auth/register` sau `/api/auth/login`.

## Response Format

### Success Response

```json
{
  "data": { ... }
}
```

### Error Response

```json
{
  "status": "error",
  "message": "Error description"
}
```

## Status Codes

- `200` - OK
- `201` - Created
- `204` - No Content
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

---

## Endpoints


### Health Check

#### GET /health

Verifică starea serverului.

**Authentication:** Nu necesită

**Response 200:**
```json
{
  "status": "ok",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

**Example:**
```bash
curl http://localhost:3001/health
```

---

### Authentication

#### POST /api/auth/register

Înregistrează un utilizator nou.

**Authentication:** Nu necesită

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "SecurePass123!"
}
```

**Validation:**
- Email: Valid email format
- Password: Minimum 6 caractere

**Response 201:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "clx123abc",
    "email": "user@example.com",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

**Errors:**
- `400` - Validation error (email invalid, parolă prea scurtă)
- `409` - Email deja înregistrat

**Example:**
```bash
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"SecurePass123!"}'
```


#### POST /api/auth/login

Autentifică un utilizator existent.

**Authentication:** Nu necesită

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "SecurePass123!"
}
```

**Response 200:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "clx123abc",
    "email": "user@example.com"
  }
}
```

**Errors:**
- `401` - Credențiale invalide

**Example:**
```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"SecurePass123!"}'
```

#### GET /api/auth/me

Returnează informații despre utilizatorul autentificat.

**Authentication:** Necesită

**Response 200:**
```json
{
  "id": "clx123abc",
  "email": "user@example.com",
  "createdAt": "2024-01-15T10:30:00.000Z"
}
```

**Example:**
```bash
curl http://localhost:3001/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

