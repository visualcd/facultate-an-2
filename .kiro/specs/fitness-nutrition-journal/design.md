# Document de Design - Jurnal de Fitness și Nutriție Personal

## Overview

Aplicația Jurnal de Fitness și Nutriție Personal este o soluție full-stack modernă construită cu Next.js (front-end) și Fastify (back-end), folosind PostgreSQL ca bază de date. Arhitectura este bazată pe principiile REST API, cu autentificare JWT și design responsive implementat cu Tailwind CSS.

Aplicația permite utilizatorilor să își monitorizeze progresul în fitness și nutriție prin înregistrarea antrenamentelor, meselor, calcularea automată a BMI și macronutrienților, precum și vizualizarea progresului prin grafice interactive.

## Arhitectură

### Arhitectură de Nivel Înalt

```mermaid
graph TB
    subgraph "Client Layer"
        A[Next.js App]
        B[React Components]
        C[Tailwind CSS]
    end
    
    subgraph "API Layer"
        D[Fastify Server]
        E[JWT Middleware]
        F[Route Handlers]
    end
    
    subgraph "Business Logic Layer"
        G[Services]
        H[Calculators BMI/Macro]
        I[Meal Suggestions]
    end
    
    subgraph "Data Layer"
        J[Prisma ORM]
        K[PostgreSQL]
    end
    
    A --> D
    B --> A
    C --> B
    D --> E
    E --> F
    F --> G
    G --> H
    G --> I
    G --> J
    J --> K
```

### Stack Tehnologic

**Front-End:**
- Next.js 14+ (App Router)
- React 18+ cu TypeScript
- Tailwind CSS pentru styling
- Recharts pentru grafice
- React Hook Form pentru gestionarea formularelor
- Zod pentru validare client-side
- Axios pentru comunicare cu API-ul

**Back-End:**
- Node.js / Bun runtime
- Fastify framework
- Prisma ORM
- PostgreSQL database
- JWT pentru autentificare
- bcrypt pentru hashing parole
- Pino pentru logging

**DevOps:**
- Git/GitHub pentru version control
- Vercel pentru deployment
- Jest pentru teste unitare
- Cypress pentru teste E2E

## Componente și Interfețe

### 1. Front-End Components

#### Layout Components
```typescript
// app/layout.tsx
interface RootLayoutProps {
  children: React.ReactNode;
}

// components/Navigation.tsx
interface NavigationProps {
  isAuthenticated: boolean;
  user?: User;
}

// components/Sidebar.tsx
interface SidebarProps {
  activeSection: string;
}
```

#### Authentication Components
```typescript
// components/auth/LoginForm.tsx
interface LoginFormProps {
  onSuccess: (token: string) => void;
  onError: (error: string) => void;
}

// components/auth/RegisterForm.tsx
interface RegisterFormProps {
  onSuccess: (token: string) => void;
  onError: (error: string) => void;
}
```

#### Profile Components
```typescript
// components/profile/ProfileForm.tsx
interface ProfileFormProps {
  initialData?: UserProfile;
  onSave: (data: UserProfile) => Promise<void>;
}

// components/profile/BMIDisplay.tsx
interface BMIDisplayProps {
  height: number;
  weight: number;
}

// components/profile/MacroDisplay.tsx
interface MacroDisplayProps {
  currentWeight: number;
  targetWeight: number;
  height: number;
}
```

#### Workout Components
```typescript
// components/workouts/WorkoutForm.tsx
interface WorkoutFormProps {
  initialData?: Workout;
  onSave: (data: Workout) => Promise<void>;
}

// components/workouts/WorkoutList.tsx
interface WorkoutListProps {
  workouts: Workout[];
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

// components/workouts/ExerciseInput.tsx
interface ExerciseInputProps {
  value: Exercise;
  onChange: (exercise: Exercise) => void;
}
```

#### Meal Components
```typescript
// components/meals/MealForm.tsx
interface MealFormProps {
  initialData?: Meal;
  onSave: (data: Meal) => Promise<void>;
}

// components/meals/MealList.tsx
interface MealListProps {
  meals: Meal[];
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

// components/meals/DailySummary.tsx
interface DailySummaryProps {
  date: Date;
  meals: Meal[];
}

// components/meals/MealSuggestions.tsx
interface MealSuggestionsProps {
  targetMacros: Macros;
  onSelect: (meal: MealSuggestion) => void;
}
```

#### Analytics Components
```typescript
// components/analytics/WeightChart.tsx
interface WeightChartProps {
  data: WeightEntry[];
  dateRange: DateRange;
}

// components/analytics/CalorieChart.tsx
interface CalorieChartProps {
  data: CalorieEntry[];
  dateRange: DateRange;
}

// components/analytics/WorkoutStats.tsx
interface WorkoutStatsProps {
  workouts: Workout[];
  dateRange: DateRange;
}
```

### 2. Back-End API Endpoints

#### Authentication Routes
```typescript
POST   /api/auth/register
POST   /api/auth/login
POST   /api/auth/logout
GET    /api/auth/me
```

#### Profile Routes
```typescript
GET    /api/profile
PUT    /api/profile
GET    /api/profile/bmi
GET    /api/profile/macros
```

#### Workout Routes
```typescript
GET    /api/workouts
POST   /api/workouts
GET    /api/workouts/:id
PUT    /api/workouts/:id
DELETE /api/workouts/:id
GET    /api/workouts/stats
```

#### Meal Routes
```typescript
GET    /api/meals
POST   /api/meals
GET    /api/meals/:id
PUT    /api/meals/:id
DELETE /api/meals/:id
GET    /api/meals/daily/:date
GET    /api/meals/suggestions
```

#### Analytics Routes
```typescript
GET    /api/analytics/weight
GET    /api/analytics/calories
GET    /api/analytics/workouts
```

### 3. Service Layer

```typescript
// services/authService.ts
interface AuthService {
  register(email: string, password: string): Promise<AuthResponse>;
  login(email: string, password: string): Promise<AuthResponse>;
  verifyToken(token: string): Promise<User>;
}

// services/profileService.ts
interface ProfileService {
  getProfile(userId: string): Promise<UserProfile>;
  updateProfile(userId: string, data: ProfileUpdate): Promise<UserProfile>;
  calculateBMI(height: number, weight: number): BMIResult;
  calculateMacros(profile: UserProfile): MacroResult;
}

// services/workoutService.ts
interface WorkoutService {
  createWorkout(userId: string, data: WorkoutInput): Promise<Workout>;
  getWorkouts(userId: string, filters?: WorkoutFilters): Promise<Workout[]>;
  updateWorkout(id: string, userId: string, data: WorkoutUpdate): Promise<Workout>;
  deleteWorkout(id: string, userId: string): Promise<void>;
  getStats(userId: string, dateRange: DateRange): Promise<WorkoutStats>;
}

// services/mealService.ts
interface MealService {
  createMeal(userId: string, data: MealInput): Promise<Meal>;
  getMeals(userId: string, filters?: MealFilters): Promise<Meal[]>;
  updateMeal(id: string, userId: string, data: MealUpdate): Promise<Meal>;
  deleteMeal(id: string, userId: string): Promise<void>;
  getDailySummary(userId: string, date: Date): Promise<DailySummary>;
  getSuggestions(targetMacros: Macros): Promise<MealSuggestion[]>;
}

// services/analyticsService.ts
interface AnalyticsService {
  getWeightProgress(userId: string, dateRange: DateRange): Promise<WeightData[]>;
  getCalorieProgress(userId: string, dateRange: DateRange): Promise<CalorieData[]>;
  getWorkoutAnalytics(userId: string, dateRange: DateRange): Promise<WorkoutAnalytics>;
}
```

## Data Models

### Prisma Schema

```prisma
// prisma/schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id        String   @id @default(cuid())
  email     String   @unique
  password  String
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  
  profile   UserProfile?
  workouts  Workout[]
  meals     Meal[]
  
  @@map("users")
}

model UserProfile {
  id            String   @id @default(cuid())
  userId        String   @unique
  height        Float    // in cm
  currentWeight Float    // in kg
  targetWeight  Float    // in kg
  age           Int?
  gender        String?
  activityLevel String?
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
  
  user          User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  
  @@map("user_profiles")
}

model Workout {
  id          String   @id @default(cuid())
  userId      String
  date        DateTime
  exerciseName String
  sets        Int
  reps        Int
  weight      Float?   // optional weight in kg
  duration    Int?     // optional duration in minutes
  notes       String?
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  
  user        User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  
  @@index([userId, date])
  @@map("workouts")
}

model Meal {
  id          String   @id @default(cuid())
  userId      String
  date        DateTime
  name        String
  mealType    String   // breakfast, lunch, dinner, snack
  calories    Float
  protein     Float    // in grams
  carbs       Float    // in grams
  fats        Float    // in grams
  notes       String?
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  
  user        User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  
  @@index([userId, date])
  @@map("meals")
}
```

### TypeScript Types

```typescript
// types/auth.ts
export interface User {
  id: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthResponse {
  token: string;
  user: User;
}

// types/profile.ts
export interface UserProfile {
  id: string;
  userId: string;
  height: number;
  currentWeight: number;
  targetWeight: number;
  age?: number;
  gender?: string;
  activityLevel?: string;
}

export interface BMIResult {
  value: number;
  category: 'underweight' | 'normal' | 'overweight' | 'obese';
}

export interface MacroResult {
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
}

// types/workout.ts
export interface Workout {
  id: string;
  userId: string;
  date: Date;
  exerciseName: string;
  sets: number;
  reps: number;
  weight?: number;
  duration?: number;
  notes?: string;
}

export interface WorkoutStats {
  totalWorkouts: number;
  totalDuration: number;
  exerciseBreakdown: Record<string, number>;
  weeklyFrequency: number;
}

// types/meal.ts
export interface Meal {
  id: string;
  userId: string;
  date: Date;
  name: string;
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  notes?: string;
}

export interface DailySummary {
  date: Date;
  totalCalories: number;
  totalProtein: number;
  totalCarbs: number;
  totalFats: number;
  meals: Meal[];
}

export interface MealSuggestion {
  name: string;
  mealType: string;
  ingredients: string[];
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  instructions?: string;
}
```

## Error Handling

### Error Types

```typescript
// types/errors.ts
export class AppError extends Error {
  constructor(
    public statusCode: number,
    public message: string,
    public isOperational: boolean = true
  ) {
    super(message);
    Object.setPrototypeOf(this, AppError.prototype);
  }
}

export class ValidationError extends AppError {
  constructor(message: string) {
    super(400, message);
  }
}

export class AuthenticationError extends AppError {
  constructor(message: string = 'Authentication failed') {
    super(401, message);
  }
}

export class AuthorizationError extends AppError {
  constructor(message: string = 'Access denied') {
    super(403, message);
  }
}

export class NotFoundError extends AppError {
  constructor(resource: string) {
    super(404, `${resource} not found`);
  }
}
```

### Error Handling Middleware

```typescript
// middleware/errorHandler.ts
export const errorHandler = (
  error: Error,
  request: FastifyRequest,
  reply: FastifyReply
) => {
  // Log error
  request.log.error(error);
  
  if (error instanceof AppError) {
    return reply.status(error.statusCode).send({
      status: 'error',
      message: error.message
    });
  }
  
  // Prisma errors
  if (error.name === 'PrismaClientKnownRequestError') {
    return reply.status(400).send({
      status: 'error',
      message: 'Database operation failed'
    });
  }
  
  // Default error
  return reply.status(500).send({
    status: 'error',
    message: 'Internal server error'
  });
};
```

### Client-Side Error Handling

```typescript
// lib/apiClient.ts
export class APIClient {
  async request<T>(config: AxiosRequestConfig): Promise<T> {
    try {
      const response = await axios(config);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const message = error.response?.data?.message || 'Request failed';
        throw new Error(message);
      }
      throw error;
    }
  }
}

// hooks/useErrorHandler.ts
export const useErrorHandler = () => {
  const [error, setError] = useState<string | null>(null);
  
  const handleError = (err: unknown) => {
    if (err instanceof Error) {
      setError(err.message);
    } else {
      setError('An unexpected error occurred');
    }
  };
  
  const clearError = () => setError(null);
  
  return { error, handleError, clearError };
};
```

## Testing Strategy

### 1. Unit Tests (Jest)

**Back-End Services:**
```typescript
// __tests__/services/profileService.test.ts
describe('ProfileService', () => {
  describe('calculateBMI', () => {
    it('should calculate BMI correctly', () => {
      const result = profileService.calculateBMI(175, 70);
      expect(result.value).toBeCloseTo(22.86, 2);
      expect(result.category).toBe('normal');
    });
  });
  
  describe('calculateMacros', () => {
    it('should calculate macros for weight loss', () => {
      const profile = {
        height: 175,
        currentWeight: 80,
        targetWeight: 70,
        activityLevel: 'moderate'
      };
      const result = profileService.calculateMacros(profile);
      expect(result.calories).toBeLessThan(2500);
      expect(result.protein).toBeGreaterThan(0);
    });
  });
});
```

**Front-End Components:**
```typescript
// __tests__/components/ProfileForm.test.tsx
describe('ProfileForm', () => {
  it('should render form fields', () => {
    render(<ProfileForm onSave={jest.fn()} />);
    expect(screen.getByLabelText(/height/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/current weight/i)).toBeInTheDocument();
  });
  
  it('should validate input', async () => {
    render(<ProfileForm onSave={jest.fn()} />);
    const submitButton = screen.getByRole('button', { name: /save/i });
    fireEvent.click(submitButton);
    expect(await screen.findByText(/required/i)).toBeInTheDocument();
  });
});
```

### 2. Integration Tests

```typescript
// __tests__/integration/auth.test.ts
describe('Authentication Flow', () => {
  it('should register and login user', async () => {
    // Register
    const registerResponse = await request(app.server)
      .post('/api/auth/register')
      .send({ email: 'test@example.com', password: 'password123' });
    
    expect(registerResponse.status).toBe(201);
    expect(registerResponse.body.token).toBeDefined();
    
    // Login
    const loginResponse = await request(app.server)
      .post('/api/auth/login')
      .send({ email: 'test@example.com', password: 'password123' });
    
    expect(loginResponse.status).toBe(200);
    expect(loginResponse.body.token).toBeDefined();
  });
});
```

### 3. End-to-End Tests (Cypress)

```typescript
// cypress/e2e/workout-flow.cy.ts
describe('Workout Management', () => {
  beforeEach(() => {
    cy.login('test@example.com', 'password123');
  });
  
  it('should create, edit, and delete workout', () => {
    // Navigate to workouts
    cy.visit('/workouts');
    
    // Create workout
    cy.get('[data-testid="add-workout"]').click();
    cy.get('[name="exerciseName"]').type('Push-ups');
    cy.get('[name="sets"]').type('3');
    cy.get('[name="reps"]').type('15');
    cy.get('[type="submit"]').click();
    
    // Verify creation
    cy.contains('Push-ups').should('be.visible');
    
    // Edit workout
    cy.get('[data-testid="edit-workout"]').first().click();
    cy.get('[name="sets"]').clear().type('4');
    cy.get('[type="submit"]').click();
    
    // Delete workout
    cy.get('[data-testid="delete-workout"]').first().click();
    cy.get('[data-testid="confirm-delete"]').click();
    cy.contains('Push-ups').should('not.exist');
  });
});
```

## Decizii de Design

### 1. Alegerea Next.js App Router
**Rațiune:** App Router oferă Server Components, streaming, și layouts îmbunătățite, permițând o performanță mai bună și o experiență de dezvoltare superioară față de Pages Router.

### 2. Fastify vs Express
**Rațiune:** Fastify oferă performanță superioară, validare built-in cu JSON Schema, și TypeScript support mai bun decât Express.

### 3. Prisma ORM
**Rațiune:** Prisma oferă type-safety complet, migrări automate, și o experiență de dezvoltare excelentă cu TypeScript. Generarea automată a tipurilor elimină erorile de runtime.

### 4. JWT pentru Autentificare
**Rațiune:** JWT permite autentificare stateless, scalabilă, și compatibilă cu arhitecturi moderne. Token-urile pot fi stocate în httpOnly cookies pentru securitate maximă.

### 5. Calculul Macronutrienților
**Rațiune:** Folosim formula Mifflin-St Jeor pentru calculul metabolismului bazal (BMR) și ajustăm în funcție de nivelul de activitate și obiectivele de greutate:
- BMR = 10 × greutate(kg) + 6.25 × înălțime(cm) - 5 × vârstă + s (s = 5 pentru bărbați, -161 pentru femei)
- TDEE = BMR × factor activitate
- Deficit/surplus caloric bazat pe diferența dintre greutatea actuală și cea dorită

### 6. Sugestii de Mese
**Rațiune:** Implementăm un sistem de recomandări bazat pe o bază de date predefinită de rețete, filtrate după macronutrienții țintă. Pentru versiuni viitoare, se poate integra OpenAI API pentru sugestii personalizate.

### 7. Responsive Design cu Tailwind
**Rațiune:** Tailwind CSS oferă utility classes care accelerează dezvoltarea, asigură consistență, și facilitează crearea de interfețe responsive fără CSS custom.

### 8. Recharts pentru Vizualizări
**Rațiune:** Recharts este o bibliotecă React-native pentru grafice, oferind componente declarative, customizabile, și responsive, perfecte pentru dashboard-uri de analytics.
