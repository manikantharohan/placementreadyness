# Company Intel & Round Mapping Verification Guide

## ✅ Implementation Confirmation

All features have been implemented:

1. ✅ **Company Intel Block** - Shows company info, industry, size, and hiring focus
2. ✅ **Round Mapping Engine** - Generates dynamic rounds based on company size and skills
3. ✅ **"Why this round matters"** - Explanations under each round
4. ✅ **Persistence** - Company intel saved in history entries
5. ✅ **Demo Mode Note** - Disclaimer shown on company intel card

## 🧪 Testing Steps

### Step 1: Test Company Intel Block

**Test Case 1: Enterprise Company**
1. Navigate to `/dashboard/analyze`
2. Enter company: "Amazon"
3. Enter role: "Software Engineer"
4. Paste JD with DSA and React skills
5. Click "Analyze"
6. Verify Company Intel block appears with:
   - Company name: Amazon
   - Industry: Technology Services (or inferred)
   - Size: Enterprise (2000+ employees)
   - Hiring Focus: Enterprise-style list (structured DSA, system design, etc.)

**Test Case 2: Startup Company**
1. Enter company: "TechStartup" (unknown company)
2. Enter role: "Frontend Developer"
3. Paste JD with React skills
4. Click "Analyze"
5. Verify Company Intel shows:
   - Size: Startup (<200 employees)
   - Hiring Focus: Startup-style (practical problem-solving, stack depth)

**Test Case 3: No Company**
1. Leave company field empty
2. Analyze JD
3. Verify Company Intel block does NOT appear
4. Verify Round Mapping does NOT appear

### Step 2: Test Round Mapping

**Test Case 1: Enterprise + DSA**
- Company: "Microsoft"
- Skills: DSA, OOP, System Design
- Expected Rounds:
  1. Online Test (DSA + Aptitude)
  2. Technical Round 1 (DSA + Core CS)
  3. Technical Round 2 (System Design + Projects)
  4. Managerial/HR Round

**Test Case 2: Enterprise + Web Stack**
- Company: "Google"
- Skills: React, Node.js, JavaScript
- Expected Rounds:
  1. Online Test
  2. Technical Round 1 (DSA + Core CS)
  3. Technical Round 2 (Projects + Stack Deep Dive)
  4. Managerial/HR Round

**Test Case 3: Startup + React**
- Company: "StartupXYZ"
- Skills: React, Node.js
- Expected Rounds:
  1. Practical Coding Round
  2. System Discussion (Architecture + Stack depth)
  3. Culture Fit

**Test Case 4: Mid-size Company**
- Company: "TechCorp Inc"
- Skills: JavaScript, SQL
- Expected Rounds:
  1. Technical Screening
  2. Technical Deep Dive
  3. Culture Fit/Final

### Step 3: Test "Why This Round Matters"

1. Analyze JD with company name
2. Scroll to "Expected Interview Rounds" section
3. Verify each round has:
   - Round number badge
   - Round name
   - Description
   - Focus area tag
   - "Why this round matters" explanation box
4. Verify explanations are specific and helpful

### Step 4: Test Persistence

1. Analyze JD with company "Amazon"
2. Verify Company Intel and Round Mapping appear
3. Navigate to `/dashboard/history`
4. Click on the entry
5. Verify Company Intel and Round Mapping still appear
6. Refresh page (F5)
7. Verify data persists

### Step 5: Test Industry Detection

**Test Cases:**
- "Bank of America" → Should detect Financial Services
- "Walmart" → Should detect E-commerce
- "Johnson & Johnson" → Should detect Healthcare
- "Unknown Company" → Should default to Technology Services

### Step 6: Test Round Mapping Logic

**Enterprise Companies:**
- Amazon, Microsoft, Google, Infosys, TCS, Wipro, Cognizant
- Should show 4 rounds (Online Test, Tech 1, Tech 2, HR)

**Startup Companies:**
- Any unknown company
- Should show 3 rounds (Practical Coding, System Discussion, Culture Fit)

**Mid-size Companies:**
- Companies with "Inc", "Corp", "Corporation", "Ltd"
- Should show 3 rounds (Technical Screening, Deep Dive, Culture Fit)

## 🔍 Verification Checklist

- [ ] Company Intel block appears when company name provided
- [ ] Company Intel block does NOT appear when company empty
- [ ] Industry is detected or defaults to "Technology Services"
- [ ] Size category is correct (Enterprise/Mid-size/Startup)
- [ ] Hiring focus matches company size
- [ ] Round Mapping appears when company provided
- [ ] Round count matches company size (4 for Enterprise, 3 for others)
- [ ] Round names and descriptions are appropriate
- [ ] "Why this round matters" appears for each round
- [ ] Focus areas are shown for each round
- [ ] Timeline visualization works (vertical line with numbered badges)
- [ ] Demo mode note appears on Company Intel card
- [ ] Company Intel persists in history
- [ ] Round Mapping persists in history
- [ ] Export TXT includes Company Intel and Round Mapping

## 📝 Sample Test Scenarios

### Scenario 1: Enterprise Full Stack Developer

**Input:**
- Company: "Amazon"
- Role: "Software Development Engineer"
- JD: "Looking for SDE with React, Node.js, DSA, and system design experience. Must have strong OOP and database knowledge."

**Expected Output:**
- Company Intel:
  - Company: Amazon
  - Industry: Technology Services
  - Size: Enterprise (2000+)
  - Hiring Focus: Enterprise-style (structured DSA, system design, etc.)
- Round Mapping:
  1. Online Test (DSA + Aptitude)
  2. Technical Round 1 (DSA + Core CS)
  3. Technical Round 2 (System Design + Projects)
  4. Managerial/HR Round

### Scenario 2: Startup Frontend Developer

**Input:**
- Company: "FastTrack"
- Role: "Frontend Engineer"
- JD: "React developer needed. Strong JavaScript and TypeScript skills required."

**Expected Output:**
- Company Intel:
  - Company: FastTrack
  - Industry: Technology Services
  - Size: Startup (<200)
  - Hiring Focus: Startup-style (practical problem-solving, stack depth)
- Round Mapping:
  1. Practical Coding Round
  2. System Discussion (Architecture + Stack depth)
  3. Culture Fit

### Scenario 3: Mid-size Backend Developer

**Input:**
- Company: "DataCorp Inc"
- Role: "Backend Developer"
- JD: "Backend engineer with Node.js, Express, PostgreSQL experience needed."

**Expected Output:**
- Company Intel:
  - Company: DataCorp Inc
  - Industry: Technology Services
  - Size: Mid-size (200-2000)
  - Hiring Focus: Mid-size style (balanced technical and cultural)
- Round Mapping:
  1. Technical Screening
  2. Technical Deep Dive
  3. Culture Fit/Final

## ✅ Success Criteria

All features work correctly:
- ✅ Company Intel renders when company provided
- ✅ Round Mapping changes based on company size
- ✅ Round Mapping adapts to detected skills
- ✅ "Why this round matters" provides helpful context
- ✅ All data persists in localStorage
- ✅ Export includes Company Intel and Round Mapping
- ✅ Premium design maintained
- ✅ Demo mode disclaimer shown
- ✅ No console errors

## 🚀 Quick Verification

1. Run `npm run dev`
2. Analyze JD with company "Microsoft" and DSA skills
3. Verify Enterprise rounds appear (4 rounds)
4. Analyze JD with unknown company "MyStartup" and React skills
5. Verify Startup rounds appear (3 rounds)
6. Check history - verify both entries retain Company Intel
7. Export TXT - verify Company Intel and Round Mapping included

All features work offline with heuristic-based company intel generation!
