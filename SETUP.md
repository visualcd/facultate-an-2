# Setup Guide - Jurnal de Fitness și Nutriție Personal

Acest ghid te va ajuta să configurezi aplicația pas cu pas.

## Pasul 1: Verificare Cerințe

Asigură-te că ai instalate:
- Node.js 18+ (`node --version`)
- PostgreSQL 14+ (`psql --version`)
- npm sau yarn

## Pasul 2: Instalare Dependențe

Dependențele sunt deja instalate pentru ambele aplicații:
- ✅ Client (Next.js)
- ✅ Server (Fastify)

## Pasul 3: Configurare Bază de Date

### 3.1 Creează baza de date PostgreSQL

```bash
# Conectează-te la PostgreSQL
psql -U postgres

# Creează baza de date
CREATE DATABASE fitness_journal;

# Creează utilizator (opțional)
CREATE USER fitness_user WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE fitness_journal TO fitness_user;

# Ieși din psql
\q
```

### 3.2 Configurează variabilele de mediu

Editează fișierul `server/.env` și actualizează `DATABASE_URL`:

```env
DATABASE_URL="postgresql://fitness_user:your_password@localhost:5432/fitness_journal?schema=public"
```

Sau dacă folosești utilizatorul postgres implicit:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/fitness_journal?schema=public"
```

## Pasul 4: Rulează Migrările Prisma

```bash
cd server
npm run prisma:generate
npm run prisma:migrate
```

Când ești întrebat pentru numele migrării, scrie: `init`

## Pasul 5: Verificare Setup

### 5.1 Testează serverul

```bash
cd server
npm run dev
```

Serverul ar trebui să pornească pe `http://localhost:3001`

Testează health check:
```bash
curl http://localhost:3001/health
```

Ar trebui să primești: `{"status":"ok","timestamp":"..."}`

### 5.2 Testează clientul

În alt terminal:

```bash
cd client
npm run dev
```

Clientul ar trebui să pornească pe `http://localhost:3000`

Deschide browser-ul la `http://localhost:3000`

## Pasul 6: Explorare Bază de Date (Opțional)

Pentru a vizualiza datele din baza de date:

```bash
cd server
npm run prisma:studio
```

Prisma Studio se va deschide în browser la `http://localhost:5555`

## Troubleshooting

### Eroare: "Cannot connect to database"

- Verifică că PostgreSQL rulează: `sudo systemctl status postgresql`
- Verifică că DATABASE_URL este corect în `server/.env`
- Verifică că baza de date există: `psql -U postgres -l`

### Eroare: "Port 3000 already in use"

Oprește procesul care folosește portul sau schimbă portul în `client/package.json`:

```json
"dev": "next dev -p 3001"
```

### Eroare: "JWT_SECRET not defined"

Asigură-te că `server/.env` conține:

```env
JWT_SECRET=your-secret-key-change-in-production
```

## Next Steps

După ce setup-ul este complet, poți începe să implementezi task-urile din planul de implementare:

1. Deschide `.kiro/specs/fitness-nutrition-journal/tasks.md`
2. Începe cu task-ul 2: "Implementare modele de date și migrări"
3. Continuă cu task-urile în ordine

## Resurse Utile

- [Next.js Documentation](https://nextjs.org/docs)
- [Fastify Documentation](https://fastify.dev/)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
