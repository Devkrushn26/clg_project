# Payment Testing Guide

## ✅ Quick Test Payment (No Stripe Required)

I've added a **Test Payment** button that works without any Stripe configuration!

### How to Test:

1. **Login** with your superuser account:
   - Email: `devkrushndomadiya06@gmail.com`
   - Password: `Dev@123#`

2. **Add courses to cart**:
   - Browse courses and click "Add to Cart"
   - You already own courses 1-3, so add courses 4-8

3. **Go to Cart**:
   - Navigate to `/cart`
   - Select the courses you want to purchase (check the boxes)

4. **Click "Test Payment"** button:
   - The green button at the top says "💳 Test Payment Rs. XXX"
   - This will instantly purchase the selected courses
   - No credit card needed!

5. **Verify Purchase**:
   - You'll be redirected to "My Courses" page
   - Go to the course detail page
   - You should now be able to watch all videos!

---

## 💳 Real Stripe Payment (Optional)

If you want to test with real Stripe checkout:

### Setup Steps:

1. **Get Stripe Test Keys**:
   - Go to https://stripe.com
   - Create a free account
   - Go to **Developers** → **API keys**
   - Switch to **Test mode**
   - Copy your keys

2. **Update Backend** (`Q-Learning-Backend/.env`):
   ```
   STRIPE_PUBLIC_KEY=pk_test_YOUR_KEY_HERE
   STRIPE_SECRET_KEY=sk_test_YOUR_KEY_HERE
   STRIPE_ENDPOINT_SECRET=whsec_YOUR_WEBHOOK_SECRET
   ```

3. **Update Frontend** (`Q-Learning-Frontend-main/.env.local`):
   ```
   NEXT_PUBLIC_BACKEND_URL=http://127.0.0.1:8000
   NEXT_PUBLIC_STRIPE_PUBLIC_KEY=pk_test_YOUR_KEY_HERE
   ```

4. **Restart Both Servers**

5. **Test with Stripe Test Cards**:
   - Card Number: `4242 4242 4242 4242`
   - Expiry: `12/34` (any future date)
   - CVC: `123` (any 3 digits)
   - ZIP: `12345` (any 5 digits)

---

## 📊 Current Purchase Status

Your superuser account currently owns:
- ✅ Course 1: Complete Python Bootcamp
- ✅ Course 2: React - The Complete Guide
- ✅ Course 3: Data Science with Python

Available to purchase:
- ❌ Course 4: Node.js Backend Development
- ❌ Course 5: Flutter Mobile Development
- ❌ Course 6: SQL and Database Design
- ❌ Course 7: Docker and Kubernetes
- ❌ Course 8: JavaScript ES6+ Masterclass

---

## 🔍 How to Verify Payment Works

1. **Before Purchase**:
   - Go to course detail page (e.g., Course 4)
   - "Watch" buttons should be disabled (gray)
   - Videos won't play

2. **After Purchase**:
   - Go to cart, select course, click "Test Payment"
   - Return to course detail page
   - "Watch" buttons should be enabled (blue)
   - Click "Watch" to play videos
   - Videos should load and play

3. **Check My Courses**:
   - Go to `/payment/myCourses`
   - You should see all purchased courses

---

## 🎯 Testing Checklist

- [ ] Login with superuser account
- [ ] Add unpurchased course to cart
- [ ] Go to cart page
- [ ] Select course checkbox
- [ ] Click "Test Payment" button
- [ ] Verify success message
- [ ] Check "My Courses" page
- [ ] Go to purchased course detail
- [ ] Click "Watch" button
- [ ] Verify video plays

---

## 🐛 Troubleshooting

**"Watch" buttons still disabled after purchase:**
- Refresh the page
- Check browser console for errors
- Verify payment was created (check backend terminal)

**Test Payment button not working:**
- Make sure you're logged in
- Check that courses are selected (checkboxes)
- Open browser console to see error messages

**Videos not playing:**
- Check that video files exist in `Q-Learning-Backend/media/lessons/`
- Verify backend is serving media files correctly
- Check browser console for 404 errors

---

## 📝 Notes

- Test Payment creates real payment records in the database
- You can purchase the same course multiple times (it won't create duplicates)
- The test payment endpoint is at: `http://127.0.0.1:8000/payment/test_payment/`
- Real Stripe payment endpoint is at: `http://127.0.0.1:8000/payment/process_payment/`
