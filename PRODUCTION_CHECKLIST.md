# Production Checklist

Folosește această listă pentru a te asigura că aplicația este pregătită pentru deployment în producție.

## 🔐 Securitate

- [ ] **JWT Secret generat securizat**
  - Nu folosi valoarea din `.env.example`
  - Generează cu: `openssl rand -base64 32`
  - Diferit pentru fiecare environment

- [ ] **Parole Database puternice**
  - Minimum 16 caractere
  - Combinație de litere, cifre, simboluri
  - Diferite pentru fiecare environment

- [ ] **Variabile de mediu securizate**
  - Nu commit `.env` în Git
  - Folosește secrets management al platformei
  - Verifică că `.gitignore` exclude fișierele `.env`

- [ ] **HTTPS activat**
  - Toate platformele (Vercel, Railway, Render) oferă SSL automat
  - Verifică că toate cererile folosesc HTTPS

- [ ] **CORS configurat corect**
  - `CLIENT_URL` setat la domeniul exact al client-ului
  - Fără wildcard (`*`) în producție

- [ ] **Rate Limiting activat**
  - Configurat în `server/src/config/security.ts`
  - Ajustat pentru traficul așteptat

- [ ] **Input Sanitization activat**
  - Middleware de sanitizare configurat
  - Validare Zod pentru toate input-urile

## 🗄️ Database

- [ ] **Database în cloud configurat**
  - Supabase / Neon / Railway PostgreSQL
  - Connection string securizat

- [ ] **Migrări aplicate**
  - `npx prisma migrate deploy` rulat cu succes
  - Verificat cu `npx prisma migrate status`

- [ ] **Connection Pooling activat**
  - Pentru Supabase: folosește pooling URL
  - Pentru Neon: connection pooling activat

- [ ] **Backup configurat**
  - Supabase: backup automat zilnic
  - Neon: branching pentru backup
  - Railway: backup manual configurat

## 🚀 Server (API)

- [ ] **Build funcțional**
  - `npm run build` rulează fără erori
  - Toate dependențele în `dependencies` (nu `devDependencies`)

- [ ] **Variabile de mediu configurate**
  - `NODE_ENV=production`
  - `DATABASE_URL` corect
  - `JWT_SECRET` securizat
  - `CLIENT_URL` corect
  - `PORT`, `HOST`, `LOG_LEVEL`

- [ ] **Health check funcțional**
  - `GET /health` returnează 200
  - Verificat cu: `curl https://your-api-domain.com/health`

- [ ] **Logging configurat**
  - Pino logger activat
  - `LOG_LEVEL` setat corespunzător (info/warn în producție)

- [ ] **Error handling complet**
  - Middleware errorHandler activat
  - Erori logate corect
  - Mesaje de eroare user-friendly

## 💻 Client

- [ ] **Build funcțional**
  - `npm run build` rulează fără erori
  - Fără warning-uri critice

- [ ] **Variabile de mediu configurate**
  - `NEXT_PUBLIC_API_URL` setat la URL-ul API-ului
  - `NODE_ENV=production`

- [ ] **API URL corect**
  - Verificat în browser DevTools → Network
  - Toate cererile merg la URL-ul corect

- [ ] **Assets optimizate**
  - Imagini comprimate
  - Fonts optimizate
  - CSS minificat (automat de Next.js)

## 🧪 Testing

- [ ] **Teste rulate local**
  - `npm run test` în server
  - Toate testele pass

- [ ] **Flow complet testat**
  - Register → Login → Profile → Workouts → Meals → Analytics
  - Testat pe producție după deployment

- [ ] **Responsive testat**
  - Mobil (< 768px)
  - Tabletă (768px - 1024px)
  - Desktop (> 1024px)

- [ ] **Browser compatibility**
  - Chrome
  - Firefox
  - Safari
  - Edge

- [ ] **Accessibility verificată**
  - Navigare cu tastatura funcțională
  - Screen reader compatible
  - Contrast WCAG AA

## 📊 Monitoring

- [ ] **Logs accesibile**
  - Railway/Render: Dashboard logs
  - Vercel: Function logs
  - Erori critice monitorizate

- [ ] **Metrics configurate**
  - CPU, RAM, Network usage
  - Database connections
  - API response times

- [ ] **Alerts configurate (opțional)**
  - Email/Slack pentru erori critice
  - Downtime alerts

## 📝 Documentație

- [ ] **README.md actualizat**
  - Instrucțiuni de instalare clare
  - Variabile de mediu documentate
  - Link-uri către documentație suplimentară

- [ ] **API Documentation completă**
  - Toate endpoint-urile documentate
  - Exemple de request/response
  - Error codes explicați

- [ ] **Deployment guide disponibil**
  - DEPLOYMENT.md complet
  - Pași clari pentru fiecare platformă
  - Troubleshooting inclus

## 🔄 Post-Deployment

- [ ] **Seed data rulat (opțional)**
  - Conturi demo create
  - Date de test disponibile

- [ ] **DNS configurat (dacă folosești custom domain)**
  - A/CNAME records configurate
  - SSL certificate activat

- [ ] **Performance verificată**
  - Lighthouse score > 90
  - API response time < 500ms
  - Page load time < 3s

- [ ] **SEO basics (opțional)**
  - Meta tags configurate
  - Open Graph tags
  - Sitemap generat

## ✅ Final Checks

- [ ] **URL-uri documentate**
  - Client URL salvat
  - API URL salvat
  - Database URL salvat (securizat!)

- [ ] **Credentials salvate securizat**
  - Database passwords
  - JWT secrets
  - API keys (dacă există)

- [ ] **Team notificat**
  - URL-uri partajate
  - Credentials partajate securizat (1Password, LastPass, etc.)
  - Documentație partajată

- [ ] **Rollback plan**
  - Backup database disponibil
  - Previous deployment poate fi restaurat
  - Procedură de rollback documentată

## 🎉 Launch!

Odată ce toate checkbox-urile sunt bifate, aplicația este pregătită pentru producție!

**Next Steps:**
1. Monitorizează logs pentru primele 24h
2. Colectează feedback de la utilizatori
3. Planifică iterații și îmbunătățiri
4. Configurează monitoring continuu

## 📞 Support

În caz de probleme:
1. Verifică logs în dashboard-ul platformei
2. Consultă [DEPLOYMENT.md](DEPLOYMENT.md) → Troubleshooting
3. Verifică [API_DOCUMENTATION.md](API_DOCUMENTATION.md) pentru endpoint-uri
4. Rulează teste local pentru a reproduce problema
