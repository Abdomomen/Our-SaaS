# 📚 EduSaaS — Egyptian High School Courses Platform

### Architecture & Engineering Reference Document

> Last Updated: August 14, 2026 | Author: Backend Lead

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [System Architecture](#2-system-architecture)
3. [Folder Structure](#3-folder-structure)
4. [Data Models (ERD)](#4-data-models-erd)
5. [API Design & Contracts](#5-api-design--contracts)
6. [Authentication & Security Flow](#6-authentication--security-flow)
7. [Multi-Tenancy Strategy](#7-multi-tenancy-strategy)
8. [Video Delivery Strategy](#8-video-delivery-strategy)
9. [Payment Flow](#9-payment-flow)
10. [Backend Task Roadmap](#10-backend-task-roadmap)
11. [Frontend Task Roadmap](#11-frontend-task-roadmap)
12. [Environment Variables](#12-environment-variables)
13. [Key Engineering Decisions](#13-key-engineering-decisions)

---

## 1. Project Overview

A **multi-tenant SaaS platform** that allows Egyptian high school teachers to create and sell courses to students in grades 1–3. The platform handles:

- Secure video delivery (no URL leaking)
- Exam & quiz engine with auto-correction
- Subscription/payment management
- Per-teacher isolated data (multi-tenancy)
- Admin oversight panel

**Target Market:** Egyptian high school teachers & students (Grades 10, 11, 12)
**Stack:** Node.js + Express 5 + MongoDB + Next.js (SSR)

---

## 2. System Architecture

### 2.1 High-Level Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT (Next.js SSR)                    │
│                                                                  │
│   /[slug]              /[slug]/courses      /[slug]/exam/:id    │
│   Teacher Landing  →   Course Catalog   →   Exam Player        │
│                                                                  │
│   /dashboard           /admin                                    │
│   Teacher Dashboard →  Admin Panel                              │
└──────────────────────────────┬──────────────────────────────────┘
                               │  HTTPS (REST + JSON)
                               │  HttpOnly Cookies (Auth)
┌──────────────────────────────▼──────────────────────────────────┐
│                      EXPRESS 5 SERVER                           │
│                                                                  │
│  ┌─────────────┐  ┌──────────────┐  ┌────────────────────────┐ │
│  │  Middlewares │  │   Routes     │  │      Controllers       │ │
│  │             │  │              │  │                        │ │
│  │ - CORS      │  │ /auth        │  │ - authController       │ │
│  │ - RateLimit │  │ /users       │  │ - courseController     │ │
│  │ - CookiePrs │  │ /courses     │  │ - lessonController     │ │
│  │ - verifyJwt │  │ /lessons     │  │ - examController       │ │
│  │ - tenant    │  │ /exams       │  │ - paymentController    │ │
│  │ - globalErr │  │ /payments    │  │ - adminController      │ │
│  └─────────────┘  │ /admin       │  └────────────────────────┘ │
│                   └──────────────┘                              │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                      Services Layer                       │  │
│  │  authService | courseService | examService | videoService │  │
│  └──────────────────────────────────────────────────────────┘  │
└───────────┬────────────────────────────┬────────────────────────┘
            │                            │
┌───────────▼────────┐      ┌────────────▼───────────────────────┐
│   MongoDB Atlas     │      │         External Services          │
│                    │      │                                    │
│  Users             │      │  ┌────────────┐ ┌───────────────┐ │
│  Courses           │      │  │ Bunny.net  │ │   VdoCipher   │ │
│  Lessons           │      │  │ (Video CDN)│ │   (DRM)       │ │
│  Exams             │      │  └────────────┘ └───────────────┘ │
│  Questions         │      │  ┌────────────┐ ┌───────────────┐ │
│  Subscriptions     │      │  │  Paymob    │ │  Cloudinary   │ │
│  Payments          │      │  │ (Payments) │ │  (Images)     │ │
│  RefreshTokens     │      │  └────────────┘ └───────────────┘ │
│  ExamResults       │      │  ┌────────────┐                   │
└────────────────────┘      │  │  Resend    │                   │
                            │  │  (Email)   │                   │
                            │  └────────────┘                   │
                            └────────────────────────────────────┘
```

### 2.2 Request Lifecycle

```
Client Request
     │
     ▼
[1] CORS Check ──────────────────────── ❌ Blocked if origin not whitelisted
     │
     ▼
[2] Rate Limiter ────────────────────── ❌ 429 if limit exceeded
     │
     ▼
[3] Body Parser / Cookie Parser
     │
     ▼
[4] Route Matching
     │
     ▼
[5] verifyJwt(roles) ────────────────── ❌ 401 if no/invalid token
     │                                  ❌ 403 if wrong role
     ▼
[6] resolveTenant() ─────────────────── ❌ 404 if teacher slug not found
     │
     ▼
[7] Zod Validation ──────────────────── ❌ 400 if input invalid
     │
     ▼
[8] asyncWrapper → Controller
     │
     ▼
[9] Service Layer (Business Logic)
     │
     ▼
[10] MongoDB Query
     │
     ▼
[11] Structured JSON Response ──────── ✅ { success, data, message }
     │
     ▼ (on any error)
[12] globalError Handler ──────────── ✅ Normalized error response
```

---

## 3. Folder Structure

```
server/
├── index.js                    # App entry point, middleware setup
├── db/
│   └── connectDB.js            # MongoDB singleton connection
│
├── models/                     # Mongoose schemas
│   ├── user.model.js
│   ├── course.model.js
│   ├── lesson.model.js
│   ├── exam.model.js
│   ├── question.model.js
│   ├── subscription.model.js   # ← replaces embedded array in User
│   ├── examResult.model.js     # ← replaces embedded array in User
│   ├── payment.model.js
│   └── refreshToken.model.js   # ← for token revocation
│
├── routes/
│   ├── auth.route.js
│   ├── user.route.js
│   ├── course.route.js
│   ├── lesson.route.js
│   ├── exam.route.js
│   ├── payment.route.js
│   └── admin.route.js
│
├── controllers/
│   ├── auth.controller.js
│   ├── user.controller.js
│   ├── course.controller.js
│   ├── lesson.controller.js
│   ├── exam.controller.js
│   ├── payment.controller.js
│   └── admin.controller.js
│
├── services/                   # Business logic (no req/res here)
│   ├── auth.services.js
│   ├── user.services.js
│   ├── course.services.js
│   ├── lesson.services.js
│   ├── exam.services.js
│   ├── video.services.js       # Bunny/VdoCipher signed URL generation
│   └── payment.services.js
│
├── middlewares/
│   ├── errors.js               # AppError, asyncWrapper, globalError ✅
│   ├── rateLimit.js            # authLimiter, generalLimiter         ✅
│   ├── verifyjwt.js            # Role-based auth guard               ✅
│   └── tenant.js               # Resolve teacher from slug/subdomain
│
├── validations/                # Zod schemas
│   ├── auth.validation.js
│   ├── course.validation.js
│   ├── exam.validation.js
│   └── payment.validation.js
│
└── utils/
    ├── jwt.js                  # generateToken, verifyToken, refresh  ✅
    ├── response.js             # sendSuccess(), sendError() helpers
    ├── email.js                # Resend.com email sender
    └── cloudinary.js           # Image upload/delete
```

---

## 4. Data Models (ERD)

### 4.1 Relationships Map

```
User (teacher)
  │
  ├──< Course (teacherId)
  │       │
  │       ├──< Lesson (courseId)        → video on Bunny/VdoCipher
  │       │
  │       └──< Exam (courseId)
  │               │
  │               └──< Question (examId)
  │
  └──< Subscription (teacherId, studentId, courseId)

User (student)
  │
  ├──< Subscription (studentId)         → enrolled courses
  ├──< ExamResult (studentId, examId)   → exam attempts
  └──< Payment (studentId)             → purchase history

RefreshToken (userId)                   → for token revocation
```

### 4.2 User Schema

```js
{
  name:         String   required
  email:        String   required | unique | lowercase
  password:     String   required | select: false
  role:         String   enum: ["student", "teacher", "admin"]  default: "student"

  // Profile
  phone:        String   required               // was "userNumber" — renamed
  parentPhone:  String   required if student    // parental contact
  government:   String   enum: [27 Egyptian governorates]
  grade:        Number   enum: [1, 2, 3]        // was String — fixed to Number
  avatar:       String   optional               // Cloudinary URL

  // Teacher-specific
  slug:         String   unique | sparse        // "ahmed-ali" → platform.com/ahmed-ali
  subject:      String   optional               // "Math", "Physics", etc.
  bio:          String   optional

  // Status
  isVerified:   Boolean  default: false
  isBlocked:    Boolean  default: false

  // ❌ REMOVED: exams[], subscriptions[], payments[] embedded arrays
  //    These are now separate collections (see ExamResult, Subscription, Payment)

  timestamps:   true
}
```

### 4.3 Course Schema

```js
{
  teacherId:    ObjectId  ref: "User"   required
  title:        String    required | trim
  description:  String    required
  subject:      String    enum: ["Math","Arabic","Physics","Chemistry",
                                 "Biology","English","History","Geography","Other"]
  grade:        Number    enum: [1, 2, 3]   required
  thumbnail:    String    Cloudinary URL
  price:        Number    required | min: 0
  currency:     String    default: "EGP"

  isPublished:  Boolean   default: false
  isFree:       Boolean   default: false

  videoProvider: String   enum: ["bunny", "vdocipher"]   default: "bunny"

  // Denormalized for listing performance
  lessonCount:  Number    default: 0
  totalDuration: Number   in minutes
  enrolledCount: Number   default: 0

  timestamps:   true
}
```

### 4.4 Lesson Schema

```js
{
  courseId:     ObjectId  ref: "Course"  required
  teacherId:    ObjectId  ref: "User"    required   // for quick auth checks

  title:        String    required | trim
  order:        Number    required | min: 1          // lesson sequence
  duration:     Number    in seconds
  type:         String    enum: ["video", "pdf"]    default: "video"
  isFree:       Boolean   default: false             // preview lesson

  // Video — NEVER exposed to client directly
  videoUrl:     String    select: false              // raw URL on Bunny/VdoCipher
  videoId:      String    select: false              // Bunny/VdoCipher asset ID

  timestamps:   true
}
```

### 4.5 Exam Schema

```js
{
  courseId:     ObjectId  ref: "Course"  required
  teacherId:    ObjectId  ref: "User"    required

  title:        String    required | trim
  description:  String    required
  duration:     Number    required  // in minutes
  totalMarks:   Number    required
  passMarks:    Number    required
  negativeMarks: Number   default: 0

  isPublished:  Boolean   default: false
  allowedAttempts: Number default: 1

  // questions populated via Question collection
  timestamps:   true
}
```

### 4.6 Question Schema

```js
{
  examId:       ObjectId  ref: "Exam"    required
  teacherId:    ObjectId  ref: "User"    required

  text:         String    required        // question body
  image:        String    optional        // Cloudinary URL for image questions
  type:         String    enum: ["mcq", "true-false"]   default: "mcq"

  options: [{
    text:       String    required
    isCorrect:  Boolean   required | select: false    // hidden from students
  }]

  marks:        Number    required | min: 1
  order:        Number    required

  timestamps:   true
}
```

### 4.7 Subscription Schema (replaces User.subscriptions[])

```js
{
  studentId:    ObjectId  ref: "User"    required
  courseId:     ObjectId  ref: "Course"  required
  teacherId:    ObjectId  ref: "User"    required  // for tenant scoping
  paymentId:    ObjectId  ref: "Payment" required

  progress:     Number    min: 0 | max: 100  default: 0

  watchedLessons: [ObjectId]  ref: "Lesson"  // track which lessons done

  enrolledAt:   Date      default: Date.now
  expiresAt:    Date      optional  // if subscriptions expire

  timestamps:   true

  // Compound index to prevent duplicate subscriptions
  index: { studentId: 1, courseId: 1 }  unique: true
}
```

### 4.8 ExamResult Schema (replaces User.exams[])

```js
{
  studentId:    ObjectId  ref: "User"    required
  examId:       ObjectId  ref: "Exam"    required
  teacherId:    ObjectId  ref: "User"    required

  score:        Number    required | min: 0
  timeTaken:    Number    required  // in seconds
  passed:       Boolean   required
  attemptNumber: Number   default: 1

  // Snapshot of answers for review
  answers: [{
    questionId: ObjectId
    selectedOption: Number
    isCorrect:  Boolean
  }]

  submittedAt:  Date      default: Date.now
  timestamps:   true
}
```

### 4.9 RefreshToken Schema

```js
{
  userId:       ObjectId  ref: "User"   required
  token:        String    required | unique
  userAgent:    String    // browser/device info
  isRevoked:    Boolean   default: false
  expiresAt:    Date      required

  timestamps:   true
}
// TTL index: auto-delete expired tokens after 7 days
index: { expiresAt: 1 }  expireAfterSeconds: 0
```

---

## 5. API Design & Contracts

### Response Shape (always consistent)

```js
// ✅ Success
{ success: true, message: "...", data: { ... }, meta: { page, limit, total } }

// ❌ Error
{ success: false, status: "fail" | "error", message: "..." }
```

### Base URL

```
/api/v1/...
```

### 5.1 Auth Routes `/api/v1/auth`

```
POST   /register          → Create student account + send verify email
POST   /login             → Validate creds → set access + refresh cookies
POST   /logout            → Revoke refresh token → clear cookies
POST   /refresh           → Rotate access token using refresh token
GET    /verify/:token     → Verify email address
POST   /forgot-password   → Send reset email
POST   /reset-password    → Set new password from reset token
GET    /me                → Get current user (protected)
```

### 5.2 Course Routes `/api/v1/courses`

```
GET    /                  → List published courses [paginated, filtered by grade/subject]
GET    /:id               → Get course detail + lesson list (titles only, no URLs)
POST   /                  → Create course          [teacher]
PUT    /:id               → Update course          [teacher, owner]
DELETE /:id               → Delete course          [teacher, owner]
PATCH  /:id/publish       → Publish/unpublish      [teacher, owner]
GET    /:id/students      → List enrolled students [teacher, owner]
```

### 5.3 Lesson Routes `/api/v1/lessons`

```
GET    /course/:courseId         → List lessons for a course (auth-gated if paid)
POST   /course/:courseId         → Create lesson           [teacher]
PUT    /:id                      → Update lesson           [teacher, owner]
DELETE /:id                      → Delete lesson           [teacher, owner]
GET    /:id/stream               → Get signed video URL    [student, subscribed]
                                   ← Returns { signedUrl, expiresAt } NOT the raw URL
PATCH  /:id/progress             → Mark lesson as watched  [student]
```

### 5.4 Exam Routes `/api/v1/exams`

```
GET    /course/:courseId         → List exams for a course [student, subscribed]
POST   /course/:courseId         → Create exam             [teacher]
PUT    /:id                      → Update exam             [teacher, owner]
DELETE /:id                      → Delete exam             [teacher, owner]
GET    /:id/attempt              → Get exam questions (no answers) [student]
POST   /:id/submit               → Submit answers → auto-correct → return result
GET    /:id/results              → Get all student results  [teacher]
GET    /:id/my-result            → Get my result            [student]
```

### 5.5 Payment Routes `/api/v1/payments`

```
POST   /checkout/:courseId       → Create Paymob payment intent
POST   /webhook                  → Paymob webhook → confirm subscription
GET    /my-history               → Student payment history
GET    /teacher-earnings         → Teacher revenue summary [teacher]
```

### 5.6 Admin Routes `/api/v1/admin`

```
GET    /users                    → List all users [paginated]
PATCH  /users/:id/block          → Block/unblock user
GET    /teachers                 → List all teachers
PATCH  /teachers/:id/approve     → Approve teacher account
GET    /courses                  → List all courses across platform
GET    /stats                    → Platform-wide analytics
```

---

## 6. Authentication & Security Flow

### 6.1 Access + Refresh Token Strategy

```
LOGIN:
──────
Client sends { email, password }
    │
    ▼
Server validates → creates:
  access_token  (JWT, 1h,  payload: { id, role })
  refresh_token (JWT, 7d,  payload: { id, tokenId })
    │
    ▼
Stores refresh_token in RefreshToken collection
Sets TWO HttpOnly cookies:
  access_token  → httpOnly, secure, sameSite: "strict", maxAge: 1h
  refresh_token → httpOnly, secure, sameSite: "strict", maxAge: 7d, path: "/api/v1/auth/refresh"
                                                                   ↑ scoped to refresh endpoint only


TOKEN REFRESH:
──────────────
Access token expires
    │
    ▼
Client hits GET /api/v1/auth/refresh (cookie is sent automatically)
    │
    ▼
Server validates refresh_token:
  - Is it in RefreshToken collection?
  - Is isRevoked = false?
  - Is expiresAt in the future?
    │
    ▼
Issues new access_token → sets cookie
Rotates refresh_token   → old one marked isRevoked: true, new one created


LOGOUT:
───────
Server marks refresh_token as isRevoked: true
Clears both cookies
```

### 6.2 Security Layers

```
Layer 1 → CORS         : Only allow CLIENT_URL origin + credentials: true
Layer 2 → Rate Limit   : 10 req/15min on auth | 100 req/15min general
Layer 3 → HttpOnly     : Cookies can't be read by JS (XSS protection)
Layer 4 → Bcrypt       : saltRounds: 12 (production-safe cost factor)
Layer 5 → Zod          : All inputs validated before reaching DB
Layer 6 → verifyJwt    : Role-based guard on every protected route
Layer 7 → Tenant scope : Every DB query scoped to teacherId
Layer 8 → select:false : password, videoUrl, isCorrect never returned
Layer 9 → Helmet.js    : Security headers (add this — not yet installed)
```

### 6.3 Password Reset Flow

```
POST /forgot-password { email }
  → Generate crypto.randomBytes(32) token
  → Hash it → store in User.resetToken + User.resetTokenExpiry
  → Send email with link: platform.com/reset-password?token=RAW_TOKEN

POST /reset-password { token, newPassword }
  → Hash the incoming token → find User where resetToken matches
  → Check resetTokenExpiry > Date.now()
  → Hash new password → save → clear resetToken fields
  → Revoke all refresh tokens for this user
```

---

## 7. Multi-Tenancy Strategy

### Strategy: Shared DB, Tenant ID Scoping (path-based routing)

```
Phase 1 (NOW):   platform.com/courses          → one teacher, hardcoded
Phase 2 (Month 2): platform.com/[slug]/courses → slug resolves to teacherId
Phase 3 (Month 3): [slug].platform.com         → subdomain routing
```

### Tenant Middleware

```js
// middlewares/tenant.js
// Runs on all public-facing routes

async function resolveTenant(req, res, next) {
  const slug = req.params.teacherSlug;
  const teacher = await User.findOne({
    slug,
    role: "teacher",
    isBlocked: false,
  });
  if (!teacher) return next(new AppError("Platform not found", 404));
  req.tenant = teacher;
  next();
}
```

### Query Rule

```
❌ NEVER:  Course.find({})
✅ ALWAYS: Course.find({ teacherId: req.tenant._id })

This one rule prevents the "content leaking" bug seen on every Egyptian platform.
```

---

## 8. Video Delivery Strategy

### Architecture: Signed URL Pattern (NEVER expose raw URLs)

```
Student wants to watch a lesson:
────────────────────────────────

1. GET /api/v1/lessons/:id/stream
        │
        ▼
2. Server checks:
   - Is student authenticated?
   - Does student have active Subscription for this course?
   - (or) Is this lesson marked isFree?
        │
        ▼
3. Server calls video service:
   videoService.getSignedUrl(lesson.videoId, provider)
        │
        ▼
4. Bunny.net path:
   → Generate HMAC-SHA256 signed URL
   → Includes: expiry (60s), IP, token
   → Returns: https://video.bunnycdn.com/.../playlist.m3u8?token=...&expires=...

   VdoCipher path:
   → Call VdoCipher API → get OTP + playbackInfo
   → Returns: { otp, playbackInfo }  (not a URL, a one-time auth pair)
        │
        ▼
5. Client receives:
   { signedUrl: "...", expiresAt: "...", provider: "bunny" }
   OR
   { otp: "...", playbackInfo: "...", provider: "vdocipher" }
        │
        ▼
6. Client player embeds ONLY this — raw videoUrl never transmitted
```

### Provider Decision Matrix

```
Course Price < 100 EGP   → Bunny.net  (signed URLs + token auth)
Course Price > 100 EGP   → VdoCipher  (Widevine DRM + watermark)
Free preview lesson       → Bunny.net  (no signing needed)
```

---

## 9. Payment Flow

### Paymob Integration (Egypt-standard)

```
Student clicks "Enroll" on course:
───────────────────────────────────

1. POST /api/v1/payments/checkout/:courseId
        │
        ▼
2. Server creates Paymob payment order:
   → POST api.paymob.com/api/ecommerce/orders  { amount_cents, currency: "EGP" }
   → GET payment_key from Paymob
        │
        ▼
3. Server returns { paymentUrl } to client
        │
        ▼
4. Client redirects to Paymob hosted page
        │
        ▼
5. Student pays (Visa / Meeza / Vodafone Cash)
        │
        ▼
6. Paymob sends webhook → POST /api/v1/payments/webhook
        │
        ▼
7. Server validates webhook HMAC signature  ← CRITICAL security step
        │
        ▼
8. On success:
   → Create Payment document
   → Create Subscription document
   → Increment course.enrolledCount
   → Send confirmation email to student
```

---

## 10. Backend Task Roadmap

### ✅ Phase 0 — Foundation (DONE)

- [x] Project setup (Express 5, ES Modules, nodemon)
- [x] MongoDB connection (`connectDB`)
- [x] Global error handler (`AppError`, `asyncWrapper`, `globalError`)
- [x] Rate limiting middleware (`authLimiter`, `generalLimiter`)
- [x] JWT utilities (`generate`, `verify`, `refresh` tokens)
- [x] `verifyJwt` role-based middleware

### 🔴 Phase 1 — Critical Fixes (DO FIRST)

- [ ] Fix: `401 → 403` in `verifyJwt` for role mismatch
- [ ] Fix: `cors({ origin: CLIENT_URL, credentials: true })` in `index.js`
- [ ] Fix: `app.set('trust proxy', 1)` for rate limiting
- [ ] Fix: `{ timestamps: true }` on ALL models
- [ ] Fix: Export `exam.model.js` (missing `mongoose.model()` call)
- [ ] Add: `helmet()` middleware (`npm install helmet`)
- [ ] Add: `mongoSanitize()` middleware (`npm install express-mongo-sanitize`)

### 🟡 Phase 2 — Models Completion

- [ ] Complete `course.model.js`
- [ ] Complete `question.model.js`
- [ ] Complete `payment.model.js`
- [ ] Create `subscription.model.js` (remove embedded array from User)
- [ ] Create `examResult.model.js` (remove embedded array from User)
- [ ] Create `refreshToken.model.js`
- [ ] Refactor `user.model.js`:
  - [ ] Rename `userNumber` → `phone`
  - [ ] Change `grade` from String to Number
  - [ ] Add `government` enum (27 Egyptian governorates)
  - [ ] Add `slug` field for teachers
  - [ ] Remove embedded `exams[]`, `subscriptions[]`, `payments[]`

### 🟡 Phase 3 — Auth Layer

- [ ] `POST /auth/register` (hash password, send verify email)
- [ ] `POST /auth/login` (validate, set cookies)
- [ ] `POST /auth/logout` (revoke token, clear cookies)
- [ ] `POST /auth/refresh` (rotate tokens)
- [ ] `GET  /auth/verify/:token` (email verification)
- [ ] `POST /auth/forgot-password`
- [ ] `POST /auth/reset-password`
- [ ] `GET  /auth/me`
- [ ] Zod validation schemas for all auth routes
- [ ] Email utility (`utils/email.js` with Resend.com)

### 🟡 Phase 4 — Course Layer

- [ ] `GET    /courses` (paginated, filter by grade/subject)
- [ ] `GET    /courses/:id`
- [ ] `POST   /courses` [teacher]
- [ ] `PUT    /courses/:id` [teacher, owner]
- [ ] `DELETE /courses/:id` [teacher, owner]
- [ ] `PATCH  /courses/:id/publish` [teacher]
- [ ] Cloudinary for thumbnail upload
- [ ] Zod validation schemas

### 🟡 Phase 5 — Lesson & Video Layer

- [ ] `GET  /lessons/course/:courseId` (auth-gated)
- [ ] `POST /lessons/course/:courseId` [teacher]
- [ ] `PUT  /lessons/:id` [teacher]
- [ ] `DELETE /lessons/:id` [teacher]
- [ ] `GET  /lessons/:id/stream` → signed URL generation
- [ ] `PATCH /lessons/:id/progress` → mark watched
- [ ] `utils/video.js` service (Bunny.net token signing)
- [ ] Subscription check before serving video

### 🟡 Phase 6 — Exam & Grading Layer

- [ ] `GET  /exams/course/:courseId` [subscribed student]
- [ ] `POST /exams/course/:courseId` [teacher]
- [ ] `PUT  /exams/:id` [teacher]
- [ ] `GET  /exams/:id/attempt` (questions without correct answers)
- [ ] `POST /exams/:id/submit` → auto-correction engine
- [ ] `GET  /exams/:id/results` [teacher]
- [ ] Auto-correction service with negative marking support
- [ ] Attempt limit enforcement

### 🟡 Phase 7 — Payment Layer

- [ ] Paymob API integration
- [ ] `POST /payments/checkout/:courseId`
- [ ] `POST /payments/webhook` (HMAC validation — CRITICAL)
- [ ] `GET  /payments/my-history` [student]
- [ ] `GET  /payments/teacher-earnings` [teacher]
- [ ] Subscription creation on successful payment

### 🟠 Phase 8 — Teacher Dashboard APIs

- [ ] `GET  /teacher/stats` (students, revenue, views)
- [ ] `GET  /teacher/students` (all enrolled students)
- [ ] `GET  /teacher/courses` (own courses)
- [ ] Profile update (bio, avatar, subject)
- [ ] Teacher slug creation/validation

### 🔵 Phase 9 — Admin Panel

- [ ] `GET    /admin/users` (paginated)
- [ ] `PATCH  /admin/users/:id/block`
- [ ] `GET    /admin/teachers`
- [ ] `PATCH  /admin/teachers/:id/approve`
- [ ] `GET    /admin/stats`
- [ ] `DELETE /admin/courses/:id`

### 🔵 Phase 10 — Multi-Tenancy Layer

- [ ] `tenant.js` middleware (resolve teacher by slug)
- [ ] Teacher route prefix (`/[slug]/...`)
- [ ] Subdomain support (Phase 3 upgrade)

---

## 11. Frontend Task Roadmap

```
Auth Layer:
  [ ] Register page (student + teacher sign up forms)
  [ ] Login page
  [ ] Email verification page
  [ ] Forgot/Reset password flow

Public Layer:
  [ ] Teacher landing page (/[slug])
  [ ] Course catalog page (/[slug]/courses)
  [ ] Course detail page (/[slug]/courses/:id)

Student Layer (Protected):
  [ ] Student dashboard (enrolled courses, progress)
  [ ] Video player page (HLS player for Bunny / VdoCipher embed)
  [ ] Exam taking page (timer, question navigation, submit)
  [ ] Exam result page
  [ ] Payment/checkout flow

Teacher Layer (Protected):
  [ ] Teacher dashboard (stats, revenue)
  [ ] Course management (CRUD)
  [ ] Lesson uploader (drag-drop, upload progress)
  [ ] Exam builder (add questions, options, marks)
  [ ] Student list + progress view

Admin Layer (Protected):
  [ ] Platform overview stats
  [ ] User management table
  [ ] Teacher approval queue
  [ ] Course moderation
```

---

## 12. Environment Variables

```bash
# Server
NODE_ENV=development
PORT=5000
CLIENT_URL=http://localhost:3000

# Database
MONGO_URL=mongodb+srv://...

# JWT
JWT_SECRET=<min-32-char-random-string>
JWT_REFRESH=<min-32-char-different-random-string>

# Cloudinary (images)
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

# Bunny.net (video)
BUNNY_STREAM_API_KEY=
BUNNY_LIBRARY_ID=
BUNNY_CDN_HOST=
BUNNY_TOKEN_AUTH_KEY=          # for signed URL generation

# VdoCipher (premium video - DRM)
VDOCIPHER_API_SECRET=

# Paymob (payments)
PAYMOB_API_KEY=
PAYMOB_INTEGRATION_ID=
PAYMOB_IFRAME_ID=
PAYMOB_HMAC_SECRET=            # for webhook validation

# Email
RESEND_API_KEY=
EMAIL_FROM=noreply@yourplatform.com
```

---

## 13. Key Engineering Decisions

| Decision         | Choice                                   | Reason                                                        |
| ---------------- | ---------------------------------------- | ------------------------------------------------------------- |
| Framework        | Express 5                                | Native async error handling, no need for express-async-errors |
| Auth             | JWT + HttpOnly Cookies                   | XSS-safe, no localStorage, works with SSR                     |
| Token Strategy   | Access (1h) + Refresh (7d)               | Balance security & UX                                         |
| DB               | MongoDB Atlas                            | Flexible schema for evolving product                          |
| Password hashing | bcrypt, saltRounds: 12                   | Industry standard, production-safe cost                       |
| Input validation | Zod                                      | TypeScript-compatible, composable schemas                     |
| Multi-tenancy    | Shared DB + teacherId scoping            | Simple to build, easy to reason about                         |
| Video (budget)   | Bunny.net                                | Cheap, signed URLs, stops URL sharing                         |
| Video (premium)  | VdoCipher                                | Widevine DRM + per-user watermark                             |
| Payments         | Paymob                                   | Egypt market standard, EGP + Meeza support                    |
| Email            | Resend.com                               | Modern API, generous free tier                                |
| Images           | Cloudinary                               | Proven, has free tier                                         |
| Rate Limiting    | express-rate-limit                       | Protects auth brute force                                     |
| Security Headers | Helmet.js                                | XSS, CSRF, clickjacking protection                            |
| Pagination       | Cursor-based for feeds, offset for admin | Performance at scale                                          |

---

> **Engineering Principle:** Every query touching tenant-specific data MUST be scoped by `teacherId`. This single rule prevents every "content leaking" bug seen on Egyptian edu-platforms. No exceptions.
