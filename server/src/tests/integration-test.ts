/**
 * Integration Test Suite
 * Tests the complete user flow: register → login → profile → workout → meal → analytics
 */

import axios, { AxiosInstance } from 'axios';

const API_BASE_URL = process.env.API_URL || 'http://localhost:3001';
const TEST_EMAIL = `test-${Date.now()}@example.com`;
const TEST_PASSWORD = 'TestPassword123!';

interface TestResult {
  name: string;
  passed: boolean;
  error?: string;
  duration: number;
}

class IntegrationTester {
  private client: AxiosInstance;
  private token: string = '';
  private userId: string = '';
  private results: TestResult[] = [];

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      timeout: 10000,
      validateStatus: () => true, // Don't throw on any status
    });
  }

  private async runTest(name: string, testFn: () => Promise<void>): Promise<void> {
    const startTime = Date.now();
    try {
      await testFn();
      this.results.push({
        name,
        passed: true,
        duration: Date.now() - startTime,
      });
      console.log(`✅ ${name}`);
    } catch (error) {
      this.results.push({
        name,
        passed: false,
        error: error instanceof Error ? error.message : String(error),
        duration: Date.now() - startTime,
      });
      console.error(`❌ ${name}: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  private setAuthToken(token: string): void {
    this.token = token;
    this.client.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  }

  async testRegister(): Promise<void> {
    await this.runTest('User Registration', async () => {
      const response = await this.client.post('/api/auth/register', {
        email: TEST_EMAIL,
        password: TEST_PASSWORD,
      });

      if (response.status !== 201) {
        throw new Error(`Expected status 201, got ${response.status}`);
      }

      if (!response.data.token) {
        throw new Error('No token returned');
      }

      if (!response.data.user || !response.data.user.id) {
        throw new Error('No user data returned');
      }

      this.setAuthToken(response.data.token);
      this.userId = response.data.user.id;
    });
  }

  async testLogin(): Promise<void> {
    await this.runTest('User Login', async () => {
      const response = await this.client.post('/api/auth/login', {
        email: TEST_EMAIL,
        password: TEST_PASSWORD,
      });

      if (response.status !== 200) {
        throw new Error(`Expected status 200, got ${response.status}`);
      }

      if (!response.data.token) {
        throw new Error('No token returned');
      }

      this.setAuthToken(response.data.token);
    });
  }

  async testGetAuthenticatedUser(): Promise<void> {
    await this.runTest('Get Authenticated User', async () => {
      const response = await this.client.get('/api/auth/me');

      if (response.status !== 200) {
        throw new Error(`Expected status 200, got ${response.status}`);
      }

      if (response.data.email !== TEST_EMAIL) {
        throw new Error('User email mismatch');
      }
    });
  }

  async testCreateProfile(): Promise<void> {
    await this.runTest('Create User Profile', async () => {
      const response = await this.client.put('/api/profile', {
        height: 175,
        currentWeight: 80,
        targetWeight: 75,
        age: 30,
        gender: 'male',
        activityLevel: 'moderate',
      });

      if (response.status !== 200) {
        throw new Error(`Expected status 200, got ${response.status}`);
      }

      if (!response.data.profile) {
        throw new Error('No profile data returned');
      }
    });
  }

  async testGetProfile(): Promise<void> {
    await this.runTest('Get User Profile', async () => {
      const response = await this.client.get('/api/profile');

      if (response.status !== 200) {
        throw new Error(`Expected status 200, got ${response.status}`);
      }

      if (response.data.height !== 175) {
        throw new Error('Profile data mismatch');
      }
    });
  }

  async testCalculateBMI(): Promise<void> {
    await this.runTest('Calculate BMI', async () => {
      const response = await this.client.get('/api/profile/bmi');

      if (response.status !== 200) {
        throw new Error(`Expected status 200, got ${response.status}`);
      }

      if (!response.data.bmi || typeof response.data.bmi !== 'number') {
        throw new Error('Invalid BMI calculation');
      }

      if (!response.data.category) {
        throw new Error('No BMI category returned');
      }
    });
  }

  async testCalculateMacros(): Promise<void> {
    await this.runTest('Calculate Macros', async () => {
      const response = await this.client.get('/api/profile/macros');

      if (response.status !== 200) {
        throw new Error(`Expected status 200, got ${response.status}`);
      }

      if (!response.data.calories || !response.data.protein || !response.data.carbs || !response.data.fats) {
        throw new Error('Incomplete macro calculation');
      }
    });
  }

  async testCreateWorkout(): Promise<void> {
    await this.runTest('Create Workout', async () => {
      const response = await this.client.post('/api/workouts', {
        date: new Date().toISOString(),
        exerciseName: 'Push-ups',
        sets: 3,
        reps: 15,
        weight: null,
        duration: 10,
        notes: 'Integration test workout',
      });

      if (response.status !== 201) {
        throw new Error(`Expected status 201, got ${response.status}`);
      }

      if (!response.data.id) {
        throw new Error('No workout ID returned');
      }
    });
  }

  async testGetWorkouts(): Promise<void> {
    await this.runTest('Get Workouts', async () => {
      const response = await this.client.get('/api/workouts');

      if (response.status !== 200) {
        throw new Error(`Expected status 200, got ${response.status}`);
      }

      if (!Array.isArray(response.data)) {
        throw new Error('Expected array of workouts');
      }

      if (response.data.length === 0) {
        throw new Error('No workouts returned');
      }
    });
  }

  async testCreateMeal(): Promise<void> {
    await this.runTest('Create Meal', async () => {
      const response = await this.client.post('/api/meals', {
        date: new Date().toISOString(),
        name: 'Test Breakfast',
        mealType: 'breakfast',
        calories: 450,
        protein: 25,
        carbs: 50,
        fats: 15,
        notes: 'Integration test meal',
      });

      if (response.status !== 201) {
        throw new Error(`Expected status 201, got ${response.status}`);
      }

      if (!response.data.id) {
        throw new Error('No meal ID returned');
      }
    });
  }

  async testGetMeals(): Promise<void> {
    await this.runTest('Get Meals', async () => {
      const response = await this.client.get('/api/meals');

      if (response.status !== 200) {
        throw new Error(`Expected status 200, got ${response.status}`);
      }

      if (!Array.isArray(response.data)) {
        throw new Error('Expected array of meals');
      }

      if (response.data.length === 0) {
        throw new Error('No meals returned');
      }
    });
  }

  async testGetDailySummary(): Promise<void> {
    await this.runTest('Get Daily Summary', async () => {
      const today = new Date().toISOString().split('T')[0];
      const response = await this.client.get(`/api/meals/daily/${today}`);

      if (response.status !== 200) {
        throw new Error(`Expected status 200, got ${response.status}`);
      }

      if (typeof response.data.totalCalories !== 'number') {
        throw new Error('Invalid daily summary data');
      }
    });
  }

  async testGetMealSuggestions(): Promise<void> {
    await this.runTest('Get Meal Suggestions', async () => {
      const response = await this.client.get('/api/meals/suggestions');

      if (response.status !== 200) {
        throw new Error(`Expected status 200, got ${response.status}`);
      }

      if (!Array.isArray(response.data)) {
        throw new Error('Expected array of suggestions');
      }
    });
  }

  async testGetWeightAnalytics(): Promise<void> {
    await this.runTest('Get Weight Analytics', async () => {
      const response = await this.client.get('/api/analytics/weight', {
        params: {
          startDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
          endDate: new Date().toISOString(),
        },
      });

      if (response.status !== 200) {
        throw new Error(`Expected status 200, got ${response.status}`);
      }

      if (!Array.isArray(response.data)) {
        throw new Error('Expected array of weight data');
      }
    });
  }

  async testGetCalorieAnalytics(): Promise<void> {
    await this.runTest('Get Calorie Analytics', async () => {
      const response = await this.client.get('/api/analytics/calories', {
        params: {
          startDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
          endDate: new Date().toISOString(),
        },
      });

      if (response.status !== 200) {
        throw new Error(`Expected status 200, got ${response.status}`);
      }

      if (!Array.isArray(response.data)) {
        throw new Error('Expected array of calorie data');
      }
    });
  }

  async testGetWorkoutAnalytics(): Promise<void> {
    await this.runTest('Get Workout Analytics', async () => {
      const response = await this.client.get('/api/analytics/workouts', {
        params: {
          startDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
          endDate: new Date().toISOString(),
        },
      });

      if (response.status !== 200) {
        throw new Error(`Expected status 200, got ${response.status}`);
      }

      if (typeof response.data.totalWorkouts !== 'number') {
        throw new Error('Invalid workout analytics data');
      }
    });
  }

  async testInvalidAuthentication(): Promise<void> {
    await this.runTest('Invalid Authentication Handling', async () => {
      const tempClient = axios.create({
        baseURL: API_BASE_URL,
        timeout: 10000,
        validateStatus: () => true,
      });

      const response = await tempClient.get('/api/profile');

      if (response.status !== 401) {
        throw new Error(`Expected status 401 for unauthenticated request, got ${response.status}`);
      }
    });
  }

  async testInvalidInput(): Promise<void> {
    await this.runTest('Invalid Input Validation', async () => {
      const response = await this.client.post('/api/workouts', {
        date: 'invalid-date',
        exerciseName: '',
        sets: -1,
        reps: 'not-a-number',
      });

      if (response.status !== 400) {
        throw new Error(`Expected status 400 for invalid input, got ${response.status}`);
      }
    });
  }

  printResults(): void {
    console.log('\n' + '='.repeat(60));
    console.log('INTEGRATION TEST RESULTS');
    console.log('='.repeat(60));

    const passed = this.results.filter(r => r.passed).length;
    const failed = this.results.filter(r => !r.passed).length;
    const totalDuration = this.results.reduce((sum, r) => sum + r.duration, 0);

    console.log(`\nTotal Tests: ${this.results.length}`);
    console.log(`Passed: ${passed}`);
    console.log(`Failed: ${failed}`);
    console.log(`Total Duration: ${totalDuration}ms`);
    console.log(`Average Duration: ${Math.round(totalDuration / this.results.length)}ms`);

    if (failed > 0) {
      console.log('\nFailed Tests:');
      this.results
        .filter(r => !r.passed)
        .forEach(r => {
          console.log(`  - ${r.name}: ${r.error}`);
        });
    }

    console.log('\n' + '='.repeat(60));
    console.log(failed === 0 ? '✅ ALL TESTS PASSED' : '❌ SOME TESTS FAILED');
    console.log('='.repeat(60) + '\n');
  }

  async runAllTests(): Promise<boolean> {
    console.log('Starting Integration Tests...\n');
    console.log(`API Base URL: ${API_BASE_URL}`);
    console.log(`Test Email: ${TEST_EMAIL}\n`);

    // Authentication Flow
    await this.testRegister();
    await this.testLogin();
    await this.testGetAuthenticatedUser();

    // Profile Management
    await this.testCreateProfile();
    await this.testGetProfile();
    await this.testCalculateBMI();
    await this.testCalculateMacros();

    // Workout Management
    await this.testCreateWorkout();
    await this.testGetWorkouts();

    // Meal Management
    await this.testCreateMeal();
    await this.testGetMeals();
    await this.testGetDailySummary();
    await this.testGetMealSuggestions();

    // Analytics
    await this.testGetWeightAnalytics();
    await this.testGetCalorieAnalytics();
    await this.testGetWorkoutAnalytics();

    // Error Handling
    await this.testInvalidAuthentication();
    await this.testInvalidInput();

    this.printResults();

    return this.results.every(r => r.passed);
  }
}

// Run tests if executed directly
if (require.main === module) {
  const tester = new IntegrationTester();
  tester.runAllTests()
    .then(success => {
      process.exit(success ? 0 : 1);
    })
    .catch(error => {
      console.error('Fatal error:', error);
      process.exit(1);
    });
}

export default IntegrationTester;
