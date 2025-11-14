/**
 * Performance Testing Script
 * Tests API endpoint response times and database query performance
 */

import axios, { AxiosInstance } from 'axios';

const API_BASE_URL = process.env.API_URL || 'http://localhost:3001';

interface PerformanceResult {
  endpoint: string;
  method: string;
  avgResponseTime: number;
  minResponseTime: number;
  maxResponseTime: number;
  successRate: number;
  totalRequests: number;
}

class PerformanceTester {
  private client: AxiosInstance;
  private token: string = '';
  private results: PerformanceResult[] = [];

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      timeout: 30000,
      validateStatus: () => true,
    });
  }

  private async setupTestUser(): Promise<void> {
    const email = `perf-test-${Date.now()}@example.com`;
    const password = 'TestPassword123!';

    // Register
    const registerResponse = await this.client.post('/api/auth/register', {
      email,
      password,
    });

    if (registerResponse.status === 201) {
      this.token = registerResponse.data.token;
      this.client.defaults.headers.common['Authorization'] = `Bearer ${this.token}`;

      // Create profile
      await this.client.put('/api/profile', {
        height: 175,
        currentWeight: 80,
        targetWeight: 75,
        age: 30,
        gender: 'male',
        activityLevel: 'moderate',
      });

      // Create some test data
      for (let i = 0; i < 10; i++) {
        await this.client.post('/api/workouts', {
          date: new Date(Date.now() - i * 24 * 60 * 60 * 1000).toISOString(),
          exerciseName: `Exercise ${i}`,
          sets: 3,
          reps: 10,
        });

        await this.client.post('/api/meals', {
          date: new Date(Date.now() - i * 24 * 60 * 60 * 1000).toISOString(),
          name: `Meal ${i}`,
          mealType: 'lunch',
          calories: 500,
          protein: 30,
          carbs: 50,
          fats: 20,
        });
      }
    }
  }

  private async testEndpoint(
    name: string,
    method: 'GET' | 'POST' | 'PUT' | 'DELETE',
    endpoint: string,
    data?: any,
    iterations: number = 10
  ): Promise<void> {
    const responseTimes: number[] = [];
    let successCount = 0;

    console.log(`Testing ${method} ${endpoint}...`);

    for (let i = 0; i < iterations; i++) {
      const startTime = Date.now();

      try {
        let response;
        switch (method) {
          case 'GET':
            response = await this.client.get(endpoint);
            break;
          case 'POST':
            response = await this.client.post(endpoint, data);
            break;
          case 'PUT':
            response = await this.client.put(endpoint, data);
            break;
          case 'DELETE':
            response = await this.client.delete(endpoint);
            break;
        }

        const responseTime = Date.now() - startTime;
        responseTimes.push(responseTime);

        if (response.status >= 200 && response.status < 300) {
          successCount++;
        }
      } catch (error) {
        const responseTime = Date.now() - startTime;
        responseTimes.push(responseTime);
      }

      // Small delay between requests
      await new Promise(resolve => setTimeout(resolve, 100));
    }

    const avgResponseTime = responseTimes.reduce((a, b) => a + b, 0) / responseTimes.length;
    const minResponseTime = Math.min(...responseTimes);
    const maxResponseTime = Math.max(...responseTimes);
    const successRate = (successCount / iterations) * 100;

    this.results.push({
      endpoint: `${method} ${endpoint}`,
      method,
      avgResponseTime: Math.round(avgResponseTime),
      minResponseTime,
      maxResponseTime,
      successRate,
      totalRequests: iterations,
    });

    const status = avgResponseTime < 200 ? '✅' : avgResponseTime < 500 ? '⚠️' : '❌';
    console.log(
      `${status} ${name}: ${Math.round(avgResponseTime)}ms avg (${minResponseTime}-${maxResponseTime}ms)`
    );
  }

  async runPerformanceTests(): Promise<void> {
    console.log('Setting up test user and data...\n');
    await this.setupTestUser();

    console.log('Running performance tests...\n');

    // Authentication endpoints
    await this.testEndpoint('Get Current User', 'GET', '/api/auth/me');

    // Profile endpoints
    await this.testEndpoint('Get Profile', 'GET', '/api/profile');
    await this.testEndpoint('Calculate BMI', 'GET', '/api/profile/bmi');
    await this.testEndpoint('Calculate Macros', 'GET', '/api/profile/macros');

    // Workout endpoints
    await this.testEndpoint('Get Workouts', 'GET', '/api/workouts');
    await this.testEndpoint('Create Workout', 'POST', '/api/workouts', {
      date: new Date().toISOString(),
      exerciseName: 'Performance Test',
      sets: 3,
      reps: 10,
    });

    // Meal endpoints
    await this.testEndpoint('Get Meals', 'GET', '/api/meals');
    await this.testEndpoint('Create Meal', 'POST', '/api/meals', {
      date: new Date().toISOString(),
      name: 'Performance Test Meal',
      mealType: 'lunch',
      calories: 500,
      protein: 30,
      carbs: 50,
      fats: 20,
    });

    const today = new Date().toISOString().split('T')[0];
    await this.testEndpoint('Get Daily Summary', 'GET', `/api/meals/daily/${today}`);
    await this.testEndpoint('Get Meal Suggestions', 'GET', '/api/meals/suggestions');

    // Analytics endpoints
    const startDate = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();
    const endDate = new Date().toISOString();

    await this.testEndpoint(
      'Get Weight Analytics',
      'GET',
      `/api/analytics/weight?startDate=${startDate}&endDate=${endDate}`
    );
    await this.testEndpoint(
      'Get Calorie Analytics',
      'GET',
      `/api/analytics/calories?startDate=${startDate}&endDate=${endDate}`
    );
    await this.testEndpoint(
      'Get Workout Analytics',
      'GET',
      `/api/analytics/workouts?startDate=${startDate}&endDate=${endDate}`
    );

    this.printResults();
  }

  private printResults(): void {
    console.log('\n' + '='.repeat(80));
    console.log('PERFORMANCE TEST RESULTS');
    console.log('='.repeat(80));

    console.log('\nResponse Time Benchmarks:');
    console.log('  ✅ Excellent: < 200ms');
    console.log('  ⚠️  Acceptable: 200-500ms');
    console.log('  ❌ Poor: > 500ms\n');

    console.log('Endpoint Performance:');
    console.log('-'.repeat(80));
    console.log(
      'Endpoint'.padEnd(40) +
        'Avg'.padEnd(10) +
        'Min'.padEnd(10) +
        'Max'.padEnd(10) +
        'Success'
    );
    console.log('-'.repeat(80));

    this.results.forEach(result => {
      const status = result.avgResponseTime < 200 ? '✅' : result.avgResponseTime < 500 ? '⚠️' : '❌';
      console.log(
        `${status} ${result.endpoint.padEnd(37)}` +
          `${result.avgResponseTime}ms`.padEnd(10) +
          `${result.minResponseTime}ms`.padEnd(10) +
          `${result.maxResponseTime}ms`.padEnd(10) +
          `${result.successRate.toFixed(0)}%`
      );
    });

    console.log('-'.repeat(80));

    const avgAll =
      this.results.reduce((sum, r) => sum + r.avgResponseTime, 0) / this.results.length;
    const slowEndpoints = this.results.filter(r => r.avgResponseTime > 500);
    const failedEndpoints = this.results.filter(r => r.successRate < 100);

    console.log(`\nOverall Average Response Time: ${Math.round(avgAll)}ms`);
    console.log(`Slow Endpoints (>500ms): ${slowEndpoints.length}`);
    console.log(`Endpoints with Failures: ${failedEndpoints.length}`);

    if (slowEndpoints.length > 0) {
      console.log('\n⚠️  Slow Endpoints Requiring Optimization:');
      slowEndpoints.forEach(r => {
        console.log(`  - ${r.endpoint}: ${r.avgResponseTime}ms`);
      });
    }

    if (failedEndpoints.length > 0) {
      console.log('\n❌ Endpoints with Failures:');
      failedEndpoints.forEach(r => {
        console.log(`  - ${r.endpoint}: ${r.successRate.toFixed(0)}% success rate`);
      });
    }

    console.log('\n' + '='.repeat(80));

    if (avgAll < 200 && slowEndpoints.length === 0 && failedEndpoints.length === 0) {
      console.log('✅ EXCELLENT PERFORMANCE - All endpoints meet benchmarks');
    } else if (avgAll < 500 && slowEndpoints.length < 3) {
      console.log('⚠️  ACCEPTABLE PERFORMANCE - Some optimization recommended');
    } else {
      console.log('❌ POOR PERFORMANCE - Optimization required');
    }

    console.log('='.repeat(80) + '\n');

    // Recommendations
    if (slowEndpoints.length > 0 || avgAll > 300) {
      console.log('Optimization Recommendations:');
      console.log('1. Add database indexes on frequently queried fields');
      console.log('2. Implement caching for expensive calculations (BMI, macros)');
      console.log('3. Optimize Prisma queries (use select, include wisely)');
      console.log('4. Consider pagination for list endpoints');
      console.log('5. Add Redis caching for analytics data');
      console.log('6. Profile slow queries with Prisma query logging\n');
    }
  }
}

// Run tests if executed directly
if (require.main === module) {
  const tester = new PerformanceTester();
  tester
    .runPerformanceTests()
    .then(() => {
      console.log('Performance testing completed');
      process.exit(0);
    })
    .catch(error => {
      console.error('Fatal error:', error);
      process.exit(1);
    });
}

export default PerformanceTester;
