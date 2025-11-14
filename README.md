# Jurnal de Fitness și Nutriție Personal

O aplicație web full-stack pentru monitorizarea progresului în fitness și nutriție. Aplicația permite utilizatorilor să își înregistreze antrenamentele, mesele, să calculeze BMI și macronutrienți, și să vizualizeze progresul prin grafice interactive.

## 📋 Cuprins

- [Quick Start](#-quick-start)
- [Caracteristici](#-caracteristici)
- [Structura Proiectului](#-structura-proiectului)
- [Tehnologii](#️-tehnologii)
- [Configurare Inițială](#-configurare-inițială)
- [Rulare Aplicație](#-rulare-aplicație)
- [Variabile de Mediu](#-variabile-de-mediu)
- [Scripts Disponibile](#️-scripts-disponibile)
- [API Documentation](#-api-documentation)
- [Deployment](#-deployment)
- [Seed Data](#-seed-data)
- [Documentație Suplimentară](#-documentație-suplimentară)

## 🚀 Quick Start

```bash
# 1. Clonează repository-ul
git clone <repository-url>
cd fitness-nutrition-journal

# 2. Setup Server
cd server
npm install
cp .env.example .env
# Editează .env cu configurările tale

# 3. Setup Database
createdb fitness_journal
npx prisma migrate dev --name init
npx prisma generate

# 4. Seed Data (opțional)
npm run seed

# 5. Pornește Server (Terminal 1)
npm run dev

# 6. Setup Client (Terminal 2)
cd ../client
npm install
cp .env.local.example .env.local

# 7. Pornește Client
npm run dev

# 8. Accesează aplicația
# Client: http://localhost:3000
# API: http://localhost:3001
```

**Conturi Demo:**
- Email: `demo@example.com` / Parolă: `Demo123!`
- Email: `ana.popescu@example.com` / Parolă: `Ana123!`

## ✨ Caracteristici

- 🔐 **Autentificare securizată** cu JWT și bcrypt
- 👤 **Gestionare profil** cu calcul automat BMI și macronutrienți
- 💪 **Înregistrare antrenamente** cu detalii despre exerciții, seturi, repetiții
- 🍽️ **Tracking nutriție** cu calcul calorii și macronutrienți zilnici
- 🤖 **Sugestii de mese** personalizate bazate pe obiective
- 📊 **Analytics și grafice** pentru vizualizare progres
- 📱 **Design responsive** optimizat pentru mobil, tabletă și desktop
- ♿ **Accesibilitate WCAG** cu suport complet pentru screen readers
- 🔒 **Securitate** cu rate limiting, CORS, și sanitizare input

## 📁 Structura Proiectului

```
.
├── client/                 # Next.js front-end application
│   ├── app/               # Next.js App Router pages
│   ├── components/        # React components
│   ├── contexts/          # React contexts (Auth)
│   ├── hooks/             # Custom React hooks
│   ├── lib/               # API client și utilități
│   └── types/             # TypeScript type definitions
├── server/                # Fastify back-end API
│   ├── prisma/           # Prisma schema și migrări
│   ├── src/
│   │   ├── config/       # Configurări (security)
│   │   ├── data/         # Seed scripts
│   │   ├── middleware/   # Fastify middleware
│   │   ├── routes/       # API route handlers
│   │   ├── services/     # Business logic
│   │   ├── tests/        # Integration tests
│   │   ├── types/        # TypeScript types
│   │   ├── utils/        # Utilități și helpers
│   │   └── validation/   # Zod schemas
│   └── dist/             # Compiled JavaScript
└── README.md
```

## 🛠️ Tehnologii

### Front-End
- **Next.js 14+** (App Router) - React framework
- **React 18+** cu TypeScript - UI library
- **Tailwind CSS** - Utility-first CSS framework
- **Recharts** - Grafice și vizualizări
- **React Hook Form** - Gestionare formulare
- **Zod** - Validare schema
- **Axios** - HTTP client

### Back-End
- **Fastify** - Web framework performant
- **Prisma ORM** - Type-safe database client
- **PostgreSQL** - Bază de date relațională
- **JWT** - Autentificare stateless
- **bcrypt** - Hashing parole
- **Pino** - Logging structurat
- **Zod** - Validare runtime

## Configurare Inițială

### Cerințe
- Node.js 18+
- PostgreSQL 14+
- npm sau yarn

### Instalare

1. **Clonează repository-ul**
```bash
git clone <repository-url>
cd fitness-nutrition-journal
```

2. **Configurare Server**
```bash
cd server
npm install
cp .env.example .env
# Editează .env cu configurările tale de bază de date
```

3. **Configurare Client**
```bash
cd client
npm install
cp .env.local.example .env.local
```

4. **Setup Bază de Date**
```bash
cd server
# Creează baza de date PostgreSQL
createdb fitness_journal

# Rulează migrările Prisma
npx prisma migrate dev --name init

# Generează Prisma Client
npx prisma generate
```

## Rulare Aplicație

### Development

**Terminal 1 - Server:**
```bash
cd server
npm run dev
```
Server va rula pe `http://localhost:3001`

**Terminal 2 - Client:**
```bash
cd client
npm run dev
```
Client va rula pe `http://localhost:3000`

### Production Build

**Server:**
```bash
cd server
npm run build
npm start
```

**Client:**
```bash
cd client
npm run build
npm start
```

## 🔧 Variabile de Mediu

### Server (.env)

Creează fișierul `server/.env` cu următoarele variabile:

```bash
# Server Configuration
PORT=3001                    # Port pentru API server
HOST=0.0.0.0                # Host binding (0.0.0.0 pentru toate interfețele)
NODE_ENV=development        # Environment: development | production | test
LOG_LEVEL=info             # Nivel logging: trace | debug | info | warn | error | fatal

# Database Configuration
DATABASE_URL="postgresql://user:password@localhost:5432/fitness_journal?schema=public"
# Format: postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=SCHEMA
# Pentru producție, folosește connection string de la provider-ul tău (Supabase, Neon, Railway)

# JWT Configuration
JWT_SECRET=your-secret-key-change-in-production
# IMPORTANT: Generează un secret puternic pentru producție
# Comandă: openssl rand -base64 32

# Client Configuration (pentru CORS)
CLIENT_URL=http://localhost:3000
# Pentru producție: https://your-domain.vercel.app

# Security Configuration
# Rate limiting este configurat în src/config/security.ts
# Ajustează valorile în funcție de nevoile aplicației
```

### Client (.env.local)

Creează fișierul `client/.env.local` cu următoarele variabile:

```bash
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:3001
# Pentru producție: https://your-api-domain.com

# Environment
NODE_ENV=development        # development | production
```

### Generare JWT Secret Securizat

Pentru producție, generează un JWT secret puternic:

```bash
# Linux/macOS
openssl rand -base64 32

# Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

## 📚 API Documentation

Base URL: `http://localhost:3001` (development) sau `https://your-api-domain.com` (production)

### Health Check

#### GET /health
Verifică starea serverului.

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

---

### Authentication

#### POST /api/auth/register
Înregistrează un utilizator nou.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "SecurePass123!"
}
```

**Response (201):**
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
- `400` - Email invalid sau parolă prea scurtă
- `409` - Email deja înregistrat

#### POST /api/auth/login
Autentifică un utilizator existent.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "SecurePass123!"
}
```

**Response (200):**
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

#### GET /api/auth/me
Returnează informații despre utilizatorul autentificat.

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "id": "clx123abc",
  "email": "user@example.com",
  "createdAt": "2024-01-15T10:30:00.000Z"
}
```

---

### Profile

Toate endpoint-urile de profil necesită autentificare (header `Authorization: Bearer <token>`).

#### GET /api/profile
Returnează profilul utilizatorului autentificat.

**Response (200):**
```json
{
  "id": "clx456def",
  "userId": "clx123abc",
  "height": 175,
  "currentWeight": 70,
  "targetWeight": 65,
  "age": 30,
  "gender": "male",
  "activityLevel": "moderate",
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:30:00.000Z"
}
```

#### PUT /api/profile
Actualizează profilul utilizatorului.

**Request Body:**
```json
{
  "height": 175,
  "currentWeight": 70,
  "targetWeight": 65,
  "age": 30,
  "gender": "male",
  "activityLevel": "moderate"
}
```

**Response (200):** Profil actualizat (același format ca GET)

#### GET /api/profile/bmi
Calculează BMI-ul utilizatorului.

**Response (200):**
```json
{
  "value": 22.86,
  "category": "normal"
}
```

**Categories:** `underweight`, `normal`, `overweight`, `obese`

#### GET /api/profile/macros
Calculează macronutrienții zilnici necesari.

**Response (200):**
```json
{
  "calories": 2200,
  "protein": 165,
  "carbs": 220,
  "fats": 73
}
```

---

### Workouts

Toate endpoint-urile necesită autentificare.

#### GET /api/workouts
Returnează lista de antrenamente.

**Query Parameters:**
- `startDate` (optional): ISO date string
- `endDate` (optional): ISO date string
- `exerciseName` (optional): Filtrare după nume exercițiu

**Response (200):**
```json
[
  {
    "id": "clx789ghi",
    "userId": "clx123abc",
    "date": "2024-01-15T10:00:00.000Z",
    "exerciseName": "Push-ups",
    "sets": 3,
    "reps": 15,
    "weight": null,
    "duration": 10,
    "notes": "Felt strong today",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
]
```

#### POST /api/workouts
Creează un antrenament nou.

**Request Body:**
```json
{
  "date": "2024-01-15T10:00:00.000Z",
  "exerciseName": "Push-ups",
  "sets": 3,
  "reps": 15,
  "weight": 0,
  "duration": 10,
  "notes": "Felt strong today"
}
```

**Response (201):** Antrenament creat

#### GET /api/workouts/:id
Returnează un antrenament specific.

**Response (200):** Obiect workout

#### PUT /api/workouts/:id
Actualizează un antrenament.

**Request Body:** Același format ca POST

**Response (200):** Antrenament actualizat

#### DELETE /api/workouts/:id
Șterge un antrenament.

**Response (204):** No content

---

### Meals

Toate endpoint-urile necesită autentificare.

#### GET /api/meals
Returnează lista de mese.

**Query Parameters:**
- `startDate` (optional): ISO date string
- `endDate` (optional): ISO date string
- `mealType` (optional): breakfast | lunch | dinner | snack

**Response (200):**
```json
[
  {
    "id": "clx012jkl",
    "userId": "clx123abc",
    "date": "2024-01-15T08:00:00.000Z",
    "name": "Omletă cu legume",
    "mealType": "breakfast",
    "calories": 350,
    "protein": 25,
    "carbs": 20,
    "fats": 18,
    "notes": "Delicious!",
    "createdAt": "2024-01-15T08:30:00.000Z",
    "updatedAt": "2024-01-15T08:30:00.000Z"
  }
]
```

#### POST /api/meals
Creează o masă nouă.

**Request Body:**
```json
{
  "date": "2024-01-15T08:00:00.000Z",
  "name": "Omletă cu legume",
  "mealType": "breakfast",
  "calories": 350,
  "protein": 25,
  "carbs": 20,
  "fats": 18,
  "notes": "Delicious!"
}
```

**Response (201):** Masă creată

#### GET /api/meals/:id
Returnează o masă specifică.

**Response (200):** Obiect meal

#### PUT /api/meals/:id
Actualizează o masă.

**Request Body:** Același format ca POST

**Response (200):** Masă actualizată

#### DELETE /api/meals/:id
Șterge o masă.

**Response (204):** No content

#### GET /api/meals/daily/:date
Returnează sumar zilnic pentru o dată specifică.

**Parameters:**
- `date`: ISO date string (ex: 2024-01-15)

**Response (200):**
```json
{
  "date": "2024-01-15",
  "totalCalories": 2150,
  "totalProtein": 165,
  "totalCarbs": 220,
  "totalFats": 73,
  "meals": [...]
}
```

#### GET /api/meals/suggestions
Returnează sugestii de mese personalizate.

**Response (200):**
```json
[
  {
    "name": "Omletă cu legume și brânză",
    "mealType": "breakfast",
    "ingredients": ["3 ouă", "50g brânză", "legume"],
    "calories": 350,
    "protein": 28,
    "carbs": 12,
    "fats": 22,
    "instructions": "Bate ouăle..."
  }
]
```

---

### Analytics

Toate endpoint-urile necesită autentificare.

#### GET /api/analytics/weight
Returnează evoluția greutății în timp.

**Query Parameters:**
- `startDate` (optional): ISO date string
- `endDate` (optional): ISO date string

**Response (200):**
```json
[
  {
    "date": "2024-01-15",
    "weight": 70
  },
  {
    "date": "2024-01-16",
    "weight": 69.8
  }
]
```

#### GET /api/analytics/calories
Returnează aportul caloric zilnic.

**Query Parameters:**
- `startDate` (optional): ISO date string
- `endDate` (optional): ISO date string

**Response (200):**
```json
[
  {
    "date": "2024-01-15",
    "calories": 2150,
    "protein": 165,
    "carbs": 220,
    "fats": 73
  }
]
```

#### GET /api/analytics/workouts
Returnează statistici despre antrenamente.

**Query Parameters:**
- `startDate` (optional): ISO date string
- `endDate` (optional): ISO date string

**Response (200):**
```json
{
  "totalWorkouts": 15,
  "totalDuration": 450,
  "exerciseBreakdown": {
    "Push-ups": 5,
    "Squats": 5,
    "Running": 5
  },
  "weeklyFrequency": 3.75
}
```

---

### Error Responses

Toate endpoint-urile pot returna următoarele erori:

**400 Bad Request:**
```json
{
  "status": "error",
  "message": "Validation error: email is required"
}
```

**401 Unauthorized:**
```json
{
  "status": "error",
  "message": "Authentication required"
}
```

**403 Forbidden:**
```json
{
  "status": "error",
  "message": "Access denied"
}
```

**404 Not Found:**
```json
{
  "status": "error",
  "message": "Resource not found"
}
```

**500 Internal Server Error:**
```json
{
  "status": "error",
  "message": "Internal server error"
}
```

## 🚀 Deployment

### Deployment pe Vercel (Recomandat pentru Next.js)

#### 1. Pregătire Client

1. **Creează cont pe [Vercel](https://vercel.com)**

2. **Instalează Vercel CLI (opțional):**
```bash
npm install -g vercel
```

3. **Deploy din GitHub:**
   - Conectează repository-ul GitHub la Vercel
   - Setează Root Directory la `client`
   - Configurează variabilele de mediu:
     - `NEXT_PUBLIC_API_URL`: URL-ul API-ului tău în producție

4. **Deploy manual cu CLI:**
```bash
cd client
vercel --prod
```

#### 2. Deployment Server (Opțiuni)

##### Opțiunea A: Railway (Recomandat)

1. **Creează cont pe [Railway](https://railway.app)**

2. **Creează proiect nou și adaugă servicii:**
   - PostgreSQL database
   - Node.js service pentru API

3. **Configurează variabilele de mediu:**
```bash
PORT=3001
NODE_ENV=production
DATABASE_URL=${{Postgres.DATABASE_URL}}  # Auto-generat de Railway
JWT_SECRET=<generat-cu-openssl-rand-base64-32>
CLIENT_URL=https://your-app.vercel.app
LOG_LEVEL=info
```

4. **Configurează build și start commands:**
   - Build Command: `npm install && npm run build && npx prisma generate && npx prisma migrate deploy`
   - Start Command: `npm start`
   - Root Directory: `server`

5. **Deploy:**
   - Railway va detecta automat `package.json` și va face deploy
   - Notează URL-ul generat pentru API

##### Opțiunea B: Render

1. **Creează cont pe [Render](https://render.com)**

2. **Creează PostgreSQL database:**
   - New → PostgreSQL
   - Notează Internal Database URL

3. **Creează Web Service:**
   - New → Web Service
   - Conectează repository-ul
   - Setează:
     - Root Directory: `server`
     - Build Command: `npm install && npm run build && npx prisma generate && npx prisma migrate deploy`
     - Start Command: `npm start`

4. **Configurează variabilele de mediu** (la fel ca Railway)

##### Opțiunea C: Vercel (pentru API)

**Notă:** Vercel are limitări pentru API-uri cu conexiuni database persistente. Recomandăm Railway sau Render pentru API.

Dacă totuși vrei să folosești Vercel:

1. Creează `vercel.json` în `server/`:
```json
{
  "version": 2,
  "builds": [
    {
      "src": "src/index.ts",
      "use": "@vercel/node"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "src/index.ts"
    }
  ]
}
```

2. Modifică `src/index.ts` pentru Vercel serverless
3. Folosește connection pooling pentru database (PgBouncer)

### Database în Cloud

#### Opțiunea A: Supabase (Recomandat)

1. **Creează cont pe [Supabase](https://supabase.com)**

2. **Creează proiect nou:**
   - Alege regiune apropiată de utilizatori
   - Notează parola database

3. **Obține connection string:**
   - Settings → Database → Connection string
   - Folosește "Connection pooling" pentru producție
   - Format: `postgresql://postgres:[PASSWORD]@[HOST]:6543/postgres?pgbouncer=true`

4. **Actualizează `DATABASE_URL` în variabilele de mediu**

5. **Rulează migrări:**
```bash
cd server
DATABASE_URL="your-supabase-url" npx prisma migrate deploy
```

#### Opțiunea B: Neon

1. **Creează cont pe [Neon](https://neon.tech)**

2. **Creează proiect nou:**
   - Alege regiune
   - Notează connection string

3. **Folosește connection string în `DATABASE_URL`**

#### Opțiunea C: Railway PostgreSQL

- Dacă folosești Railway pentru API, poți folosi PostgreSQL-ul lor inclus
- Se configurează automat cu variabila `${{Postgres.DATABASE_URL}}`

### Post-Deployment

#### 1. Verificare Health Check

```bash
curl https://your-api-domain.com/health
```

#### 2. Rulare Seed Data (Opțional)

```bash
# Conectează-te la server prin SSH sau rulează local cu DATABASE_URL de producție
DATABASE_URL="your-production-url" npm run seed
```

#### 3. Testare Completă

- Înregistrează un cont nou
- Completează profilul
- Adaugă antrenamente și mese
- Verifică analytics
- Testează pe dispozitive mobile

#### 4. Monitoring

- **Vercel:** Dashboard automat pentru client
- **Railway/Render:** Logs și metrics în dashboard
- **Supabase:** Database metrics și logs

### Checklist Deployment

- [ ] Database PostgreSQL configurat în cloud
- [ ] Migrări Prisma rulate în producție
- [ ] JWT_SECRET generat securizat (nu folosi valoarea din .env.example!)
- [ ] Variabile de mediu configurate pentru server
- [ ] API deployment funcțional (verificat cu /health)
- [ ] Variabile de mediu configurate pentru client (NEXT_PUBLIC_API_URL)
- [ ] Client deployment funcțional
- [ ] CORS configurat corect (CLIENT_URL în server)
- [ ] Testare completă a tuturor funcționalităților
- [ ] Seed data rulat (opțional, pentru demo)

### Troubleshooting Deployment

**Eroare: "Cannot connect to database"**
- Verifică `DATABASE_URL` este corect
- Verifică că database-ul acceptă conexiuni externe
- Pentru Supabase, folosește connection pooling URL

**Eroare: "Prisma Client not generated"**
- Adaugă `npx prisma generate` în build command
- Verifică că `@prisma/client` este în `dependencies`, nu `devDependencies`

**Eroare: "CORS policy"**
- Verifică `CLIENT_URL` în variabilele de mediu server
- Verifică `NEXT_PUBLIC_API_URL` în variabilele de mediu client

**Eroare: "JWT verification failed"**
- Verifică că `JWT_SECRET` este același în toate instanțele server
- Nu folosi valori diferite între deployments

## 🛠️ Scripts Disponibile

### Server Scripts

```bash
cd server

# Development
npm run dev                    # Pornește server în modul development cu hot-reload

# Build și Production
npm run build                  # Compilează TypeScript în JavaScript
npm start                      # Pornește server în modul production

# Database (Prisma)
npm run prisma:generate        # Generează Prisma Client
npm run prisma:migrate         # Creează și aplică migrare nouă
npm run prisma:studio          # Deschide Prisma Studio (GUI pentru database)

# Seed Data
npm run seed                   # Populează database cu rețete și date demo
npm run seed:demo              # Populează doar cu date demo (utilizatori, antrenamente, mese)

# Testing
npm run test                   # Rulează teste de integrare
npm run test:integration       # Rulează teste de integrare
npm run test:performance       # Rulează teste de performanță
npm run test:health            # Verifică health check
```

### Client Scripts

```bash
cd client

# Development
npm run dev                    # Pornește Next.js în modul development

# Build și Production
npm run build                  # Creează build optimizat pentru producție
npm start                      # Pornește server Next.js în modul production

# Linting
npm run lint                   # Verifică cod cu ESLint
```

### Prisma Commands (Detaliate)

```bash
cd server

# Generează Prisma Client (după modificări schema)
npx prisma generate

# Creează migrare nouă
npx prisma migrate dev --name <migration-name>

# Aplică migrări în producție (fără seed)
npx prisma migrate deploy

# Deschide Prisma Studio (GUI pentru database)
npx prisma studio

# Reset database (ATENȚIE: șterge toate datele!)
npx prisma migrate reset

# Verifică status migrări
npx prisma migrate status

# Formatează schema Prisma
npx prisma format

# Validează schema Prisma
npx prisma validate

# Pull schema din database existentă
npx prisma db pull

# Push schema la database fără migrări (development only)
npx prisma db push
```

## Seed Data

Aplicația include scripturi pentru popularea bazei de date cu date demo:

```bash
cd server

# Populează cu date demo (utilizatori, antrenamente, mese)
npm run seed

# Sau rulează doar seed-ul pentru date demo
npm run seed:demo
```

**Conturi Demo:**
- Email: `demo@example.com` / Parolă: `Demo123!`
- Email: `ana.popescu@example.com` / Parolă: `Ana123!`

## Utilități

Aplicația include funcții utilitare pentru conversii și formatare:

- **Conversii**: kg/lbs, cm/inches, cm/feet+inches
- **Formatare**: date, numere, macronutrienți, calorii, BMI, durată

Vezi [server/UTILITIES.md](server/UTILITIES.md) pentru documentație completă și exemple.

## 📚 Documentație Suplimentară

> **📖 [DOCUMENTATION_INDEX.md](DOCUMENTATION_INDEX.md)** - Index complet al întregii documentații cu ghid de navigare

### Ghiduri Principale
- **[DEPLOYMENT.md](DEPLOYMENT.md)** - Ghid complet deployment în producție
- **[PRODUCTION_CHECKLIST.md](PRODUCTION_CHECKLIST.md)** - Checklist pentru deployment
- **[PRODUCTION_TESTING.md](PRODUCTION_TESTING.md)** - Ghid testare în producție
- **[API_DOCUMENTATION.md](API_DOCUMENTATION.md)** - Documentație detaliată API
- **[ENVIRONMENT_VARIABLES.md](ENVIRONMENT_VARIABLES.md)** - Documentație variabile de mediu
- **[SETUP.md](SETUP.md)** - Ghid detaliat de configurare locală

### Documentație Tehnică
- **[server/UTILITIES.md](server/UTILITIES.md)** - Utilități, conversii și seed data
- **[server/SECURITY.md](server/SECURITY.md)** - Implementare securitate și best practices
- **[server/LOGGING.md](server/LOGGING.md)** - Sistem de logging structurat
- **[ERROR_HANDLING.md](ERROR_HANDLING.md)** - Gestionare erori și validare

### Documentație Front-End
- **[client/ACCESSIBILITY.md](client/ACCESSIBILITY.md)** - Ghid accesibilitate WCAG
- **[client/RESPONSIVE_DESIGN.md](client/RESPONSIVE_DESIGN.md)** - Design responsive
- **[client/components/auth/README.md](client/components/auth/README.md)** - Componente autentificare
- **[client/components/layout/README.md](client/components/layout/README.md)** - Componente layout

### Documentație Testing
- **[TESTING_GUIDE.md](TESTING_GUIDE.md)** - Ghid testare aplicație
- **[RUN_TESTS.md](RUN_TESTS.md)** - Instrucțiuni rulare teste
- **[server/src/tests/README.md](server/src/tests/README.md)** - Teste server

### Alte Resurse
- **[REQUIREMENTS_VERIFICATION.md](REQUIREMENTS_VERIFICATION.md)** - Verificare cerințe
- **[BROWSER_COMPATIBILITY.md](BROWSER_COMPATIBILITY.md)** - Compatibilitate browsere
- **[MEAL_SUGGESTIONS_IMPLEMENTATION.md](MEAL_SUGGESTIONS_IMPLEMENTATION.md)** - Implementare sugestii mese

## 🤝 Contribuții

Contribuțiile sunt binevenite! Pentru modificări majore:

1. Fork repository-ul
2. Creează un branch pentru feature (`git checkout -b feature/AmazingFeature`)
3. Commit modificările (`git commit -m 'Add some AmazingFeature'`)
4. Push la branch (`git push origin feature/AmazingFeature`)
5. Deschide un Pull Request

## 📝 Licență

ISC

## 👥 Autori

Dezvoltat ca parte a proiectului Jurnal de Fitness și Nutriție Personal.

## 🙏 Mulțumiri

- Next.js team pentru framework-ul excelent
- Prisma team pentru ORM-ul type-safe
- Fastify team pentru framework-ul performant
- Comunitatea open-source pentru toate bibliotecile folosite
