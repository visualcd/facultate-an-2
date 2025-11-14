# Documentation Index

Index complet al documentației pentru Jurnal de Fitness și Nutriție Personal.

## 📚 Documentație Principală

### [README.md](README.md)
**Descriere:** Documentul principal al proiectului
**Conține:**
- Quick start guide
- Caracteristici aplicație
- Structura proiectului
- Stack tehnologic
- Instrucțiuni instalare și rulare
- Scripts disponibile
- API overview
- Deployment overview
- Link-uri către documentație detaliată

**Când să folosești:** Primul document de citit pentru orice persoană nouă în proiect.

---

## 🚀 Deployment și Producție

### [DEPLOYMENT.md](DEPLOYMENT.md)
**Descriere:** Ghid complet pentru deployment în producție
**Conține:**
- Pregătire pentru deployment
- Deployment database (Supabase, Neon, Railway)
- Deployment API server (Railway, Render, Vercel)
- Deployment client (Vercel)
- Configurare finală
- Verificare și testare
- Troubleshooting detaliat
- Monitoring și logs

**Când să folosești:** Când vrei să faci deploy aplicației în producție pentru prima dată sau când întâmpini probleme.

### [PRODUCTION_CHECKLIST.md](PRODUCTION_CHECKLIST.md)
**Descriere:** Checklist pentru deployment în producție
**Conține:**
- Securitate (JWT, parole, HTTPS, CORS)
- Database (migrări, backup, connection pooling)
- Server (build, env vars, logging)
- Client (build, env vars, assets)
- Testing (flow complet, responsive, browsers)
- Monitoring (logs, metrics, alerts)
- Documentație
- Post-deployment tasks

**Când să folosești:** Înainte și după deployment pentru a te asigura că nu ai uitat nimic important.

### [PRODUCTION_TESTING.md](PRODUCTION_TESTING.md)
**Descriere:** Ghid pentru testarea aplicației în producție
**Conține:**
- Pre-deployment testing (build, integration, env vars)
- Post-deployment testing (health check, CORS, auth flow)
- Complete user flow testing
- Responsive testing
- Browser compatibility
- Performance testing (Lighthouse, API response time)
- Security testing (HTTPS, headers, rate limiting, SQL injection, XSS)
- User acceptance testing scenarios
- Monitoring post-launch
- Common issues și solutions

**Când să folosești:** După deployment pentru a verifica că totul funcționează corect în producție.

---

## 🔧 Configurare și Setup

### [SETUP.md](SETUP.md)
**Descriere:** Ghid detaliat de configurare locală
**Conține:**
- Cerințe sistem
- Instalare dependențe
- Configurare database
- Configurare server
- Configurare client
- Troubleshooting setup

**Când să folosești:** Când configurezi proiectul pentru prima dată pe o mașină nouă.

### [ENVIRONMENT_VARIABLES.md](ENVIRONMENT_VARIABLES.md)
**Descriere:** Documentație completă pentru variabilele de mediu
**Conține:**
- Server environment variables (PORT, HOST, NODE_ENV, LOG_LEVEL, DATABASE_URL, JWT_SECRET, CLIENT_URL)
- Client environment variables (NEXT_PUBLIC_API_URL, NODE_ENV)
- Descriere detaliată pentru fiecare variabilă
- Generare valori securizate
- Environment-specific configurations
- Validation checklist
- Troubleshooting

**Când să folosești:** Când configurezi variabilele de mediu sau când întâmpini probleme legate de configurare.

---

## 📖 API și Dezvoltare

### [API_DOCUMENTATION.md](API_DOCUMENTATION.md)
**Descriere:** Documentație detaliată API
**Conține:**
- Base URL și authentication
- Response format și status codes
- Endpoint-uri detaliate:
  - Health check
  - Authentication (register, login, me)
  - Profile (CRUD, BMI, macros)
  - Workouts (CRUD, stats)
  - Meals (CRUD, daily summary, suggestions)
  - Analytics (weight, calories, workouts)
- Request/response examples
- Error responses

**Când să folosești:** Când dezvolți features noi, integrezi cu API-ul, sau debugging.

---

## 🔒 Securitate

### [server/SECURITY.md](server/SECURITY.md)
**Descriere:** Implementare securitate și best practices
**Conține:**
- Autentificare și autorizare
- Rate limiting
- CORS configuration
- Input sanitization
- Security headers
- Password hashing
- JWT best practices

**Când să folosești:** Când implementezi features noi sau când vrei să înțelegi măsurile de securitate.

### [server/SECURITY_AUDIT.md](server/SECURITY_AUDIT.md)
**Descriere:** Audit de securitate
**Conține:**
- Vulnerabilități identificate
- Măsuri implementate
- Recomandări

**Când să folosești:** Pentru review de securitate sau compliance.

---

## 🧪 Testing

### [TESTING_GUIDE.md](TESTING_GUIDE.md)
**Descriere:** Ghid general de testare
**Conține:**
- Tipuri de teste
- Cum să rulezi testele
- Cum să scrii teste noi
- Best practices

**Când să folosești:** Când scrii sau rulezi teste.

### [RUN_TESTS.md](RUN_TESTS.md)
**Descriere:** Instrucțiuni pentru rularea testelor
**Conține:**
- Comenzi pentru rulare teste
- Interpretare rezultate
- Troubleshooting teste

**Când să folosești:** Când vrei să rulezi testele rapid.

### [server/src/tests/README.md](server/src/tests/README.md)
**Descriere:** Documentație teste server
**Conține:**
- Teste disponibile
- Cum să le rulezi
- Cum să adaugi teste noi

**Când să folosești:** Când lucrezi cu testele server-ului.

---

## 🎨 Front-End

### [client/ACCESSIBILITY.md](client/ACCESSIBILITY.md)
**Descriere:** Ghid accesibilitate WCAG
**Conține:**
- Principii WCAG
- Implementare accesibilitate
- Navigare cu tastatura
- Screen reader support
- Testare accesibilitate

**Când să folosești:** Când dezvolți componente UI noi sau când vrei să îmbunătățești accesibilitatea.

### [client/RESPONSIVE_DESIGN.md](client/RESPONSIVE_DESIGN.md)
**Descriere:** Design responsive
**Conține:**
- Breakpoints Tailwind
- Layout responsive
- Componente adaptive
- Best practices mobile-first

**Când să folosești:** Când dezvolți interfețe noi sau când rezolvi probleme de layout.

### [client/components/auth/README.md](client/components/auth/README.md)
**Descriere:** Documentație componente autentificare
**Conține:**
- LoginForm
- RegisterForm
- AuthContext
- Utilizare și exemple

**Când să folosești:** Când lucrezi cu autentificarea sau când vrei să înțelegi flow-ul de auth.

### [client/components/layout/README.md](client/components/layout/README.md)
**Descriere:** Documentație componente layout
**Conține:**
- Navigation
- Sidebar
- SkipNavigation
- Layout patterns

**Când să folosești:** Când modifici layout-ul aplicației.

---

## 🛠️ Utilități și Helpers

### [server/UTILITIES.md](server/UTILITIES.md)
**Descriere:** Documentație utilități și seed data
**Conține:**
- Funcții de conversie (kg/lbs, cm/inches)
- Funcții de formatare (date, numere, macros)
- Seed scripts
- Exemple de utilizare

**Când să folosești:** Când ai nevoie de conversii sau formatări, sau când vrei să populezi database-ul cu date.

### [server/LOGGING.md](server/LOGGING.md)
**Descriere:** Sistem de logging structurat
**Conține:**
- Configurare Pino
- Log levels
- Structured logging
- Best practices

**Când să folosești:** Când adaugi logging în cod nou sau când debugging.

---

## 📊 Verificare și Validare

### [REQUIREMENTS_VERIFICATION.md](REQUIREMENTS_VERIFICATION.md)
**Descriere:** Verificare cerințe implementate
**Conține:**
- Mapping cerințe → implementare
- Status implementare
- Teste de verificare

**Când să folosești:** Pentru a verifica că toate cerințele sunt implementate.

### [BROWSER_COMPATIBILITY.md](BROWSER_COMPATIBILITY.md)
**Descriere:** Compatibilitate browsere
**Conține:**
- Browsere suportate
- Features folosite
- Polyfills necesare
- Testare cross-browser

**Când să folosești:** Când întâmpini probleme specifice unui browser.

### [ERROR_HANDLING.md](ERROR_HANDLING.md)
**Descriere:** Gestionare erori și validare
**Conține:**
- Tipuri de erori
- Error handling patterns
- Validare client și server
- User feedback

**Când să folosești:** Când implementezi error handling sau când debugging erori.

---

## 🍽️ Features Specifice

### [MEAL_SUGGESTIONS_IMPLEMENTATION.md](MEAL_SUGGESTIONS_IMPLEMENTATION.md)
**Descriere:** Implementare sugestii de mese
**Conține:**
- Algoritm de sugestii
- Seed data rețete
- Filtrare și matching
- Personalizare

**Când să folosești:** Când lucrezi cu feature-ul de meal suggestions.

---

## 🗂️ Documentație Spec

### [.kiro/specs/fitness-nutrition-journal/requirements.md](.kiro/specs/fitness-nutrition-journal/requirements.md)
**Descriere:** Document de cerințe (EARS format)
**Conține:**
- User stories
- Acceptance criteria
- Glosar termeni
- Cerințe funcționale

**Când să folosești:** Pentru a înțelege cerințele business și funcționale.

### [.kiro/specs/fitness-nutrition-journal/design.md](.kiro/specs/fitness-nutrition-journal/design.md)
**Descriere:** Document de design tehnic
**Conține:**
- Arhitectură sistem
- Componente și interfețe
- Data models
- Error handling strategy
- Testing strategy
- Decizii de design

**Când să folosești:** Pentru a înțelege arhitectura și deciziile tehnice.

### [.kiro/specs/fitness-nutrition-journal/tasks.md](.kiro/specs/fitness-nutrition-journal/tasks.md)
**Descriere:** Plan de implementare
**Conține:**
- Task-uri implementare
- Status task-uri
- Referințe la cerințe
- Ordine de implementare

**Când să folosești:** Pentru a urmări progresul implementării.

---

## 🔍 Cum să Găsești Informația Potrivită

### Sunt nou în proiect
1. Citește [README.md](README.md) pentru overview
2. Urmează [SETUP.md](SETUP.md) pentru configurare locală
3. Explorează [API_DOCUMENTATION.md](API_DOCUMENTATION.md) pentru API
4. Citește [.kiro/specs/fitness-nutrition-journal/requirements.md](.kiro/specs/fitness-nutrition-journal/requirements.md) pentru cerințe

### Vreau să fac deployment
1. Citește [DEPLOYMENT.md](DEPLOYMENT.md) pentru ghid complet
2. Folosește [PRODUCTION_CHECKLIST.md](PRODUCTION_CHECKLIST.md) pentru verificare
3. Consultă [ENVIRONMENT_VARIABLES.md](ENVIRONMENT_VARIABLES.md) pentru configurare
4. Urmează [PRODUCTION_TESTING.md](PRODUCTION_TESTING.md) după deployment

### Am probleme cu configurarea
1. Verifică [ENVIRONMENT_VARIABLES.md](ENVIRONMENT_VARIABLES.md)
2. Consultă [SETUP.md](SETUP.md) → Troubleshooting
3. Verifică [DEPLOYMENT.md](DEPLOYMENT.md) → Troubleshooting

### Vreau să dezvolt un feature nou
1. Citește [.kiro/specs/fitness-nutrition-journal/design.md](.kiro/specs/fitness-nutrition-journal/design.md) pentru arhitectură
2. Consultă [API_DOCUMENTATION.md](API_DOCUMENTATION.md) pentru API patterns
3. Verifică [server/SECURITY.md](server/SECURITY.md) pentru securitate
4. Citește [TESTING_GUIDE.md](TESTING_GUIDE.md) pentru teste

### Am probleme de securitate
1. Citește [server/SECURITY.md](server/SECURITY.md)
2. Verifică [server/SECURITY_AUDIT.md](server/SECURITY_AUDIT.md)
3. Consultă [PRODUCTION_CHECKLIST.md](PRODUCTION_CHECKLIST.md) → Securitate

### Vreau să înțeleg un feature specific
1. Verifică [.kiro/specs/fitness-nutrition-journal/requirements.md](.kiro/specs/fitness-nutrition-journal/requirements.md) pentru cerințe
2. Citește documentația specifică (ex: [MEAL_SUGGESTIONS_IMPLEMENTATION.md](MEAL_SUGGESTIONS_IMPLEMENTATION.md))
3. Explorează codul în directorul relevant

### Am probleme în producție
1. Verifică [PRODUCTION_TESTING.md](PRODUCTION_TESTING.md) → Common Issues
2. Consultă [DEPLOYMENT.md](DEPLOYMENT.md) → Troubleshooting
3. Verifică logs în dashboard-ul platformei
4. Citește [ERROR_HANDLING.md](ERROR_HANDLING.md)

---

## 📝 Contribuții la Documentație

Când adaugi documentație nouă:

1. **Adaugă în acest index** cu descriere clară
2. **Link-uri cross-reference** către documentație relevantă
3. **Exemple practice** și use cases
4. **Troubleshooting** pentru probleme comune
5. **Actualizează README.md** dacă este relevant

### Template pentru Documentație Nouă

```markdown
# Titlu Document

Descriere scurtă a documentului.

## Cuprins
- [Secțiune 1](#secțiune-1)
- [Secțiune 2](#secțiune-2)

## Secțiune 1

Conținut...

### Subsecțiune

Conținut detaliat...

**Exemplu:**
```
Cod sau exemplu
```

## Troubleshooting

### Problemă Comună

**Cauză:** ...
**Soluție:** ...

## Resurse Suplimentare

- [Link către documentație relevantă](link)
```

---

## 🎯 Quick Links

### Development
- [Setup Local](SETUP.md)
- [API Docs](API_DOCUMENTATION.md)
- [Environment Variables](ENVIRONMENT_VARIABLES.md)

### Deployment
- [Deployment Guide](DEPLOYMENT.md)
- [Production Checklist](PRODUCTION_CHECKLIST.md)
- [Production Testing](PRODUCTION_TESTING.md)

### Architecture
- [Requirements](. kiro/specs/fitness-nutrition-journal/requirements.md)
- [Design](. kiro/specs/fitness-nutrition-journal/design.md)
- [Tasks](.kiro/specs/fitness-nutrition-journal/tasks.md)

### Security
- [Security Implementation](server/SECURITY.md)
- [Security Audit](server/SECURITY_AUDIT.md)

### Testing
- [Testing Guide](TESTING_GUIDE.md)
- [Run Tests](RUN_TESTS.md)

---

**Ultima actualizare:** 2024-11-14
**Versiune:** 1.0.0
