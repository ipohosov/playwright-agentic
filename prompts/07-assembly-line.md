# Lesson 09 — Assembly line

## Run
```
/assembly-line RQ-795 RQ-796
```

## What should happen
1. `requirements-planner` → `specs/RQ-795.plan.md`, `specs/RQ-796.plan.md`
2. `pom-test-generator` → `src/pages/AddBookPage.ts` (new, tag on line 1), `addBookPage` fixture, `tests/books/*.test.ts`
3. (if red) `guarded-healer` → report, no edits
4. `five-star-reviewer` → ★ table
5. confirmation → `requirements-sync` → new TC-29x linked to RQ-795/796, + test runs

## Manual check after the assembly line
```bash
npm run gates
npm run audit:ai          # list of everything AI touched
grep -rn "Created By AI" src tests | wc -l
node -e "const d=require('./requirements/db.json');console.log(d.requirements.filter(r=>['RQ-795','RQ-796'].includes(r.id)).map(r=>r.id+': '+r.testCaseIds))"
```
