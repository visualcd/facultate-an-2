# Ghid Deployment - Jurnal de Fitness și Nutriție Personal

Acest document oferă instrucțiuni detaliate pentru deployment-ul aplicației în producție.

## 📋 Cuprins

- [Pregătire pentru Deployment](#pregătire-pentru-deployment)
- [Deployment Database](#deployment-database)
- [Deployment API Server](#deployment-api-server)
- [Deployment Client](#deployment-client)
- [Configurare Finală](#configurare-finală)
- [Verificare și Testare](#verificare-și-testare)
- [Troubleshooting](#troubleshooting)

## 🔧 Pregătire pentru Deployment

### 1. Verificare Cod

Asigură-te că aplicația funcționează corect local:

```bash
# Test server
cd server
npm run build
npm start

# Test client
cd client
npm run build
npm start
```

### 2. Generare JWT Secret

Generează un JWT secret puternic pentru producție:

```bash
# Linux/macOS
openssl rand -base64 32

# Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

**IMPORTANT:** Nu folosi niciodată valoarea din `.env.example` în producție!

### 3. Pregătire Repository

```bash
# Asigură-te că toate modificările sunt committed
git add .
git commit -m "Prepare for deployment"
git push origin main
```

## 🗄️ Deployment Database

### Opțiunea 1: Supabase (Recomandat)

#### Avantaje
- ✅ Free tier generos (500MB database, 2GB bandwidth)
- ✅ Connection pooling built-in
- ✅ Backup automat
- ✅ Dashboard intuitiv
- ✅ Foarte rapid de configurat

#### Pași

1. **Creează cont pe [Supabase](https://supabase.com)**

2. **Creează proiect nou:**
   - Click "New Project"
   - Nume: `fitness-nutrition-journal`
   - Database Password: Generează o parolă puternică (salvează-o!)
   - Region: Alege cea mai apropiată de utilizatori (ex: `Europe West (London)`)
   - Click "Create new project"

3. **Obține Connection String:**
   - Navighează la Settings → Database
   - Scroll la "Connection string"
   - Selectează "Connection pooling" (important pentru producție!)
   - Copiază connection string-ul
   - Înlocuiește `[YOUR-PASSWORD]` cu parola ta

4. **Connection String Format:**
```
postgresql://postgres.xxxxx:[YOUR-PASSWORD]@aws-0-eu-west-1.pooler.supabase.com:6543/postgres?pgbouncer=true
```

5. **Testare Conexiune:**
```bash
cd server
DATABASE_URL="your-supabase-connection-string" npx prisma migrate deploy
```

### Opțiunea 2: Neon

#### Avantaje
- ✅ Free tier generos (3GB storage)
- ✅ Serverless PostgreSQL
- ✅ Branching pentru database (ca Git)
- ✅ Auto-scaling

#### Pași

1. **Creează cont pe [Neon](https://neon.tech)**

2. **Creează proiect nou:**
   - Click "Create a project"
   - Nume: `fitness-nutrition-journal`
   - Region: Alege apropiată de utilizatori
   - PostgreSQL version: 15 (latest)

3. **Obține Connection String:**
   - Dashboard → Connection Details
   - Copiază "Connection string"

4. **Connection String Format:**
```
postgresql://user:password@ep-xxx.region.aws.neon.tech/neondb?sslmode=require
```

### Opțiunea 3: Railway PostgreSQL

#### Avantaje
- ✅ Integrare perfectă cu Railway API deployment
- ✅ Configurare automată
- ✅ $5 credit gratuit lunar

#### Pași

1. **Creează cont pe [Railway](https://railway.app)**

2. **Creează proiect nou:**
   - Click "New Project"
   - Select "Provision PostgreSQL"

3. **Connection String:**
   - Railway generează automat variabila `DATABASE_URL`
   - Vei folosi `${{Postgres.DATABASE_URL}}` în configurare

## 🚀 Deployment API Server

### Opțiunea 1: Railway (Recomandat)

#### Avantaje
- ✅ Foarte simplu de configurat
- ✅ PostgreSQL inclus
- ✅ $5 credit gratuit lunar
- ✅ Deploy automat din GitHub
- ✅ Logs și monitoring excelente

#### Pași Detaliate

1. **Creează cont pe [Railway](https://railway.app)**

2. **Creează proiect nou:**
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Autorizează Railway să acceseze repository-ul
   - Selectează repository-ul `fitness-nutrition-journal`

3. **Adaugă PostgreSQL:**
   - În proiect, click "New"
   - Select "Database" → "Add PostgreSQL"
   - Railway va crea automat database-ul

4. **Configurează Service-ul API:**
   - Click pe service-ul creat din GitHub
   - Settings → Root Directory: `server`
   - Settings → Build Command:
     ```bash
     npm install && npm run build && npx prisma generate && npx prisma migrate deploy
     ```
   - Settings → Start Command:
     ```bash
     npm start
     ```

5. **Configurează Variabilele de Mediu:**
   - Click pe service → Variables
   - Adaugă următoarele variabile:

   ```bash
   NODE_ENV=production
   PORT=3001
   HOST=0.0.0.0
   LOG_LEVEL=info
   DATABASE_URL=${{Postgres.DATABASE_URL}}
   JWT_SECRET=<your-generated-secret>
   CLIENT_URL=https://your-app.vercel.app
   ```

   **Notă:** `${{Postgres.DATABASE_URL}}` se va înlocui automat cu connection string-ul PostgreSQL

6. **Deploy:**
   - Railway va detecta automat modificările și va face deploy
   - Așteaptă până build-ul se termină (2-3 minute)

7. **Obține URL-ul API:**
   - Settings → Domains
   - Click "Generate Domain"
   - Notează URL-ul generat (ex: `fitness-api.up.railway.app`)

8. **Verificare:**
```bash
curl https://your-api-domain.up.railway.app/health
```

### Opțiunea 2: Render

#### Avantaje
- ✅ Free tier disponibil
- ✅ SSL automat
- ✅ Deploy din GitHub

#### Pași Detaliate

1. **Creează cont pe [Render](https://render.com)**

2. **Creează PostgreSQL Database:**
   - Dashboard → New → PostgreSQL
   - Name: `fitness-nutrition-db`
   - Database: `fitness_journal`
   - User: `fitness_user`
   - Region: Alege apropiată
   - Plan: Free
   - Click "Create Database"
   - Notează "Internal Database URL"

3. **Creează Web Service:**
   - Dashboard → New → Web Service
   - Connect repository-ul GitHub
   - Name: `fitness-nutrition-api`
   - Region: Aceeași ca database-ul
   - Branch: `main`
   - Root Directory: `server`
   - Runtime: Node
   - Build Command:
     ```bash
     npm install && npm run build && npx prisma generate && npx prisma migrate deploy
     ```
   - Start Command:
     ```bash
     npm start
     ```
   - Plan: Free

4. **Configurează Variabilele de Mediu:**
   - În Web Service → Environment
   - Adaugă variabilele:

   ```bash
   NODE_ENV=production
   PORT=3001
   HOST=0.0.0.0
   LOG_LEVEL=info
   DATABASE_URL=<internal-database-url-from-step-2>
   JWT_SECRET=<your-generated-secret>
   CLIENT_URL=https://your-app.vercel.app
   ```

5. **Deploy:**
   - Click "Create Web Service"
   - Așteaptă build-ul (3-5 minute)

6. **Obține URL-ul:**
   - Notează URL-ul generat (ex: `fitness-api.onrender.com`)

**Notă despre Free Tier:** Render free tier "doarme" după 15 minute de inactivitate. Prima cerere după sleep va dura ~30 secunde.

## 💻 Deployment Client

### Vercel (Recomandat)

#### Avantaje
- ✅ Optimizat pentru Next.js
- ✅ Deploy automat din GitHub
- ✅ Preview deployments pentru PR-uri
- ✅ Edge network global
- ✅ Free tier generos

#### Pași Detaliate

1. **Creează cont pe [Vercel](https://vercel.com)**

2. **Import Project:**
   - Dashboard → Add New → Project
   - Import repository-ul GitHub
   - Selectează `fitness-nutrition-journal`

3. **Configurează Project:**
   - Framework Preset: Next.js (detectat automat)
   - Root Directory: `client`
   - Build Command: `npm run build` (default)
   - Output Directory: `.next` (default)
   - Install Command: `npm install` (default)

4. **Configurează Variabilele de Mediu:**
   - Environment Variables → Add
   - Adaugă:

   ```bash
   NEXT_PUBLIC_API_URL=https://your-api-domain.up.railway.app
   NODE_ENV=production
   ```

   **IMPORTANT:** Înlocuiește `your-api-domain.up.railway.app` cu URL-ul real al API-ului tău!

5. **Deploy:**
   - Click "Deploy"
   - Așteaptă build-ul (2-3 minute)

6. **Obține URL-ul:**
   - Notează URL-ul generat (ex: `fitness-app.vercel.app`)
   - Poți adăuga un custom domain în Settings → Domains

## 🔗 Configurare Finală

### 1. Actualizare CORS

Actualizează `CLIENT_URL` în variabilele de mediu ale API-ului cu URL-ul real Vercel:

**Railway:**
- Service → Variables → CLIENT_URL
- Schimbă în: `https://your-app.vercel.app`

**Render:**
- Web Service → Environment → CLIENT_URL
- Schimbă în: `https://your-app.vercel.app`

### 2. Re-deploy API

După actualizarea `CLIENT_URL`, re-deploy API-ul:

**Railway:**
- Service → Deployments → Deploy Latest

**Render:**
- Web Service → Manual Deploy → Deploy latest commit

### 3. Verificare CORS

```bash
curl -H "Origin: https://your-app.vercel.app" \
     -H "Access-Control-Request-Method: POST" \
     -H "Access-Control-Request-Headers: Content-Type" \
     -X OPTIONS \
     https://your-api-domain.up.railway.app/api/auth/login
```

Ar trebui să vezi header-ul `Access-Control-Allow-Origin` în răspuns.

## ✅ Verificare și Testare

### 1. Health Check API

```bash
curl https://your-api-domain.up.railway.app/health
```

Răspuns așteptat:
```json
{
  "status": "ok",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

### 2. Test Complet Flow

1. **Accesează aplicația:** `https://your-app.vercel.app`

2. **Înregistrare:**
   - Navighează la /register
   - Creează un cont nou
   - Verifică că primești token și ești redirecționat

3. **Completare Profil:**
   - Navighează la /profile
   - Completează înălțime, greutate actuală, greutate dorită
   - Verifică calculul BMI și macronutrienți

4. **Adaugă Antrenament:**
   - Navighează la /workouts
   - Adaugă un antrenament
   - Verifică că apare în listă

5. **Adaugă Masă:**
   - Navighează la /meals
   - Adaugă o masă
   - Verifică sumar zilnic

6. **Verifică Analytics:**
   - Navighează la /analytics
   - Verifică că graficele se încarcă

7. **Test Responsive:**
   - Deschide DevTools (F12)
   - Toggle device toolbar
   - Testează pe diferite dimensiuni

### 3. Seed Data (Opțional)

Pentru a popula database-ul cu date demo:

```bash
# Clonează repository-ul local
git clone <your-repo>
cd fitness-nutrition-journal/server

# Instalează dependențe
npm install

# Setează DATABASE_URL
export DATABASE_URL="your-production-database-url"

# Rulează seed
npm run seed
```

Conturi demo create:
- `demo@example.com` / `Demo123!`
- `ana.popescu@example.com` / `Ana123!`

## 🐛 Troubleshooting

### Eroare: "Cannot connect to database"

**Cauze posibile:**
- Connection string incorect
- Database nu acceptă conexiuni externe
- Firewall blochează conexiunea

**Soluții:**
1. Verifică `DATABASE_URL` în variabilele de mediu
2. Pentru Supabase, asigură-te că folosești connection pooling URL
3. Verifică că database-ul este în aceeași regiune ca API-ul (pentru latență)

### Eroare: "Prisma Client not generated"

**Cauze:**
- `npx prisma generate` nu rulează în build command
- `@prisma/client` este în `devDependencies`

**Soluții:**
1. Adaugă `npx prisma generate` în build command
2. Mută `@prisma/client` în `dependencies`:
```bash
cd server
npm install --save @prisma/client
```

### Eroare: "CORS policy blocked"

**Cauze:**
- `CLIENT_URL` nu este setat corect
- CORS middleware nu este configurat

**Soluții:**
1. Verifică `CLIENT_URL` în variabilele de mediu API
2. Asigură-te că URL-ul este exact (fără trailing slash)
3. Re-deploy API după modificare

### Eroare: "JWT verification failed"

**Cauze:**
- `JWT_SECRET` diferit între deployments
- Token expirat

**Soluții:**
1. Verifică că `JWT_SECRET` este același în toate instanțele
2. Logout și login din nou pentru token nou

### Eroare: "Module not found"

**Cauze:**
- Dependențe lipsă
- Build incomplet

**Soluții:**
1. Verifică că toate dependențele sunt în `dependencies`, nu `devDependencies`
2. Curăță cache și rebuild:
   - Railway: Settings → Clear Build Cache
   - Render: Manual Deploy → Clear build cache & deploy

### API lent pe Render Free Tier

**Cauză:**
- Render free tier "doarme" după 15 minute inactivitate

**Soluții:**
1. Upgrade la paid tier ($7/lună)
2. Folosește un service de "keep-alive" (ping periodic)
3. Migrează la Railway (nu doarme)

### Build timeout

**Cauze:**
- Build command prea complex
- Dependențe mari

**Soluții:**
1. Optimizează `package.json` (elimină dependențe nefolosite)
2. Folosește cache pentru `node_modules`
3. Upgrade la plan cu mai mult timp de build

## 📊 Monitoring și Logs

### Railway

- **Logs:** Service → Logs (real-time)
- **Metrics:** Service → Metrics (CPU, RAM, Network)
- **Database:** PostgreSQL → Metrics

### Render

- **Logs:** Web Service → Logs
- **Metrics:** Web Service → Metrics
- **Database:** PostgreSQL → Metrics

### Vercel

- **Logs:** Project → Deployments → View Function Logs
- **Analytics:** Project → Analytics
- **Speed Insights:** Project → Speed Insights

## 🔐 Securitate Post-Deployment

### Checklist Securitate

- [ ] `JWT_SECRET` generat securizat (nu valoarea din .env.example)
- [ ] `DATABASE_URL` nu este expus public
- [ ] HTTPS activat (automat pe Vercel/Railway/Render)
- [ ] CORS configurat corect (doar domeniul tău)
- [ ] Rate limiting activat (configurat în `src/config/security.ts`)
- [ ] Variabilele de mediu nu sunt în Git
- [ ] Parole database puternice
- [ ] Backup database configurat (automat pe Supabase/Neon)

### Recomandări Suplimentare

1. **Monitoring Erori:**
   - Integrează Sentry pentru error tracking
   - Configurează alerte pentru erori critice

2. **Backup Database:**
   - Supabase: Backup automat zilnic
   - Neon: Branching pentru backup
   - Railway: Configurează backup manual

3. **SSL/TLS:**
   - Toate platformele oferă SSL automat
   - Verifică că toate cererile folosesc HTTPS

4. **Environment Variables:**
   - Nu commit niciodată `.env` în Git
   - Folosește secrets management al platformei

## 📈 Scalare

### Când să scalezi

- API response time > 1s consistent
- Database connections maxed out
- CPU/RAM usage > 80% consistent

### Opțiuni Scalare

**Railway:**
- Upgrade plan pentru mai multe resurse
- Add replicas pentru load balancing

**Render:**
- Upgrade la Standard plan
- Enable auto-scaling

**Database:**
- Upgrade plan pentru mai multe conexiuni
- Enable connection pooling (Supabase/Neon)
- Consider read replicas pentru read-heavy workloads

## 🎉 Deployment Complet!

Aplicația ta este acum live în producție! 

**URL-uri:**
- Client: `https://your-app.vercel.app`
- API: `https://your-api-domain.up.railway.app`

**Next Steps:**
- Monitorizează logs pentru erori
- Testează pe dispozitive reale
- Colectează feedback de la utilizatori
- Iterează și îmbunătățește

**Resurse Utile:**
- [Vercel Documentation](https://vercel.com/docs)
- [Railway Documentation](https://docs.railway.app)
- [Render Documentation](https://render.com/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
