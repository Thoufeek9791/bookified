# Clerk CAPTCHA Issue - Fix Guide

## Problem
Error: `[Cloudflare Turnstile] Error: 300010`

This means your Clerk application doesn't allow localhost as a valid domain.

## Solution: Configure Clerk Dashboard

### Step 1: Go to Clerk Dashboard
1. Visit: https://dashboard.clerk.com/
2. Select your application: "engaging-wombat-14" (based on your publishable key)

### Step 2: Add Localhost to Allowed Domains
1. In the left sidebar, click **"Domains"** or **"Settings"**
2. Look for **"Allowed origins"** or **"Development origins"**
3. Add these URLs:
   - `http://localhost:3000`
   - `http://localhost:*` (to allow any port)
   - `http://127.0.0.1:3000`

### Step 3: Disable Bot Protection for Development (Recommended)
1. In Clerk Dashboard, go to **"User & Authentication"** → **"Attack Protection"**
2. Find **"Bot sign-up protection"** or **"CAPTCHA settings"**
3. **Disable** or set to **"Off"** for development environment
4. You can re-enable this for production later

### Step 4: Check Sign-up Settings
1. Go to **"User & Authentication"** → **"Email, Phone, Username"**
2. Make sure **Email** is enabled as a sign-up option
3. Check if **"Verify email address"** is set appropriately

### Step 5: Save and Wait
1. Save all changes
2. Wait 1-2 minutes for changes to propagate
3. Clear your browser cache or use incognito mode
4. Try signing up again at http://localhost:3000

## Alternative: Use Clerk's Hosted Pages (Temporary Workaround)
If the above doesn't work immediately, you can use Clerk's hosted authentication pages:

1. In Clerk Dashboard → **"Paths"**
2. Note the **"Account Portal URL"** (something like: https://engaging-wombat-14.clerk.accounts.dev)
3. You can use this URL directly for testing authentication

## Verify Your Setup
After making changes, test:
1. Go to http://localhost:3000
2. Click "Sign Up"
3. The CAPTCHA should now load without errors
4. Complete the sign-up process

## Common Issues
- **Still seeing error?** Clear browser cache and cookies
- **Using VPN?** Try disabling it
- **Browser extensions?** Try incognito/private mode
- **Firewall?** Make sure Cloudflare domains aren't blocked
