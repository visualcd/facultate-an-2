# Environment Variables Documentation

Acest document descrie toate variabilele de mediu necesare pentru aplicație.

## 📋 Cuprins

- [Server Environment Variables](#server-environment-variables)
- [Client Environment Variables](#client-environment-variables)
- [Generare Valori Securizate](#generare-valori-securizate)
- [Environment-Specific Configurations](#environment-specific-configurations)

## 🖥️ Server Environment Variables

Fișier: `server/.env`

### PORT

- **Descriere:** Port-ul pe care serverul API va asculta
- **Tip:** Number
- **Default:** `3001`
- **Development:** `3001`
- **Production:** Setat automat de platformă (Railway, Render) sau `3001`
- **Obligatoriu:** Nu (folosește default)

**Exemplu:**
```bash
PORT=3001
```

### HOST

- **Descriere:** Adresa IP pe care serverul va asculta
- **Tip:** String (IP address)
- **Default:** `0.0.0.0`
- **Development:** `0.0.0.0` sau `localhost`
- **Production:** `0.0.0.0` (pentru a accepta conexiuni externe)
- **Obligatoriu:** Nu (folosește default)

**Exemplu:**
```bash
HOST=0.0.0.0
```

**Notă:** `0.0.0.0` permite conexiuni de pe toate interfețele de rețea.

### NODE_ENV

- **Descriere:** Environment-ul în care rulează aplicația
- **Tip:** String enum
- **Valori:** `development` | `production` | `test`
- **Default:** `development`
- **Development:** `development`
- **Production:** `production`
- **Obligatoriu:** Da

**Exemplu:**
```bash
NODE_ENV=production
```

**Impact:**
- `development`: Logging verbose, error stack traces complete
- `production`: Logging optimizat, error messages user-friendly
- `test`: Configurări pentru testing

### LOG_LEVEL

- **Descriere:** Nivelul de logging pentru Pino
- **Tip:** String enum
- **Valori:** `trace` | `debug` | `info` | `warn` | `error` | `fatal`
- **Default:** `info`
- **Development:** `debug` sau `info`
- **Production:** `info` sau `warn`
- **Obligatoriu:** Nu (folosește default)

**Exemplu:**
```bash
LOG_LEVEL=info
```

**Recomandări:**
- Development: `debug` pentru debugging detaliat
- Production: `info` pentru balance între informație și performanță
- Production (high traffic): `warn` pentru a reduce volumul de logs

### DATABASE_URL

- **Descriere:** Connection string pentru PostgreSQL database
- **Tip:** String (PostgreSQL connection URL)
- **Format:** `postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=SCHEMA`
- **Obligatoriu:** Da

**Exemplu Development:**
```bash
DATABASE_URL="postgresql://postgres:password@localhost:5432/fitness_journal?schema=public"
```

**Exemplu Production (Supabase):**
```bash
DATABASE_URL="postgresql://postgres.xxxxx:password@aws-0-eu-west-1.pooler.supabase.com:6543/postgres?pgbouncer=true"
```

**Exemplu Production (Neon):**
```bash
DATABASE_URL="postgresql://user:password@ep-xxx.region.aws.neon.tech/neondb?sslmode=require"
```

**Exemplu Production (Railway):**
```bash
DATABASE_URL=${{Postgres.DATABASE_URL}}
```

**Componente:**
- `USER`: Username database
- `PASSWORD`: Parolă database
- `HOST`: Hostname sau IP database server
- `PORT`: Port database (default PostgreSQL: 5432)
- `DATABASE`: Numele database-ului
- `schema`: Schema PostgreSQL (default: `public`)

**Notă Securitate:** Nu commit niciodată această valoare în Git!

### JWT_SECRET

- **Descriere:** Secret key pentru semnarea și verificarea JWT tokens
- **Tip:** String (random bytes encoded în base64)
- **Lungime minimă:** 32 caractere (recomandat: 64+)
- **Obligatoriu:** Da

**Exemplu (NU FOLOSI ÎN PRODUCȚIE):**
```bash
JWT_SECRET=your-secret-key-change-in-production
```

**Generare Securizată:**
```bash
# Linux/macOS
openssl rand -base64 32

# Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

**Exemplu Production:**
```bash
JWT_SECRET=8vK2mN9pQ4rS7tU1wX3yZ5aB6cD8eF0gH2iJ4kL6mN8oP0qR2sT4uV6wX8yZ0aB2c=
```

**Notă Securitate:**
- NICIODATĂ nu folosi valoarea din `.env.example`
- Diferit pentru fiecare environment
- Păstrează-l secret și securizat
- Dacă este compromis, toate token-urile devin invalide

### CLIENT_URL

- **Descriere:** URL-ul aplicației client pentru configurare CORS
- **Tip:** String (URL)
- **Format:** `http://` sau `https://` + domain
- **Obligatoriu:** Da

**Exemplu Development:**
```bash
CLIENT_URL=http://localhost:3000
```

**Exemplu Production:**
```bash
CLIENT_URL=https://fitness-app.vercel.app
```

**Notă:**
- Fără trailing slash (`/`)
- Trebuie să fie URL-ul exact al client-ului
- Folosit pentru CORS policy

---

## 💻 Client Environment Variables

Fișier: `client/.env.local`

### NEXT_PUBLIC_API_URL

- **Descriere:** URL-ul API-ului backend
- **Tip:** String (URL)
- **Format:** `http://` sau `https://` + domain
- **Obligatoriu:** Da

**Exemplu Development:**
```bash
NEXT_PUBLIC_API_URL=http://localhost:3001
```

**Exemplu Production:**
```bash
NEXT_PUBLIC_API_URL=https://fitness-api.up.railway.app
```

**Notă:**
- Prefix `NEXT_PUBLIC_` face variabila accesibilă în browser
- Fără trailing slash (`/`)
- Trebuie să fie URL-ul exact al API-ului

### NODE_ENV

- **Descriere:** Environment-ul Next.js
- **Tip:** String enum
- **Valori:** `development` | `production`
- **Default:** Setat automat de Next.js
- **Obligatoriu:** Nu (setat automat)

**Exemplu:**
```bash
NODE_ENV=production
```

**Notă:** De obicei nu trebuie setat manual, Next.js îl setează automat.

---

## 🔐 Generare Valori Securizate

### JWT Secret

**Metoda 1: OpenSSL (Linux/macOS)**
```bash
openssl rand -base64 32
```

**Metoda 2: Node.js**
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

**Metoda 3: Online (folosește cu precauție)**
- [RandomKeygen](https://randomkeygen.com/)
- Alege "CodeIgniter Encryption Keys" sau similar

### Database Password

**Metoda 1: OpenSSL**
```bash
openssl rand -base64 24
```

**Metoda 2: pwgen (Linux)**
```bash
pwgen -s 32 1
```

**Metoda 3: Platform-generated**
- Supabase, Neon, Railway generează automat parole puternice

---

## 🌍 Environment-Specific Configurations

### Development

**server/.env**
```bash
PORT=3001
HOST=0.0.0.0
NODE_ENV=development
LOG_LEVEL=debug
DATABASE_URL="postgresql://postgres:password@localhost:5432/fitness_journal?schema=public"
JWT_SECRET=dev-secret-change-in-production
CLIENT_URL=http://localhost:3000
```

**client/.env.local**
```bash
NEXT_PUBLIC_API_URL=http://localhost:3001
NODE_ENV=development
```

### Production (Vercel + Railway + Supabase)

**Railway (Server) Environment Variables:**
```bash
NODE_ENV=production
PORT=3001
HOST=0.0.0.0
LOG_LEVEL=info
DATABASE_URL=postgresql://postgres.xxxxx:PASSWORD@aws-0-eu-west-1.pooler.supabase.com:6543/postgres?pgbouncer=true
JWT_SECRET=<generated-with-openssl-rand-base64-32>
CLIENT_URL=https://fitness-app.vercel.app
```

**Vercel (Client) Environment Variables:**
```bash
NEXT_PUBLIC_API_URL=https://fitness-api.up.railway.app
NODE_ENV=production
```

### Production (Vercel + Render + Neon)

**Render (Server) Environment Variables:**
```bash
NODE_ENV=production
PORT=3001
HOST=0.0.0.0
LOG_LEVEL=info
DATABASE_URL=postgresql://user:password@ep-xxx.region.aws.neon.tech/neondb?sslmode=require
JWT_SECRET=<generated-with-openssl-rand-base64-32>
CLIENT_URL=https://fitness-app.vercel.app
```

**Vercel (Client) Environment Variables:**
```bash
NEXT_PUBLIC_API_URL=https://fitness-api.onrender.com
NODE_ENV=production
```

---

## ✅ Validation Checklist

Înainte de deployment, verifică:

### Server
- [ ] `PORT` setat (sau folosește default)
- [ ] `HOST` setat la `0.0.0.0`
- [ ] `NODE_ENV` setat la `production`
- [ ] `LOG_LEVEL` setat corespunzător
- [ ] `DATABASE_URL` corect și funcțional
- [ ] `JWT_SECRET` generat securizat (NU valoarea din .env.example!)
- [ ] `CLIENT_URL` setat la URL-ul exact al client-ului

### Client
- [ ] `NEXT_PUBLIC_API_URL` setat la URL-ul exact al API-ului
- [ ] `NODE_ENV` setat la `production` (sau lăsat să fie setat automat)

### Securitate
- [ ] Nicio variabilă de mediu nu este committed în Git
- [ ] `.gitignore` exclude fișierele `.env*`
- [ ] Parole și secrets generate securizat
- [ ] Valori diferite între development și production

---

## 🔍 Troubleshooting

### "Cannot connect to database"

**Verifică:**
1. `DATABASE_URL` este corect
2. Database-ul acceptă conexiuni externe
3. Firewall nu blochează conexiunea
4. Pentru Supabase: folosești connection pooling URL
5. Pentru Neon: `sslmode=require` este prezent

### "JWT verification failed"

**Verifică:**
1. `JWT_SECRET` este același în toate instanțele server
2. Nu folosești valori diferite între deployments
3. Token-ul nu a expirat

### "CORS policy blocked"

**Verifică:**
1. `CLIENT_URL` în server este exact URL-ul client-ului
2. `NEXT_PUBLIC_API_URL` în client este exact URL-ul API-ului
3. Fără trailing slash în URL-uri
4. Protocol corect (http vs https)

### "Environment variable not found"

**Verifică:**
1. Fișierul `.env` există în directorul corect
2. Variabila este scrisă corect (case-sensitive)
3. Pentru Next.js: variabilele publice au prefix `NEXT_PUBLIC_`
4. Server-ul a fost restartat după modificarea `.env`

---

## 📚 Resurse Suplimentare

- [Fastify Environment Variables](https://www.fastify.io/docs/latest/Reference/Server/#environment-variables)
- [Next.js Environment Variables](https://nextjs.org/docs/basic-features/environment-variables)
- [Prisma Connection URLs](https://www.prisma.io/docs/reference/database-reference/connection-urls)
- [JWT Best Practices](https://tools.ietf.org/html/rfc8725)
