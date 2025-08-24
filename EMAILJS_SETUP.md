# EmailJS Setup Guide for Matrix Props Contact Form

## Step 1: Create EmailJS Account
1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Sign up for a free account
3. Verify your email address

## Step 2: Add Email Service
1. Go to "Email Services" in your EmailJS dashboard
2. Click "Add New Service"
3. Choose your email provider (Gmail recommended)
4. Follow the setup instructions
5. Note down your **Service ID**

## Step 3: Create Email Template
1. Go to "Email Templates" in your dashboard
2. Click "Create New Template"
3. Use this template content:

### Template Content:
**Subject:** New Contact Form Message - {{subject}}

**Body:**
```
Hello Matrix Props Team,

You have received a new message from your website contact form:

Name: {{name}}
Email: {{email}}
Subject: {{subject}}

Message:
{{message}}

---
This message was sent from your Matrix Props website contact form.
```

4. Save the template and note down your **Template ID**

## Step 4: Get Public Key
1. Go to "Account" → "General"
2. Find your **Public Key**
3. Copy it

## Step 5: Update Your Code
In `src/pages/ContactUs.jsx`, replace these values:

```javascript
const EMAILJS_SERVICE_ID = 'your_service_id_here';
const EMAILJS_TEMPLATE_ID = 'your_template_id_here';
const EMAILJS_PUBLIC_KEY = 'your_public_key_here';
```

## Step 6: Enable the EmailJS Code
In `src/pages/ContactUs.jsx`, uncomment this section:

```javascript
const result = await emailjs.sendForm(
  EMAILJS_SERVICE_ID,
  EMAILJS_TEMPLATE_ID,
  form.current,
  EMAILJS_PUBLIC_KEY
);
```

And comment out the demo simulation line:
```javascript
// await new Promise(resolve => setTimeout(resolve, 2000)); // Remove this line
```

## Template Variables
Make sure your EmailJS template uses these variable names:
- `{{name}}` - Customer's name
- `{{email}}` - Customer's email
- `{{subject}}` - Message subject
- `{{message}}` - Message content

## Free Tier Limits
- 200 emails per month
- EmailJS branding in emails
- Basic support

## Testing
1. Fill out your contact form
2. Check your email inbox
3. Verify the message format looks correct

## Troubleshooting
- Make sure all IDs are correct
- Check browser console for errors
- Verify your email service is properly connected
- Test with a simple message first

## Security Note
The public key is safe to use in frontend code - it's designed for client-side use.