# Testing Guide - Fitness & Nutrition Journal

## Overview
This document provides comprehensive testing instructions for the Fitness & Nutrition Journal application, covering integration tests, manual testing flows, browser compatibility, mobile testing, and performance verification.

## Table of Contents
1. [Automated Integration Tests](#automated-integration-tests)
2. [Manual Testing Checklist](#manual-testing-checklist)
3. [Browser Compatibility Testing](#browser-compatibility-testing)
4. [Mobile Device Testing](#mobile-device-testing)
5. [Performance Testing](#performance-testing)
6. [Requirements Verification](#requirements-verification)

---

## Automated Integration Tests

### Running Integration Tests

1. **Start the server:**
   ```bash
   cd server
   npm run dev
   ```

2. **Run integration tests:**
   ```bash
   cd server
   npx tsx src/tests/integration-test.ts
   ```

### What the Integration Tests Cover

- ✅ User registration with validation
- ✅ User login and JWT token generation
- ✅ Authenticated user retrieval
- ✅ Profile creation and updates
- ✅ BMI calculation
- ✅ Macro calculation
- ✅ Workout creation and retrieval
- ✅ Meal creation and retrieval
- ✅ Daily meal summary
- ✅ Meal suggestions
- ✅ Weight analytics
- ✅ Calorie analytics
- ✅ Workout analytics
- ✅ Authentication error handling
- ✅ Input validation error handling

---

## Manual Testing Checklist

### 1. Complete User Flow Test

#### Step 1: Registration
- [ ] Navigate to `/register`
- [ ] Enter a valid email address
- [ ] Enter a password (minimum 8 characters)
- [ ] Confirm password matches
- [ ] Click "Register"
- [ ] Verify successful registration and redirect to home/profile
- [ ] Verify JWT token is stored

**Expected Result:** User is registered and automatically logged in

#### Step 2: Login (Test with new session)
- [ ] Clear browser storage/cookies
- [ ] Navigate to `/login`
- [ ] Enter registered email
- [ ] Enter correct password
- [ ] Click "Login"
- [ ] Verify successful login and redirect

**Expected Result:** User is authenticated and redirected to dashboard

#### Step 3: Complete Profile
- [ ] Navigate to `/profile`
- [ ] Enter height (e.g., 175 cm)
- [ ] Enter current weight (e.g., 80 kg)
- [ ] Enter target weight (e.g., 75 kg)
- [ ] Enter age (e.g., 30)
- [ ] Select gender
- [ ] Select activity level
- [ ] Click "Save Profile"
- [ ] Verify BMI is calculated and displayed
- [ ] Verify BMI category is shown (underweight/normal/overweight/obese)
- [ ] Verify macro calculations are displayed (calories, protein, carbs, fats)

**Expected Result:** Profile is saved, BMI and macros are calculated automatically

#### Step 4: Add Workout
- [ ] Navigate to `/workouts`
- [ ] Click "Add Workout" button
- [ ] Select date (default to today)
- [ ] Enter exercise name (e.g., "Push-ups")
- [ ] Enter number of sets (e.g., 3)
- [ ] Enter number of reps (e.g., 15)
- [ ] Optionally enter weight
- [ ] Optionally enter duration
- [ ] Add notes if desired
- [ ] Click "Save"
- [ ] Verify workout appears in the list
- [ ] Verify workouts are sorted by date (newest first)

**Expected Result:** Workout is saved and displayed in the list

#### Step 5: Edit and Delete Workout
- [ ] Click "Edit" on a workout
- [ ] Modify any field (e.g., change sets to 4)
- [ ] Click "Save"
- [ ] Verify changes are reflected
- [ ] Click "Delete" on a workout
- [ ] Confirm deletion
- [ ] Verify workout is removed from list

**Expected Result:** Workout can be edited and deleted successfully

#### Step 6: Add Meal
- [ ] Navigate to `/meals`
- [ ] Click "Add Meal" button
- [ ] Select date (default to today)
- [ ] Enter meal name (e.g., "Oatmeal with Berries")
- [ ] Select meal type (breakfast/lunch/dinner/snack)
- [ ] Enter calories (e.g., 350)
- [ ] Enter protein (e.g., 12)
- [ ] Enter carbs (e.g., 55)
- [ ] Enter fats (e.g., 8)
- [ ] Add notes if desired
- [ ] Click "Save"
- [ ] Verify meal appears in the list
- [ ] Verify daily summary updates with totals

**Expected Result:** Meal is saved and daily summary shows updated totals

#### Step 7: View Meal Suggestions
- [ ] On meals page, click "Get Suggestions" or similar button
- [ ] Verify suggestions are displayed
- [ ] Verify at least 3 options per meal type (breakfast, lunch, dinner)
- [ ] Click on a suggestion to view details
- [ ] Click "Add to Journal" on a suggestion
- [ ] Verify meal form is pre-filled with suggestion data
- [ ] Save the meal
- [ ] Verify it appears in the meal list

**Expected Result:** Suggestions are shown and can be added to journal

#### Step 8: View Analytics
- [ ] Navigate to `/analytics`
- [ ] Verify weight chart is displayed (if profile has weight data)
- [ ] Verify calorie chart shows daily intake
- [ ] Verify workout statistics are displayed
- [ ] Change date range selector (e.g., last 7 days, 30 days)
- [ ] Verify charts update based on selected range
- [ ] If insufficient data, verify informative message is shown

**Expected Result:** Analytics page displays charts and statistics correctly

#### Step 9: Logout
- [ ] Click logout button in navigation
- [ ] Verify user is logged out
- [ ] Verify redirect to login page
- [ ] Try accessing protected route (e.g., `/profile`)
- [ ] Verify redirect to login page

**Expected Result:** User is logged out and cannot access protected routes

### 2. Validation Testing

#### Registration Validation
- [ ] Try registering with invalid email format
- [ ] Try registering with password < 8 characters
- [ ] Try registering with mismatched passwords
- [ ] Try registering with existing email
- [ ] Verify appropriate error messages for each case

#### Login Validation
- [ ] Try logging in with non-existent email
- [ ] Try logging in with wrong password
- [ ] Try logging in with empty fields
- [ ] Verify appropriate error messages

#### Profile Validation
- [ ] Try saving profile with negative height
- [ ] Try saving profile with negative weight
- [ ] Try saving profile with non-numeric values
- [ ] Verify validation messages appear

#### Workout Validation
- [ ] Try creating workout with empty exercise name
- [ ] Try creating workout with negative sets/reps
- [ ] Try creating workout with invalid date
- [ ] Verify validation messages

#### Meal Validation
- [ ] Try creating meal with empty name
- [ ] Try creating meal with negative calories
- [ ] Try creating meal with negative macros
- [ ] Verify validation messages

### 3. Error Handling Testing

#### Network Errors
- [ ] Disconnect internet
- [ ] Try performing any action
- [ ] Verify network status indicator appears
- [ ] Verify user-friendly error message
- [ ] Reconnect internet
- [ ] Verify network status indicator disappears

#### Server Errors
- [ ] Stop the server
- [ ] Try performing any action
- [ ] Verify appropriate error message
- [ ] Restart server
- [ ] Verify functionality resumes

#### Authentication Errors
- [ ] Manually clear JWT token from storage
- [ ] Try accessing protected route
- [ ] Verify redirect to login
- [ ] Verify error message about session expiration

---

## Browser Compatibility Testing

### Browsers to Test

1. **Google Chrome** (Latest version)
2. **Mozilla Firefox** (Latest version)
3. **Safari** (Latest version - macOS/iOS)
4. **Microsoft Edge** (Latest version)

### Testing Checklist for Each Browser

#### Visual Testing
- [ ] Layout renders correctly
- [ ] Fonts display properly
- [ ] Colors match design
- [ ] Icons and images load
- [ ] Responsive breakpoints work
- [ ] No horizontal scrolling on mobile view

#### Functionality Testing
- [ ] Forms submit correctly
- [ ] Buttons are clickable
- [ ] Navigation works
- [ ] Charts render (Recharts compatibility)
- [ ] Date pickers work
- [ ] Dropdowns function properly
- [ ] Modals/dialogs display correctly

#### Performance Testing
- [ ] Page load time < 3 seconds
- [ ] No console errors
- [ ] No console warnings (or acceptable warnings only)
- [ ] Smooth scrolling
- [ ] No layout shifts (CLS)

### Known Browser-Specific Issues to Check

**Safari:**
- [ ] Date input format compatibility
- [ ] Flexbox rendering
- [ ] localStorage access

**Firefox:**
- [ ] CSS Grid compatibility
- [ ] Form autofill behavior

**Edge:**
- [ ] Chromium-based features work
- [ ] Legacy Edge issues (if supporting older versions)

---

## Mobile Device Testing

### Devices to Test

1. **iOS Devices**
   - iPhone (latest model)
   - iPad

2. **Android Devices**
   - Samsung Galaxy (latest)
   - Google Pixel (latest)

### Mobile Testing Checklist

#### Responsive Design
- [ ] Layout adapts to screen size
- [ ] Text is readable without zooming
- [ ] Buttons are large enough to tap (min 44x44px)
- [ ] Forms are easy to fill on mobile
- [ ] Navigation menu works (hamburger menu)
- [ ] Charts are readable and interactive

#### Touch Interactions
- [ ] Tap targets are appropriately sized
- [ ] Swipe gestures work (if implemented)
- [ ] Pinch to zoom disabled on form inputs
- [ ] No accidental clicks on nearby elements

#### Mobile-Specific Features
- [ ] Virtual keyboard doesn't obscure inputs
- [ ] Keyboard type matches input (numeric for numbers)
- [ ] Autocomplete works appropriately
- [ ] Date picker uses native mobile picker

#### Performance on Mobile
- [ ] Page loads in < 5 seconds on 4G
- [ ] Smooth scrolling
- [ ] No janky animations
- [ ] Images are optimized for mobile

#### Orientation Testing
- [ ] Portrait mode works correctly
- [ ] Landscape mode works correctly
- [ ] Layout adjusts on orientation change

---

## Performance Testing

### Metrics to Measure

#### Core Web Vitals
- [ ] **LCP (Largest Contentful Paint):** < 2.5s
- [ ] **FID (First Input Delay):** < 100ms
- [ ] **CLS (Cumulative Layout Shift):** < 0.1

#### Additional Metrics
- [ ] **TTFB (Time to First Byte):** < 600ms
- [ ] **FCP (First Contentful Paint):** < 1.8s
- [ ] **TTI (Time to Interactive):** < 3.8s

### Tools to Use

1. **Chrome DevTools**
   - Lighthouse audit
   - Performance tab
   - Network tab

2. **WebPageTest**
   - https://www.webpagetest.org/

3. **Google PageSpeed Insights**
   - https://pagespeed.web.dev/

### Performance Testing Checklist

#### Client-Side Performance
- [ ] Run Lighthouse audit (aim for 90+ score)
- [ ] Check bundle size (< 200KB initial load)
- [ ] Verify code splitting is working
- [ ] Check for unused JavaScript
- [ ] Verify images are optimized
- [ ] Check for render-blocking resources

#### Server-Side Performance
- [ ] API response time < 200ms for simple queries
- [ ] API response time < 500ms for complex queries
- [ ] Database queries are optimized (check with Prisma logs)
- [ ] No N+1 query problems
- [ ] Proper indexing on database tables

#### Network Performance
- [ ] Enable compression (gzip/brotli)
- [ ] Verify caching headers
- [ ] Check for unnecessary requests
- [ ] Verify CDN usage (if applicable)

### Optimization Recommendations

If performance issues are found:

1. **Images:**
   - Use Next.js Image component
   - Implement lazy loading
   - Use WebP format

2. **JavaScript:**
   - Code split by route
   - Lazy load components
   - Remove unused dependencies

3. **CSS:**
   - Remove unused Tailwind classes (purge)
   - Minimize critical CSS

4. **API:**
   - Implement caching (Redis)
   - Add database indexes
   - Optimize queries

---

## Requirements Verification

### Requirement 1: Authentication ✅
- [x] 1.1: Registration form with email, password, confirm password
- [x] 1.2: Account creation with JWT token generation
- [x] 1.3: Login with valid credentials returns JWT
- [x] 1.4: Invalid credentials show error message
- [x] 1.5: Logout invalidates session

### Requirement 2: Profile Management ✅
- [x] 2.1: Profile form with height, current weight, target weight
- [x] 2.2: Validation for positive numbers
- [x] 2.3: Profile data stored in database
- [x] 2.4: Profile updates overwrite previous values
- [x] 2.5: Warning message for incomplete data

### Requirement 3: BMI & Macros Calculator ✅
- [x] 3.1: BMI calculated with formula: weight(kg) / (height(m))²
- [x] 3.2: BMI value and category displayed
- [x] 3.3: Macro calculation based on profile data
- [x] 3.4: Macros displayed in grams
- [x] 3.5: Auto-recalculation on profile changes

### Requirement 4: Workout Management ✅
- [x] 4.1: Workout form displayed
- [x] 4.2: Workout requires date, exercise, sets, reps
- [x] 4.3: Workout stored in database
- [x] 4.4: Workouts displayed in reverse chronological order
- [x] 4.5: Edit and delete functionality

### Requirement 5: Meal Management ✅
- [x] 5.1: Meal form displayed
- [x] 5.2: Meal requires date, name, type, calories, macros
- [x] 5.3: Meal stored in database
- [x] 5.4: Meals displayed in reverse chronological order
- [x] 5.5: Daily summary calculates totals

### Requirement 6: Meal Suggestions ✅
- [x] 6.1: Suggestions based on calculated macros
- [x] 6.2: At least 3 options per meal category
- [x] 6.3: Suggestion details displayed
- [x] 6.4: Add suggestion to journal with pre-filled data
- [x] 6.5: Filter by dietary restrictions (if defined)

### Requirement 7: Analytics & Progress ✅
- [x] 7.1: Weight progress chart
- [x] 7.2: Calorie intake chart
- [x] 7.3: Workout statistics
- [x] 7.4: Date range filter
- [x] 7.5: Informative message for insufficient data

### Requirement 8: Responsive Design & Accessibility ✅
- [x] 8.1: Mobile-optimized interface
- [x] 8.2: Tablet-adapted layout
- [x] 8.3: Desktop full-width utilization
- [x] 8.4: WCAG compliance (contrast, keyboard nav, ARIA labels)
- [x] 8.5: All interactive elements accessible

### Requirement 9: Validation & Error Handling ✅
- [x] 9.1: Field-specific error messages
- [x] 9.2: Form submission prevention for incomplete data
- [x] 9.3: User-friendly server error messages
- [x] 9.4: Network disconnection indicator
- [x] 9.5: Loading indicators for async operations

### Requirement 10: Data Security ✅
- [x] 10.1: Password hashing with bcrypt
- [x] 10.2: JWT validation for authenticated requests
- [x] 10.3: User-specific data retrieval only
- [x] 10.4: Authorization checks prevent unauthorized access
- [x] 10.5: HTTPS for data transmission (production)

---

## Test Results Template

Use this template to document your test results:

```
Test Date: [DATE]
Tester: [NAME]
Environment: [Development/Staging/Production]

### Integration Tests
- Status: [PASS/FAIL]
- Tests Passed: [X/Y]
- Notes: [Any issues found]

### Manual Testing
- Complete Flow: [PASS/FAIL]
- Validation: [PASS/FAIL]
- Error Handling: [PASS/FAIL]
- Notes: [Any issues found]

### Browser Compatibility
- Chrome: [PASS/FAIL]
- Firefox: [PASS/FAIL]
- Safari: [PASS/FAIL]
- Edge: [PASS/FAIL]
- Notes: [Any issues found]

### Mobile Testing
- iOS: [PASS/FAIL]
- Android: [PASS/FAIL]
- Notes: [Any issues found]

### Performance
- Lighthouse Score: [X/100]
- LCP: [Xs]
- FID: [Xms]
- CLS: [X]
- Notes: [Any issues found]

### Issues Found
1. [Issue description]
2. [Issue description]

### Recommendations
1. [Recommendation]
2. [Recommendation]
```

---

## Conclusion

This testing guide ensures comprehensive coverage of all application features, requirements, and quality standards. Follow this guide systematically to verify that the Fitness & Nutrition Journal application is production-ready.

For any issues found during testing, create detailed bug reports including:
- Steps to reproduce
- Expected behavior
- Actual behavior
- Screenshots/videos
- Browser/device information
- Console errors (if any)
