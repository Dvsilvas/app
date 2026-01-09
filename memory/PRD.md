# Lumiveta - Premium AI Spiritual Mentor

## Product Overview
**Lumiveta** is a Premium AI Spiritual Mentor for Go Outdoors, LLC. It provides scripture-grounded 7-part response pipeline for faith-based guidance.

**Tagline**: "Light for your path"

## Core Features

### 1. Usage Limits
- **FREE**: 3 generated responses per day (resets daily)
- **PAID**: 20 generated responses per day
- **7-Day Free Trial** on all monthly/yearly plans

### 2. Pricing
- Monthly: $9.99/month
- Yearly: $107.88/year (save $12)

### 3. Scripture-Grounded 7-Part Pipeline
Every response includes:
1. **Reflection** - Acknowledgment of user's situation
2. **The Seam (Verse)** - Bible verse (NIV, KJV, ESV) with reference
3. **The Map (Story)** - Biblical story or parable
4. **Fuel** - Encouragement words
5. **Footsteps** - 3-5 practical action steps
6. **Field Notes** - 3-4 journaling prompts with text areas
7. **Soul-Anchor** - Final prayer or affirmation

### 4. Admin "Command Center" (/admin)
Fully customizable settings:
- **Settings Tab**: Free/Paid daily limits, pricing, trial days
- **Admin Management**: Add/remove admin emails
- **User Management**: View all users, reset generation counts
- **Database**: Supabase URL and Service Role Key (optional)
- **AI Model**: LLM Provider (OpenAI/Anthropic/Google), Model selection, API Key
- **Voice**: Browser Speech (free) vs ElevenLabs (premium)
- **Payments**: Stripe Secret Key, Publishable Key, Price IDs
- **Recovery**: Master Recovery Key

### 5. Initial Admin Emails
- dvsilvas333@yahoo.com
- lumiveta@yahoo.com
- outdoorease@yahoo.com
- Vickiesilvas@gmail.com

### 6. Master Recovery Key
`LUMIVETA_MASTER_2026_RECOVERY`

## Tech Stack
- **Frontend**: React + Vite + TailwindCSS
- **Backend**: FastAPI (Python)
- **Database**: MongoDB
- **Authentication**: JWT-based
- **Payments**: Stripe (configurable in admin)

## UI Design
- **Theme**: Midnight Navy (#0A0E1A) + Gold (#FFD700)
- **Style**: Bento Grid + Glassmorphism
- **Intro**: 3s gold lantern animation on dashed dirt path
- **Accordion**: One card open at a time
- **Persistent Visibility**: "Seam" (Verse) and "Map" (Story) always visible

## Safety Features
- 988/911 keyword trigger with red emergency card
- First-login disclaimer popup
- "Delete My Account & Data" button (GDPR compliance)

## Key Routes
- `/` - Login
- `/register` - Create account
- `/forgot-password` - Password reset request
- `/reset-password` - Set new password
- `/main-dashboard` - Main reflection input
- `/reflection-response` - 7-part response display
- `/history` - "My Gold Mine" (saved reflections)
- `/subscription-plans` - Pricing page
- `/account-settings` - User settings
- `/admin` - Admin Command Center (admin only)

## API Endpoints
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Reset password with token
- `GET /api/auth/me` - Get current user
- `POST /api/reflections/generate` - Generate 7-part reflection
- `GET /api/reflections/history` - Get reflection history
- `POST /api/reflections/{id}/save` - Save reflection with field notes
- `POST /api/payments/create-checkout` - Create Stripe checkout
- `POST /api/webhook/stripe` - Stripe webhook handler
- `GET /api/admin/settings` - Get all admin settings
- `PUT /api/admin/settings` - Update setting
- `GET /api/admin/whitelist` - Get admin emails
- `POST /api/admin/whitelist` - Add/remove admin email
- `POST /api/admin/user-recovery` - Reset user generation count
- `POST /api/admin/master-recovery` - Emergency admin access

## Footer
"© 2026 Go Outdoors, LLC. Lumiveta: Light for your path."

---

## Changelog

### January 9, 2026
**Bug Fix: "Something went wrong" error on reflection response page**
- **Issue**: `reflectionData.field_notes?.map is not a function` error
- **Root Cause**: `field_notes` from LLM response is an array of strings (journal prompts), but was being incorrectly treated as an object in the useEffect hook
- **Fix**: Updated `/app/src/pages/reflection-response/index.jsx` (lines 24-41) to properly distinguish between:
  - `field_notes` as an array of journal prompts from the LLM response
  - User's journal entries stored as an object
- **Result**: Reflection generation and viewing history now works correctly

**Testing Results (iteration_1.json):**
- Backend: 100% (20/20 tests passed)
- Frontend: 100% (all features tested successfully)
- All 7-part response pipeline working
- History page with delete functionality working
- Voice input button visible and interactive

## Implemented Features
- ✅ Full-stack React/FastAPI/MongoDB architecture
- ✅ User authentication (register, login, password reset)
- ✅ Admin role management with whitelist
- ✅ 7-part scripture-grounded response pipeline
- ✅ My Gold Mine (reflection history) with search, filter, delete
- ✅ Admin Command Center UI
- ✅ Unlimited generations for admin users
- ✅ Voice input component (Web Speech API)
- ✅ Intro animation and lantern loader
- ✅ Crisis keyword detection (988/911 trigger)

## Mocked/Pending Features
- ⚠️ **LLM Response**: Returns fallback response when no API key configured
- ⏳ **Stripe Integration**: Checkout flow not yet implemented
- ⏳ **Swappable AI Logic**: Backend hardcoded to OpenAI fallback
- ⏳ **Forgot Password Email**: Requires Resend API key configuration
- ⏳ **Delete My Account**: Backend endpoint exists, frontend button not wired
- ⏳ **Web Push Notifications**: Not implemented
- ⏳ **Daily Veta Email**: Not implemented
