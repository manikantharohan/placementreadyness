# Data Model & Validation Verification Guide

## ✅ Implementation Confirmation

All hardening features have been implemented:

1. ✅ **Input Validation** - JD required, warning for <200 chars
2. ✅ **Standardized Schema** - Consistent data structure across all entries
3. ✅ **Default Skills** - "other" category populated when no skills detected
4. ✅ **Score Stability** - baseScore vs finalScore separation
5. ✅ **History Robustness** - Corrupted entry handling with user-friendly messages

## 🧪 Testing Steps

### Step 1: Test Input Validation

**Test Case 1: Empty JD**
1. Navigate to `/dashboard/analyze`
2. Leave JD textarea empty
3. Try to click "Analyze"
4. Verify button is disabled
5. Verify alert shows if somehow triggered

**Test Case 2: Short JD (<200 chars)**
1. Enter JD: "Looking for React developer"
2. Verify warning appears: "This JD is too short to analyze deeply..."
3. Verify textarea has orange border
4. Verify warning disappears when JD >= 200 chars

**Test Case 3: Valid JD**
1. Enter JD with 200+ characters
2. Verify no warning
3. Verify can analyze successfully

### Step 2: Test Standardized Schema

**Test Case 1: New Analysis**
1. Analyze a JD with company and role
2. Check localStorage entry structure
3. Verify all required fields exist:
   - id, createdAt, updatedAt
   - company, role, jdText
   - extractedSkills (with all 7 categories)
   - roundMapping, checklist, plan7Days
   - questions, baseScore, finalScore
   - skillConfidenceMap

**Test Case 2: Schema Consistency**
1. Analyze multiple JDs
2. Verify all entries have same structure
3. Verify arrays are always arrays (never null/undefined)
4. Verify numbers are always numbers

### Step 3: Test Default Skills (No Skills Detected)

**Test Case 1: Minimal JD**
1. Analyze JD: "Looking for a developer"
2. Verify extractedSkills.other contains:
   - Communication
   - Problem solving
   - Basic coding
   - Projects
3. Verify checklist and plan adapt accordingly
4. Verify questions are general (not skill-specific)

**Test Case 2: Empty JD (edge case)**
1. Analyze JD with only whitespace
2. Verify default skills populate
3. Verify no errors occur

### Step 4: Test Score Stability

**Test Case 1: Base Score Immutability**
1. Analyze JD → Note baseScore
2. Toggle skills → Verify baseScore unchanged
3. Refresh page → Verify baseScore same
4. Navigate away and back → Verify baseScore same

**Test Case 2: Final Score Updates**
1. Analyze JD → Note initial finalScore (should = baseScore)
2. Mark 3 skills as "I know"
3. Verify finalScore = baseScore + 6
4. Mark 1 back to "Practice"
5. Verify finalScore = baseScore + 4
6. Refresh → Verify finalScore persists

**Test Case 3: UpdatedAt Timestamp**
1. Analyze JD → Note createdAt
2. Toggle skills → Verify updatedAt changes
3. Verify updatedAt > createdAt

### Step 5: Test History Robustness

**Test Case 1: Corrupted Entry Detection**
1. Manually corrupt localStorage:
   ```javascript
   localStorage.setItem('placement_readiness_history', '[{"id":"123","invalid":true}]')
   ```
2. Navigate to `/dashboard/history`
3. Verify corrupted entry is skipped
4. Verify warning appears: "One saved entry couldn't be loaded..."
5. Verify valid entries still display

**Test Case 2: Completely Corrupted Storage**
1. Manually corrupt localStorage:
   ```javascript
   localStorage.setItem('placement_readiness_history', 'invalid json')
   ```
2. Navigate to `/dashboard/history`
3. Verify storage is cleared
4. Verify no errors crash the app
5. Verify can create new analysis

**Test Case 3: Missing Fields**
1. Manually create entry with missing fields:
   ```javascript
   const history = JSON.parse(localStorage.getItem('placement_readiness_history'))
   history.push({id: 'test', createdAt: new Date().toISOString()})
   localStorage.setItem('placement_readiness_history', JSON.stringify(history))
   ```
2. Navigate to `/dashboard/history`
3. Verify entry is standardized with defaults
4. Verify no errors occur

**Test Case 4: Type Mismatches**
1. Create entry with wrong types:
   ```javascript
   const history = JSON.parse(localStorage.getItem('placement_readiness_history'))
   history.push({
     id: 123, // Should be string
     baseScore: 'invalid', // Should be number
     questions: 'not array' // Should be array
   })
   ```
2. Verify entry is corrected or skipped
3. Verify app continues to work

## 🔍 Verification Checklist

- [ ] JD textarea is required
- [ ] Warning appears for JD < 200 chars
- [ ] Warning disappears for JD >= 200 chars
- [ ] All new entries have standardized schema
- [ ] All required fields present in every entry
- [ ] Default skills populate when no skills detected
- [ ] baseScore never changes after initial analysis
- [ ] finalScore updates based on skillConfidenceMap
- [ ] updatedAt changes when finalScore changes
- [ ] Corrupted entries are skipped gracefully
- [ ] Warning message appears for corrupted entries
- [ ] Valid entries still load correctly
- [ ] App doesn't crash on corrupted data
- [ ] Schema conversion works for old entries

## 📝 Sample Test Scenarios

### Scenario 1: Complete Flow with Validation

1. Navigate to `/dashboard/analyze`
2. Enter company: "Google"
3. Enter role: "Software Engineer"
4. Enter short JD (<200 chars) → Verify warning
5. Paste full JD (500+ chars) → Warning disappears
6. Click "Analyze"
7. Verify analysis succeeds
8. Check localStorage → Verify standardized schema
9. Toggle skills → Verify score updates
10. Refresh → Verify all data persists

### Scenario 2: Edge Case - No Skills

1. Analyze JD: "Looking for a developer"
2. Verify extractedSkills.other has 4 default skills
3. Verify checklist adapts to general skills
4. Verify plan focuses on basics
5. Verify questions are general

### Scenario 3: Score Stability

1. Analyze JD → baseScore = 60
2. Mark 5 skills as "I know" → finalScore = 70
3. Refresh → baseScore still 60, finalScore still 70
4. Mark 2 as "Practice" → finalScore = 66
5. Navigate to History → Click entry
6. Verify scores match

### Scenario 4: Corrupted Data Recovery

1. Create valid analysis
2. Manually corrupt one entry in localStorage
3. Navigate to History
4. Verify warning appears
5. Verify valid entry still displays
6. Verify can create new analysis
7. Verify corrupted entry is cleaned up

## ✅ Success Criteria

All features work correctly:
- ✅ Input validation prevents invalid submissions
- ✅ Warning provides helpful guidance
- ✅ Schema is consistent across all entries
- ✅ Default skills populate appropriately
- ✅ Score stability rules enforced
- ✅ Corrupted data handled gracefully
- ✅ User-friendly error messages
- ✅ No data loss for valid entries
- ✅ App remains stable with edge cases

## 🚀 Quick Verification

1. Run `npm run dev`
2. Test short JD → Verify warning
3. Test full JD → Verify no warning
4. Analyze → Check localStorage schema
5. Toggle skills → Verify score updates
6. Corrupt localStorage → Verify graceful handling
7. Verify all features still work

All data model hardening is complete and ready for testing!
