# Plan de Implementare - Jurnal de Fitness și Nutriție Personal

- [x] 1. Configurare inițială proiect și infrastructură
  - Inițializare proiect Next.js cu TypeScript și configurare Tailwind CSS
  - Configurare Fastify server cu TypeScript și structură de foldere
  - Setup Prisma ORM cu PostgreSQL și definire schema bazei de date
  - Configurare variabile de mediu (.env) pentru ambele aplicații
  - _Cerințe: 1.1, 1.2, 10.1, 10.5_

- [x] 2. Implementare modele de date și migrări
  - Scriere schema Prisma completă (User, UserProfile, Workout, Meal)
  - Generare și rulare migrări Prisma pentru crearea tabelelor
  - Generare Prisma Client pentru acces type-safe la baza de date
  - _Cerințe: 2.3, 4.3, 5.3, 10.3_

- [x] 3. Implementare sistem de autentificare back-end
  - Creare serviciu de autentificare (authService.ts) cu funcții register și login
  - Implementare hashing parole cu bcrypt
  - Implementare generare și validare JWT tokens
  - Creare middleware JWT pentru protejarea rutelor
  - Implementare rute API: POST /api/auth/register, POST /api/auth/login, GET /api/auth/me
  - _Cerințe: 1.1, 1.2, 1.3, 1.4, 10.1, 10.2_

- [x] 4. Implementare interfață autentificare front-end
  - Creare componente LoginForm și RegisterForm cu React Hook Form și Zod
  - Implementare validare client-side pentru email și parolă
  - Creare pagini Next.js pentru /login și /register
  - Implementare gestionare token JWT (localStorage sau cookies)
  - Creare context React pentru starea de autentificare
  - Implementare funcționalitate logout
  - _Cerințe: 1.1, 1.2, 1.3, 1.4, 1.5, 9.1, 9.2_

- [x] 5. Implementare gestionare profil utilizator back-end
  - Creare serviciu profil (profileService.ts) cu CRUD operations
  - Implementare funcție calculateBMI cu formula: greutate(kg) / (înălțime(m))²
  - Implementare funcție calculateMacros folosind formula Mifflin-St Jeor
  - Implementare clasificare BMI (subponderal, normal, supraponderal, obez)
  - Creare rute API: GET /api/profile, PUT /api/profile, GET /api/profile/bmi, GET /api/profile/macros
  - _Cerințe: 2.1, 2.2, 2.3, 2.4, 3.1, 3.2, 3.3, 3.4, 3.5_

- [x] 6. Implementare interfață profil utilizator front-end
  - Creare componenta ProfileForm cu câmpuri pentru înălțime, greutate actuală, greutate dorită
  - Implementare validare că valorile sunt numere pozitive
  - Creare componente BMIDisplay și MacroDisplay pentru afișare rezultate
  - Implementare recalculare automată la modificarea datelor
  - Creare pagină Next.js /profile
  - Implementare mesaje de avertizare pentru date incomplete
  - _Cerințe: 2.1, 2.2, 2.3, 2.4, 2.5, 3.1, 3.2, 3.3, 3.4, 3.5_

- [x] 7. Implementare gestionare antrenamente back-end
  - Creare serviciu workout (workoutService.ts) cu operații CRUD
  - Implementare funcție createWorkout pentru salvare antrenament
  - Implementare funcție getWorkouts cu filtrare și sortare cronologică inversă
  - Implementare funcții updateWorkout și deleteWorkout cu verificare autorizare
  - Implementare funcție getStats pentru statistici antrenamente
  - Creare rute API: GET /api/workouts, POST /api/workouts, GET /api/workouts/:id, PUT /api/workouts/:id, DELETE /api/workouts/:id
  - _Cerințe: 4.1, 4.2, 4.3, 4.4, 4.5, 10.3, 10.4_

- [x] 8. Implementare interfață antrenamente front-end
  - Creare componenta WorkoutForm pentru adăugare/editare antrenament
  - Implementare câmpuri: dată, exercițiu, seturi, repetiții, greutate (opțional), durată (opțional)
  - Creare componenta WorkoutList pentru afișare listă antrenamente
  - Implementare funcționalități edit și delete pentru fiecare antrenament
  - Creare pagină Next.js /workouts
  - Implementare sortare cronologică inversă
  - _Cerințe: 4.1, 4.2, 4.3, 4.4, 4.5, 9.1, 9.2, 9.5_

- [x] 9. Implementare gestionare mese back-end
  - Creare serviciu meal (mealService.ts) cu operații CRUD
  - Implementare funcție createMeal pentru salvare masă
  - Implementare funcție getMeals cu filtrare și sortare cronologică inversă
  - Implementare funcții updateMeal și deleteMeal cu verificare autorizare
  - Implementare funcție getDailySummary pentru calcul total calorii și macronutrienți pe zi
  - Creare rute API: GET /api/meals, POST /api/meals, GET /api/meals/:id, PUT /api/meals/:id, DELETE /api/meals/:id, GET /api/meals/daily/:date
  - _Cerințe: 5.1, 5.2, 5.3, 5.4, 5.5, 10.3, 10.4_

- [x] 10. Implementare interfață mese front-end
  - Creare componenta MealForm pentru adăugare/editare masă
  - Implementare câmpuri: dată, nume masă, tip masă, calorii, proteine, carbohidrați, grăsimi
  - Creare componenta MealList pentru afișare listă mese
  - Implementare componenta DailySummary pentru afișare total zilnic
  - Implementare funcționalități edit și delete pentru fiecare masă
  - Creare pagină Next.js /meals
  - _Cerințe: 5.1, 5.2, 5.3, 5.4, 5.5, 9.1, 9.2, 9.5_

- [x] 11. Implementare sistem sugestii de mese
  - Creare bază de date cu rețete predefinite (seed data)
  - Implementare funcție getSuggestions în mealService pentru filtrare după macronutrienți
  - Implementare logică pentru afișare minim 3 opțiuni per categorie (mic dejun, prânz, cină)
  - Creare rută API: GET /api/meals/suggestions
  - Creare componenta MealSuggestions pentru afișare sugestii
  - Implementare funcționalitate adăugare sugestie la jurnal cu date precompletate
  - _Cerințe: 6.1, 6.2, 6.3, 6.4, 6.5_

- [x] 12. Implementare analytics și vizualizare progres back-end
  - Creare serviciu analytics (analyticsService.ts)
  - Implementare funcție getWeightProgress pentru extragere date evoluție greutate
  - Implementare funcție getCalorieProgress pentru extragere date aport caloric
  - Implementare funcție getWorkoutAnalytics pentru statistici antrenamente
  - Creare rute API: GET /api/analytics/weight, GET /api/analytics/calories, GET /api/analytics/workouts
  - _Cerințe: 7.1, 7.2, 7.3, 7.4, 7.5_

- [x] 13. Implementare interfață analytics front-end
  - Instalare și configurare Recharts
  - Creare componenta WeightChart pentru grafic evoluție greutate
  - Creare componenta CalorieChart pentru grafic aport caloric zilnic
  - Creare componenta WorkoutStats pentru statistici antrenamente
  - Implementare selector perioadă de timp pentru filtrare date
  - Implementare mesaj informativ când datele sunt insuficiente
  - Creare pagină Next.js /analytics
  - _Cerințe: 7.1, 7.2, 7.3, 7.4, 7.5_

- [x] 14. Implementare design responsive și layout principal
  - Creare componenta Navigation cu meniu responsive
  - Creare componenta Sidebar pentru navigare între secțiuni
  - Implementare layout principal (app/layout.tsx) cu Tailwind breakpoints
  - Configurare design pentru mobil (< 768px), tabletă (768px - 1024px), desktop (> 1024px)
  - Implementare hamburger menu pentru mobil
  - Testare responsive pe diferite dimensiuni de ecran
  - _Cerințe: 8.1, 8.2, 8.3, 8.5_

- [x] 15. Implementare accesibilitate (WCAG)
  - Adăugare etichete ARIA pentru toate elementele interactive
  - Implementare navigare completă cu tastatura (tab order)
  - Verificare și ajustare contrast culori conform WCAG AA
  - Adăugare focus indicators vizibile pentru toate elementele interactive
  - Implementare skip navigation links
  - Testare cu screen reader
  - _Cerințe: 8.4, 8.5_

- [x] 16. Implementare validare și error handling complet
  - Implementare clase custom de erori (AppError, ValidationError, AuthenticationError, etc.)
  - Creare middleware errorHandler pentru Fastify
  - Implementare validare Zod pentru toate formularele
  - Creare hook useErrorHandler pentru gestionare erori client-side
  - Implementare mesaje de eroare specifice pentru fiecare câmp
  - Implementare indicatori de încărcare pentru operații asincrone
  - Implementare mesaj pentru pierdere conexiune internet
  - _Cerințe: 9.1, 9.2, 9.3, 9.4, 9.5_

- [x] 17. Implementare logging și monitoring
  - Configurare Pino logger în Fastify
  - Implementare logging pentru toate erorile server
  - Implementare logging pentru operații importante (login, register, CRUD)
  - Creare format structurat pentru log-uri
  - _Cerințe: 9.3_

- [x] 18. Securizare aplicație
  - Implementare rate limiting pentru API endpoints
  - Configurare CORS policies
  - Implementare sanitizare input pentru prevenire SQL injection
  - Verificare că toate rutele protejate folosesc middleware JWT
  - Implementare httpOnly cookies pentru token storage (opțional)
  - Configurare headers de securitate (helmet)
  - _Cerințe: 10.1, 10.2, 10.3, 10.4, 10.5_

- [x] 19. Creare seed data și utilități
  - Creare script seed pentru date demo (utilizatori, antrenamente, mese)
  - Creare script seed pentru rețete predefinite
  - Creare utilități helper pentru formatare date
  - Creare utilități pentru conversii (kg/lbs, cm/inches)
  - _Cerințe: 6.1, 6.2_

- [x] 20. Integrare completă și testare flow-uri principale
  - Testare flow complet: register → login → completare profil → adăugare antrenament → adăugare masă → vizualizare analytics
  - Verificare că toate cerințele sunt îndeplinite
  - Testare pe diferite browsere (Chrome, Firefox, Safari)
  - Testare pe dispozitive mobile reale
  - Verificare performanță și optimizare unde este necesar
  - _Cerințe: toate_

- [x] 21. Documentație și deployment
  - Creare README.md cu instrucțiuni de instalare și rulare
  - Documentare variabile de mediu necesare
  - Creare documentație API (comentarii în cod sau Swagger)
  - Configurare deployment pe Vercel pentru Next.js
  - Configurare deployment pentru Fastify API (Vercel, Railway, sau Render)
  - Configurare PostgreSQL database în cloud (Supabase, Neon, sau Railway)
  - Testare aplicație în producție
  - _Cerințe: toate_
