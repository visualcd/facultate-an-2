# Production Testing Guide

Ghid pentru testarea aplicației în producție după deployment.

## 📋 Cuprins

- [Pre-Deployment Testing](#pre-deployment-testing)
- [Post-Deployment Testing](#post-deployment-testing)
- [Performance Testing](#performance-testing)
- [Security Testing](#security-testing)
- [User Acceptance Testing](#user-acceptance-testing)

## 🔍 Pre-Deployment Testing

Testează local înainte de deployment pentru a identifica probleme.

### 1. Build Testing

**Server:**
```bash
cd server
npm run build
npm start
```

Verifică:
- [ ] Build-ul se termină fără erori
- [ ] Server-ul pornește fără erori
- [ ] Health check funcționează: `curl http://localhost:3001/health`

**Client:**
```bash
cd client
npm run build
npm start
```

Verifică:
- [ ] Build-ul se termină fără erori
- [ ] Aplicația pornește pe port 3000
- [ ] Pagina se încarcă în browser

### 2. Integration Testing

```bash
cd server
npm run test:integration
```

Verifică:
- [ ] Toate testele pass
- [ ] Fără memory leaks
- [ ] Database connections se închid corect

### 3. Environment Variables Testing

Verifică că toate variabilele necesare sunt setate:

**Server:**
```bash
cd server
node -e "
require('dotenv').config();
const required = ['DATABASE_URL', 'JWT_SECRET', 'CLIENT_URL'];
const missing = required.filter(v => !process.env[v]);
if (missing.length) {
  console.error('Missing:', missing);
  process.exit(1);
}
console.log('All required variables set ✓');
"
```

**Client:**
```bash
cd client
node -e "
const fs = require('fs');
const env = fs.readFileSync('.env.local', 'utf8');
if (!env.includes('NEXT_PUBLIC_API_URL')) {
  console.error('Missing NEXT_PUBLIC_API_URL');
  process.exit(1);
}
console.log('All required variables set ✓');
"
```

---

## ✅ Post-Deployment Testing

Testează aplicația după deployment în producție.

### 1. Health Check

```bash
curl https://your-api-domain.com/health
```

**Expected Response:**
```json
{
  "status": "ok",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

Verifică:
- [ ] Status code: 200
- [ ] Response time < 500ms
- [ ] JSON valid

### 2. CORS Testing

```bash
curl -H "Origin: https://your-client-domain.com" \
     -H "Access-Control-Request-Method: POST" \
     -H "Access-Control-Request-Headers: Content-Type" \
     -X OPTIONS \
     https://your-api-domain.com/api/auth/login
```

Verifică:
- [ ] Header `Access-Control-Allow-Origin` prezent
- [ ] Valoare corectă (URL-ul client-ului)

### 3. Authentication Flow

#### Register
```bash
curl -X POST https://your-api-domain.com/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "TestPass123!"
  }'
```

Verifică:
- [ ] Status code: 201
- [ ] Token JWT returnat
- [ ] User object returnat

#### Login
```bash
curl -X POST https://your-api-domain.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "TestPass123!"
  }'
```

Verifică:
- [ ] Status code: 200
- [ ] Token JWT returnat

#### Get User Info
```bash
TOKEN="your-jwt-token"
curl https://your-api-domain.com/api/auth/me \
  -H "Authorization: Bearer $TOKEN"
```

Verifică:
- [ ] Status code: 200
- [ ] User info returnat

### 4. Complete User Flow

Testează manual în browser:

#### Step 1: Register
1. Navighează la `https://your-client-domain.com/register`
2. Completează formularul cu email și parolă
3. Click "Register"

Verifică:
- [ ] Fără erori în console
- [ ] Redirecționare la dashboard sau profile
- [ ] Token salvat (verifică în DevTools → Application → Local Storage)

#### Step 2: Profile
1. Navighează la `/profile`
2. Completează înălțime: `175` cm
3. Completează greutate actuală: `70` kg
4. Completează greutate dorită: `65` kg
5. Click "Save"

Verifică:
- [ ] Profil salvat cu succes
- [ ] BMI calculat și afișat
- [ ] Macronutrienți calculați și afișați
- [ ] Fără erori în console

#### Step 3: Workouts
1. Navighează la `/workouts`
2. Click "Add Workout"
3. Completează:
   - Date: Today
   - Exercise: "Push-ups"
   - Sets: 3
   - Reps: 15
4. Click "Save"

Verifică:
- [ ] Antrenament adăugat în listă
- [ ] Sortare cronologică inversă
- [ ] Edit funcționează
- [ ] Delete funcționează

#### Step 4: Meals
1. Navighează la `/meals`
2. Click "Add Meal"
3. Completează:
   - Date: Today
   - Name: "Omletă"
   - Type: Breakfast
   - Calories: 350
   - Protein: 25g
   - Carbs: 20g
   - Fats: 18g
4. Click "Save"

Verifică:
- [ ] Masă adăugată în listă
- [ ] Daily summary actualizat
- [ ] Sugestii de mese afișate
- [ ] Edit funcționează
- [ ] Delete funcționează

#### Step 5: Analytics
1. Navighează la `/analytics`
2. Selectează date range (Last 7 days)

Verifică:
- [ ] Weight chart se încarcă
- [ ] Calorie chart se încarcă
- [ ] Workout stats afișate
- [ ] Date range selector funcționează

#### Step 6: Logout
1. Click "Logout" în navigation
2. Verifică redirecționare la `/login`

Verifică:
- [ ] Token șters din local storage
- [ ] Redirecționare la login
- [ ] Nu poți accesa rute protejate

### 5. Responsive Testing

Testează pe diferite dimensiuni:

**Mobile (375px)**
- [ ] Navigation hamburger menu funcționează
- [ ] Formulare sunt ușor de completat
- [ ] Butoane sunt ușor de apăsat (min 44x44px)
- [ ] Text este lizibil
- [ ] Grafice se adaptează

**Tablet (768px)**
- [ ] Layout se adaptează
- [ ] Sidebar funcționează
- [ ] Grafice sunt vizibile

**Desktop (1920px)**
- [ ] Layout folosește spațiul eficient
- [ ] Sidebar permanent vizibil
- [ ] Grafice sunt clare

### 6. Browser Compatibility

Testează pe:

- [ ] **Chrome** (latest)
- [ ] **Firefox** (latest)
- [ ] **Safari** (latest) - macOS/iOS
- [ ] **Edge** (latest)
- [ ] **Mobile Safari** (iOS)
- [ ] **Chrome Mobile** (Android)

Verifică pentru fiecare:
- [ ] Toate funcționalitățile funcționează
- [ ] Fără erori în console
- [ ] Layout corect
- [ ] Performanță acceptabilă

---

## ⚡ Performance Testing

### 1. Lighthouse Audit

1. Deschide Chrome DevTools (F12)
2. Navighează la tab "Lighthouse"
3. Selectează:
   - Performance
   - Accessibility
   - Best Practices
   - SEO
4. Click "Analyze page load"

**Target Scores:**
- [ ] Performance: > 90
- [ ] Accessibility: > 90
- [ ] Best Practices: > 90
- [ ] SEO: > 80

### 2. API Response Time

```bash
# Test multiple requests
for i in {1..10}; do
  curl -w "\nTime: %{time_total}s\n" \
    -o /dev/null -s \
    https://your-api-domain.com/health
done
```

**Target:**
- [ ] Average response time < 500ms
- [ ] Max response time < 1s

### 3. Page Load Time

Folosește Chrome DevTools → Network:

1. Navighează la aplicație
2. Verifică în Network tab:
   - [ ] DOMContentLoaded < 2s
   - [ ] Load < 3s
   - [ ] Total size < 2MB

### 4. Database Query Performance

Verifică în logs (Railway/Render dashboard):

```bash
# Caută query-uri lente
grep "slow query" logs.txt
```

**Target:**
- [ ] Toate query-urile < 100ms
- [ ] Fără N+1 query problems

---

## 🔒 Security Testing

### 1. HTTPS Verification

```bash
curl -I https://your-client-domain.com
```

Verifică:
- [ ] Status: 200
- [ ] Header `Strict-Transport-Security` prezent
- [ ] Certificat SSL valid

### 2. Security Headers

```bash
curl -I https://your-api-domain.com/health
```

Verifică headers:
- [ ] `X-Content-Type-Options: nosniff`
- [ ] `X-Frame-Options: DENY` sau `SAMEORIGIN`
- [ ] `X-XSS-Protection: 1; mode=block`
- [ ] `Content-Security-Policy` prezent

### 3. Rate Limiting

```bash
# Test rate limiting
for i in {1..100}; do
  curl -w "%{http_code}\n" \
    -o /dev/null -s \
    https://your-api-domain.com/api/auth/login \
    -H "Content-Type: application/json" \
    -d '{"email":"test@test.com","password":"test"}'
done
```

Verifică:
- [ ] După X requests, primești 429 (Too Many Requests)
- [ ] Rate limit se resetează după timpul configurat

### 4. SQL Injection Testing

Încearcă input-uri malițioase:

```bash
curl -X POST https://your-api-domain.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@test.com",
    "password": "' OR '1'='1"
  }'
```

Verifică:
- [ ] Request eșuează (400 sau 401)
- [ ] Fără SQL error messages în response
- [ ] Fără acces neautorizat

### 5. XSS Testing

În browser, încearcă să adaugi:

**Workout name:**
```
<script>alert('XSS')</script>
```

**Meal name:**
```
<img src=x onerror=alert('XSS')>
```

Verifică:
- [ ] Script-urile nu se execută
- [ ] Input-ul este sanitizat sau escaped
- [ ] Fără alert-uri în browser

---

## 👥 User Acceptance Testing

### Test Scenarios

#### Scenario 1: New User Onboarding

**Steps:**
1. User accesează aplicația
2. Click "Register"
3. Completează email și parolă
4. Completează profilul
5. Adaugă primul antrenament
6. Adaugă prima masă

**Success Criteria:**
- [ ] Process intuitiv, fără confuzie
- [ ] Fără erori
- [ ] Feedback clar la fiecare pas
- [ ] Timp total < 5 minute

#### Scenario 2: Daily Logging

**Steps:**
1. User se loghează
2. Adaugă 3 mese pentru ziua curentă
3. Adaugă 1 antrenament
4. Verifică daily summary

**Success Criteria:**
- [ ] Adăugare rapidă (< 1 min per item)
- [ ] Daily summary corect
- [ ] Fără erori

#### Scenario 3: Progress Tracking

**Steps:**
1. User navighează la Analytics
2. Selectează "Last 30 days"
3. Verifică graficele
4. Schimbă la "Last 7 days"

**Success Criteria:**
- [ ] Grafice clare și ușor de înțeles
- [ ] Date corecte
- [ ] Filtrare funcționează
- [ ] Loading time < 2s

#### Scenario 4: Mobile Usage

**Steps:**
1. User accesează de pe mobil
2. Completează toate task-urile zilnice
3. Navighează prin toate secțiunile

**Success Criteria:**
- [ ] Interfață adaptată pentru mobil
- [ ] Butoane ușor de apăsat
- [ ] Text lizibil fără zoom
- [ ] Performanță bună

---

## 📊 Monitoring Post-Launch

### First 24 Hours

Monitorizează:

**Errors:**
- [ ] Verifică logs la fiecare 2 ore
- [ ] Caută error patterns
- [ ] Rezolvă critical errors imediat

**Performance:**
- [ ] API response times
- [ ] Database query times
- [ ] Page load times

**Usage:**
- [ ] Număr utilizatori noi
- [ ] Număr sesiuni active
- [ ] Feature usage (workouts, meals, analytics)

### First Week

**Daily checks:**
- [ ] Error rate < 1%
- [ ] Average response time < 500ms
- [ ] No database connection issues
- [ ] No memory leaks

**User feedback:**
- [ ] Colectează feedback de la early users
- [ ] Identifică pain points
- [ ] Prioritizează improvements

---

## 🐛 Common Issues și Solutions

### Issue: "Cannot connect to API"

**Check:**
1. API URL corect în client env vars
2. API server running
3. CORS configurat corect
4. Network tab în DevTools pentru detalii

### Issue: "Authentication failed"

**Check:**
1. JWT_SECRET același în toate instanțele
2. Token nu a expirat
3. Token format corect în header

### Issue: "Slow page load"

**Check:**
1. API response times
2. Database query performance
3. Image optimization
4. Bundle size (Next.js)

### Issue: "Mobile layout broken"

**Check:**
1. Viewport meta tag prezent
2. Tailwind breakpoints corecte
3. Touch targets min 44x44px
4. Test pe device real, nu doar emulator

---

## ✅ Final Checklist

Înainte de a considera deployment-ul complet:

- [ ] Toate testele pre-deployment pass
- [ ] Health check funcționează
- [ ] Authentication flow complet funcțional
- [ ] Toate feature-urile testate manual
- [ ] Responsive pe toate dimensiunile
- [ ] Browser compatibility verificată
- [ ] Performance targets atinse
- [ ] Security tests pass
- [ ] User acceptance scenarios complete
- [ ] Monitoring configurat
- [ ] Team notificat despre launch
- [ ] Rollback plan pregătit

## 🎉 Launch Complete!

Odată ce toate testele pass, aplicația este pregătită pentru utilizatori reali!

**Next Steps:**
1. Anunță launch-ul
2. Monitorizează activ primele 24-48h
3. Colectează feedback
4. Iterează și îmbunătățește
