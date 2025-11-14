# How to Run Tests

## Prerequisites

1. **Database Setup**
   ```bash
   cd server
   npm run prisma:migrate
   npm run seed:demo  # Optional: Add demo data
   ```

2. **Start the Server**
   ```bash
   cd server
   npm run dev
   ```
   
   Wait for the message: "Server listening on http://localhost:3001"

3. **Start the Client** (in a separate terminal)
   ```bash
   cd client
   npm run dev
   ```
   
   Wait for the message: "Ready on http://localhost:3000"

---

## Running Tests

### 1. Integration Tests (Backend API)

**What it tests:** Complete user flow through the API endpoints

```bash
cd server
npm run test:integration
```

**Expected output:**
- ✅ All tests should pass
- Total duration should be < 10 seconds
- No errors in console

**What to check:**
- User registration works
- Login returns JWT token
- Profile CRUD operations work
- Workout CRUD operations work
- Meal CRUD operations work
- Analytics endpoints return data
- Error handling works correctly

---

### 2. Performance Tests (Backend API)

**What it tests:** API response times and performance benchmarks

```bash
cd server
npm run test:performance
```

**Expected output:**
- ✅ Most endpoints should respond in < 200ms
- ⚠️ Some complex queries may take 200-500ms
- ❌ No endpoint should take > 500ms

**What to check:**
- Average response time < 300ms
- No slow endpoints (> 500ms)
- 100% success rate for all endpoints

**If performance is poor:**
- Check database indexes
- Review Prisma query optimization
- Consider caching strategies

---

### 3. Manual Testing (Full Application)

Follow the comprehensive checklist in `TESTING_GUIDE.md`

**Key flows to test:**

1. **Registration → Login → Profile Setup**
   - Register new user
   - Login with credentials
   - Complete profile with height, weight, goals
   - Verify BMI and macro calculations

2. **Add Workout**
   - Navigate to /workouts
   - Add a new workout
   - Edit the workout
   - Delete the workout

3. **Add Meal**
   - Navigate to /meals
   - Add a new meal
   - View daily summary
   - Get meal suggestions
   - Add suggestion to journal

4. **View Analytics**
   - Navigate to /analytics
   - View weight chart
   - View calorie chart
   - View workout statistics
   - Change date range

5. **Error Handling**
   - Try invalid inputs
   - Test without internet connection
   - Test with expired token

---

### 4. Browser Compatibility Testing

Use the checklist in `BROWSER_COMPATIBILITY.md`

**Browsers to test:**
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

**For each browser:**
1. Open http://localhost:3000
2. Complete the full user flow
3. Check console for errors
4. Verify visual appearance
5. Test all interactive elements

---

### 5. Mobile Device Testing

**iOS Testing:**
1. Connect iPhone to same network as dev machine
2. Find your computer's IP address:
   ```bash
   # On Linux/Mac
   ifconfig | grep "inet "
   # On Windows
   ipconfig
   ```
3. On iPhone Safari, navigate to: `http://YOUR_IP:3000`
4. Test all features
5. Check responsive layout
6. Test touch interactions

**Android Testing:**
1. Connect Android device to same network
2. On Chrome, navigate to: `http://YOUR_IP:3000`
3. Test all features
4. Check responsive layout
5. Test touch interactions

---

### 6. Accessibility Testing

**Keyboard Navigation:**
1. Use Tab key to navigate through all interactive elements
2. Verify focus indicators are visible
3. Test form submission with Enter key
4. Verify no keyboard traps

**Screen Reader Testing:**
- **Mac:** VoiceOver (Cmd + F5)
- **Windows:** NVDA (free) or JAWS
- **Linux:** Orca

**What to verify:**
- All content is announced
- Form labels are read correctly
- Error messages are announced
- Navigation is logical

**Color Contrast:**
Use browser DevTools or online tools:
- https://webaim.org/resources/contrastchecker/
- Chrome DevTools > Lighthouse > Accessibility

---

### 7. Performance Testing (Client)

**Using Chrome DevTools:**

1. Open DevTools (F12)
2. Go to Lighthouse tab
3. Select:
   - ✅ Performance
   - ✅ Accessibility
   - ✅ Best Practices
   - ✅ SEO
4. Click "Analyze page load"

**Target Scores:**
- Performance: 90+
- Accessibility: 90+
- Best Practices: 90+
- SEO: 90+

**Core Web Vitals:**
- LCP (Largest Contentful Paint): < 2.5s
- FID (First Input Delay): < 100ms
- CLS (Cumulative Layout Shift): < 0.1

**If scores are low:**
- Check Network tab for slow requests
- Look for large bundle sizes
- Check for render-blocking resources
- Optimize images

---

## Requirements Verification

Use the checklist in `REQUIREMENTS_VERIFICATION.md` to systematically verify all 50 requirements.

**Process:**
1. Open `REQUIREMENTS_VERIFICATION.md`
2. Go through each requirement one by one
3. Test the functionality
4. Mark as Pass/Fail
5. Add notes for any issues
6. Document all findings

---

## Test Results Documentation

After completing all tests, document your results:

### Integration Tests
```
Date: [DATE]
Status: PASS/FAIL
Tests Passed: X/Y
Duration: Xms
Issues: [List any issues]
```

### Performance Tests
```
Date: [DATE]
Average Response Time: Xms
Slow Endpoints: [List any]
Issues: [List any issues]
```

### Manual Testing
```
Date: [DATE]
Complete Flow: PASS/FAIL
Browser Compatibility: PASS/FAIL
Mobile Testing: PASS/FAIL
Accessibility: PASS/FAIL
Issues: [List any issues]
```

### Requirements Verification
```
Date: [DATE]
Requirements Passed: X/50
Critical Issues: [List any]
Recommendations: [List any]
```

---

## Troubleshooting

### Server won't start
- Check if port 3001 is already in use
- Verify DATABASE_URL in .env
- Run `npm run prisma:generate`

### Client won't start
- Check if port 3000 is already in use
- Verify NEXT_PUBLIC_API_URL in .env.local
- Clear .next folder: `rm -rf .next`

### Tests fail with connection errors
- Ensure server is running on port 3001
- Check firewall settings
- Verify API_URL environment variable

### Database errors
- Run migrations: `npm run prisma:migrate`
- Reset database: `npx prisma migrate reset`
- Check PostgreSQL is running

### Performance issues
- Check database has proper indexes
- Review Prisma query logs
- Monitor server resources
- Check network latency

---

## Continuous Testing

For ongoing development:

1. **Before each commit:**
   - Run integration tests
   - Check for console errors
   - Verify no broken functionality

2. **Before each release:**
   - Run full test suite
   - Complete manual testing
   - Verify all requirements
   - Test on multiple browsers
   - Test on mobile devices

3. **Regular performance checks:**
   - Run performance tests weekly
   - Monitor Core Web Vitals
   - Check for regressions

---

## Next Steps After Testing

Once all tests pass:

1. ✅ Document any issues found
2. ✅ Fix critical bugs
3. ✅ Optimize performance bottlenecks
4. ✅ Update documentation
5. ✅ Prepare for deployment

See `SETUP.md` for deployment instructions.
