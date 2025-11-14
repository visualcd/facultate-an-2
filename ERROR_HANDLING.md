# Sistem de Validare și Error Handling

Acest document descrie sistemul complet de validare și gestionare a erorilor implementat în aplicația Jurnal de Fitness și Nutriție Personal.

## Cuprins

1. [Clase de Erori Custom](#clase-de-erori-custom)
2. [Middleware Error Handler](#middleware-error-handler)
3. [Validare Server-Side](#validare-server-side)
4. [Validare Client-Side](#validare-client-side)
5. [Gestionare Erori Client](#gestionare-erori-client)
6. [Componente UI](#componente-ui)
7. [Detectare Status Rețea](#detectare-status-rețea)

## Clase de Erori Custom

### Locație: `server/src/types/errors.ts`

Aplicația folosește clase de erori custom pentru a gestiona diferite tipuri de erori:

```typescript
// Eroare de bază
AppError - Clasa de bază pentru toate erorile aplicației
  - statusCode: Codul HTTP al erorii
  - message: Mesajul de eroare
  - isOperational: Indică dacă eroarea este operațională
  - details: Detalii suplimentare despre eroare

// Erori specifice
ValidationError (400) - Erori de validare a datelor
AuthenticationError (401) - Erori de autentificare
AuthorizationError (403) - Erori de autorizare
NotFoundError (404) - Resurse negăsite
ConflictError (409) - Conflicte (ex: email duplicat)
DatabaseError (500) - Erori de bază de date
RateLimitError (429) - Prea multe cereri
```

### Utilizare

```typescript
import { ValidationError, NotFoundError } from '../types/errors';

// Aruncă o eroare de validare
throw new ValidationError('Email invalid');

// Aruncă o eroare de resursă negăsită
throw new NotFoundError('Utilizator');
```

## Middleware Error Handler

### Locație: `server/src/middleware/errorHandler.ts`

Middleware-ul centralizat gestionează toate erorile din aplicație:

**Caracteristici:**
- Logging detaliat al erorilor cu context (URL, metodă, userId)
- Gestionare specifică pentru erori Prisma (P2002, P2025, P2003)
- Gestionare erori JWT (token invalid/expirat)
- Gestionare erori de validare Fastify
- Mesaje de eroare în limba română
- Răspunsuri consistente în format JSON

**Exemple de răspunsuri:**

```json
// Eroare de validare
{
  "status": "error",
  "message": "Email invalid",
  "details": { "fields": { "email": "Format invalid" } }
}

// Eroare Prisma - constraint unic
{
  "status": "error",
  "message": "Există deja o înregistrare cu acest email"
}

// Eroare generică
{
  "status": "error",
  "message": "A apărut o eroare internă. Vă rugăm încercați din nou."
}
```

## Validare Server-Side

### Locație: `server/src/validation/schemas.ts`

Schema-uri de validare JSON Schema pentru toate rutele API:

**Schema-uri disponibile:**
- `authSchemas` - Register, Login
- `profileSchemas` - Update profile
- `workoutSchemas` - Create/Update workout
- `mealSchemas` - Create/Update meal

**Exemplu de utilizare în rute:**

```typescript
server.post('/api/auth/register', {
  schema: authSchemas.register,
}, async (request, reply) => {
  // Datele sunt deja validate
  const { email, password } = request.body;
  // ...
});
```

**Validări implementate:**
- Format email valid
- Lungime minimă/maximă pentru string-uri
- Valori numerice în intervale specifice
- Enum-uri pentru câmpuri cu valori predefinite
- Câmpuri obligatorii vs opționale

## Validare Client-Side

### Locație: Componente de formulare

Toate formularele folosesc **React Hook Form** cu **Zod** pentru validare:

**Exemple:**
- `client/components/auth/LoginForm.tsx`
- `client/components/auth/RegisterForm.tsx`
- `client/components/profile/ProfileForm.tsx`
- `client/components/meals/MealForm.tsx`
- `client/components/workouts/WorkoutForm.tsx`

**Caracteristici:**
- Validare în timp real
- Mesaje de eroare specifice pentru fiecare câmp
- Indicatori vizuali pentru câmpuri invalide
- Atribute ARIA pentru accesibilitate
- Previne trimiterea formularului cu date invalide

**Exemplu de schema Zod:**

```typescript
const loginSchema = z.object({
  email: z.string().email('Email invalid'),
  password: z.string().min(6, 'Parola trebuie să aibă minim 6 caractere'),
});
```

## Gestionare Erori Client

### Locație: `client/hooks/useErrorHandler.ts`

Hook custom pentru gestionarea erorilor pe client:

**Caracteristici:**
- Detectare automată a tipului de eroare
- Categorii: network, validation, authentication, server, unknown
- Monitorizare status online/offline
- Mesaje de eroare în limba română
- Gestionare specifică pentru coduri HTTP

**Utilizare:**

```typescript
const { error, errorDetails, isOnline, handleError, clearError } = useErrorHandler();

try {
  await api.login(email, password);
} catch (err) {
  handleError(err); // Procesează și setează eroarea
}

// Afișează eroarea
{error && <ErrorAlert message={error} onClose={clearError} />}
```

**Tipuri de erori detectate:**
- 401 - Sesiune expirată
- 400 - Date invalide
- 403 - Acces interzis
- 404 - Resursă negăsită
- 409 - Conflict (ex: email duplicat)
- 429 - Rate limit
- 500+ - Erori server
- Network - Fără conexiune

## Componente UI

### LoadingSpinner

**Locație:** `client/components/common/LoadingSpinner.tsx`

Indicator de încărcare reutilizabil:

```typescript
<LoadingSpinner size="md" label="Se încarcă..." />
```

**Dimensiuni:** sm, md, lg

### ErrorAlert

**Locație:** `client/components/common/ErrorAlert.tsx`

Componentă pentru afișarea erorilor:

```typescript
<ErrorAlert 
  message="A apărut o eroare" 
  type="error" 
  onClose={clearError} 
/>
```

**Tipuri:** error, warning, info

**Caracteristici:**
- Icoane vizuale
- Buton de închidere
- Stiluri diferite pentru fiecare tip
- Atribute ARIA pentru accesibilitate

### NetworkStatus

**Locație:** `client/components/common/NetworkStatus.tsx`

Indicator de status rețea:

**Caracteristici:**
- Detectare automată online/offline
- Banner fix în partea de sus a paginii
- Mesaj de reconectare când revine conexiunea
- Dispare automat după 3 secunde când se reconectează

## Detectare Status Rețea

Aplicația monitorizează constant statusul conexiunii la internet:

**Implementare:**
1. Hook `useErrorHandler` - Verifică `navigator.onLine`
2. Componenta `NetworkStatus` - Afișează banner când offline
3. Event listeners pentru `online`/`offline`

**Comportament:**
- Când conexiunea se pierde: Banner roșu "Nu există conexiune la internet"
- Când conexiunea revine: Banner verde "Conexiune restabilită" (3 secunde)
- Erorile de rețea afișează mesaj specific

## Best Practices

### Server-Side

1. **Folosește clase de erori custom:**
   ```typescript
   throw new ValidationError('Mesaj specific');
   ```

2. **Adaugă validare în rute:**
   ```typescript
   server.post('/api/resource', {
     schema: resourceSchemas.create,
   }, handler);
   ```

3. **Validare suplimentară în handler:**
   ```typescript
   if (!data.field) {
     throw new ValidationError('Câmp obligatoriu');
   }
   ```

### Client-Side

1. **Folosește useErrorHandler în componente:**
   ```typescript
   const { error, handleError, clearError } = useErrorHandler();
   ```

2. **Afișează loading states:**
   ```typescript
   <button disabled={isLoading}>
     {isLoading ? 'Se încarcă...' : 'Salvează'}
   </button>
   ```

3. **Afișează erori cu ErrorAlert:**
   ```typescript
   {error && <ErrorAlert message={error} onClose={clearError} />}
   ```

4. **Validare Zod pentru toate formularele:**
   ```typescript
   const schema = z.object({
     field: z.string().min(1, 'Obligatoriu'),
   });
   ```

## Testare

### Testare Erori Server

```bash
# Testează validare
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email": "invalid", "password": "123"}'

# Testează autentificare
curl -X GET http://localhost:3001/api/profile \
  -H "Authorization: Bearer invalid_token"
```

### Testare Erori Client

1. Deschide DevTools → Network
2. Setează "Offline" pentru a testa detectarea rețelei
3. Încearcă să trimiți formulare cu date invalide
4. Verifică mesajele de eroare afișate

## Cerințe Îndeplinite

✅ **9.1** - Mesaje de eroare specifice pentru fiecare câmp (Zod validation)
✅ **9.2** - Prevenire trimitere formular incomplet (React Hook Form + Zod)
✅ **9.3** - Logging erori server (Pino logger în errorHandler)
✅ **9.4** - Mesaj pentru pierdere conexiune (NetworkStatus component)
✅ **9.5** - Indicatori de încărcare (LoadingSpinner + loading states)

## Concluzie

Sistemul de validare și error handling este complet implementat, oferind:
- Validare robustă pe server și client
- Mesaje de eroare clare în limba română
- Gestionare centralizată a erorilor
- Detectare și notificare status rețea
- Componente UI reutilizabile
- Logging detaliat pentru debugging
