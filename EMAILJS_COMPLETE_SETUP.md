# EmailJS Complete Setup - Gmail Inbox Delivery

## Step 1: EmailJS Account Setup
1. Go to https://www.emailjs.com/
2. Sign up with your Gmail: **ahsanmalikking57@gmail.com**
3. Verify your email

## Step 2: Add Gmail Service
1. Dashboard → Email Services → Add New Service
2. Choose **Gmail**
3. Click **Connect Account** 
4. Login with **ahsanmalikking57@gmail.com**
5. Allow EmailJS permissions
6. Service ID will be: **service_gmail** (use this exact name)

## Step 3: Create Email Template
1. Dashboard → Email Templates → Create New Template
2. Template ID: **template_contact** (use this exact name)
3. Template Content:

**Subject:** New message from {{from_name}}

**Content:**
```
Hello Ahsan,

You have a new message from your portfolio:

Name: {{from_name}}
Email: {{from_email}}

Message:
{{message}}

---
Sent from your portfolio website
```

4. Save template

## Step 4: Get Public Key
1. Dashboard → Account → General
2. Copy your Public Key
3. Replace **COfJPT0AJXgaLp6Wi** in Contact.js with your actual key

## Step 5: Test
1. Run: `npm start`
2. Fill contact form
3. Submit
4. Check **ahsanmalikking57@gmail.com** inbox

## Important Notes:
- Use exact names: **service_gmail** and **template_contact**
- EmailJS free plan: 200 emails/month
- Emails appear in Gmail within 1-2 minutes
- Check spam folder if not in inbox

Your contact form will now send emails directly to your Gmail inbox!