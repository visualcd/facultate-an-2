# Test Suite

This directory contains automated tests for the Fitness & Nutrition Journal API.

## Available Tests

### 1. Health Check (`health-check.ts`)
Verifies that the server is running and accessible.

```bash
npm run test:health
```

**Use this before running other tests to ensure the server is ready.**

### 2. Integration Tests (`integration-test.ts`)
Tests the complete user flow through all API endpoints.

```bash
npm run test:integration
```

**Coverage:**
- Authentication (register, login, get user)
- Profile management (CRUD, BMI, macros)
- Workout management (CRUD)
- Meal management (CRUD, daily summary, suggestions)
- Analytics (weight, calories, workouts)
- Error handling and validation

**Expected:** 19/19 tests pass in ~8-10 seconds

### 3. Performance Tests (`performance-test.ts`)
Measures API endpoint response times and identifies bottlenecks.

```bash
npm run test:performance
```

**Benchmarks:**
- ✅ Excellent: < 200ms
- ⚠️ Acceptable: 200-500ms
- ❌ Poor: > 500ms

**Expected:** Average response time < 300ms

## Prerequisites

1. **Database must be set up:**
   ```bash
   npm run prisma:migrate
   ```

2. **Server must be running:**
   ```bash
   npm run dev
   ```
   Wait for: "Server listening on http://localhost:3001"

3. **Dependencies installed:**
   ```bash
   npm install
   ```

## Running All Tests

```bash
# 1. Check server health
npm run test:health

# 2. Run integration tests
npm run test:integration

# 3. Run performance tests
npm run test:performance
```

## Test Output

### Successful Integration Test Output
```
Starting Integration Tests...

API Base URL: http://localhost:3001
Test Email: test-1234567890@example.com

✅ User Registration
✅ User Login
✅ Get Authenticated User
✅ Create User Profile
✅ Get User Profile
✅ Calculate BMI
✅ Calculate Macros
✅ Create Workout
✅ Get Workouts
✅ Create Meal
✅ Get Meals
✅ Get Daily Summary
✅ Get Meal Suggestions
✅ Get Weight Analytics
✅ Get Calorie Analytics
✅ Get Workout Analytics
✅ Invalid Authentication Handling
✅ Invalid Input Validation

============================================================
INTEGRATION TEST RESULTS
============================================================

Total Tests: 19
Passed: 19
Failed: 0
Total Duration: 8234ms
Average Duration: 433ms

============================================================
✅ ALL TESTS PASSED
============================================================
```

### Successful Performance Test Output
```
Setting up test user and data...

Running performance tests...

Testing GET /api/auth/me...
✅ Get Current User: 52ms avg (45-68ms)
Testing GET /api/profile...
✅ Get Profile: 78ms avg (65-95ms)
...

============================================================
PERFORMANCE TEST RESULTS
============================================================

Response Time Benchmarks:
  ✅ Excellent: < 200ms
  ⚠️  Acceptable: 200-500ms
  ❌ Poor: > 500ms

Endpoint Performance:
--------------------------------------------------------------------------------
Endpoint                                Avg       Min       Max       Success
--------------------------------------------------------------------------------
✅ GET /api/auth/me                     52ms      45ms      68ms      100%
✅ GET /api/profile                     78ms      65ms      95ms      100%
...

Overall Average Response Time: 156ms
Slow Endpoints (>500ms): 0
Endpoints with Failures: 0

============================================================
✅ EXCELLENT PERFORMANCE - All endpoints meet benchmarks
============================================================
```

## Troubleshooting

### "Server is not running"
- Start the server: `npm run dev`
- Check port 3001 is not in use
- Verify DATABASE_URL in .env

### "Connection refused"
- Ensure server is fully started
- Check firewall settings
- Verify API_URL environment variable

### "Database errors"
- Run migrations: `npm run prisma:migrate`
- Reset database: `npx prisma migrate reset`
- Check PostgreSQL is running

### Tests fail intermittently
- Increase timeout values in test files
- Check server resources (CPU, memory)
- Verify database connection pool settings

## Adding New Tests

To add new integration tests, edit `integration-test.ts`:

```typescript
async testNewFeature(): Promise<void> {
  await this.runTest('New Feature Test', async () => {
    const response = await this.client.get('/api/new-endpoint');
    
    if (response.status !== 200) {
      throw new Error(`Expected status 200, got ${response.status}`);
    }
    
    // Add more assertions
  });
}
```

Then add to `runAllTests()`:
```typescript
await this.testNewFeature();
```

## CI/CD Integration

These tests can be integrated into CI/CD pipelines:

```yaml
# Example GitHub Actions workflow
- name: Run Integration Tests
  run: |
    npm run test:health
    npm run test:integration
    npm run test:performance
```

## Related Documentation

- `TESTING_GUIDE.md` - Comprehensive testing guide
- `RUN_TESTS.md` - Test execution instructions
- `TASK_20_COMPLETION_SUMMARY.md` - Testing implementation summary
