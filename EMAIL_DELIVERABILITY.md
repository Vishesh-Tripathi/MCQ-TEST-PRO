# Email Deliverability Guide - Braintico

## Why Emails Go to Spam

Your emails are likely going to spam due to one or more of these reasons:

### 1. **Missing Email Authentication** (Most Common)
Your domain needs proper DNS records:
- **SPF (Sender Policy Framework)**: Authorizes which mail servers can send emails for your domain
- **DKIM (DomainKeys Identified Mail)**: Cryptographically signs your emails
- **DMARC (Domain-based Message Authentication)**: Tells receiving servers what to do with unauthenticated emails

### 2. **Using Gmail as Sender**
Gmail has restrictions on sending transactional emails. Using `brantiico@gmail.com` can trigger spam filters.

### 3. **No Domain Reputation**
New domains or email addresses have no sender reputation yet.

---

## ✅ IMMEDIATE FIXES (Already Implemented)

I've updated the email templates with:
- ✅ Plain text version (improves deliverability)
- ✅ Proper HTML structure with DOCTYPE and meta tags
- ✅ Preheader text (shows in email preview)
- ✅ Explicit width/height attributes on images
- ✅ Clear unsubscribe language
- ✅ Personalized content (includes recipient email)
- ✅ Professional footer with company info
- ✅ Priority headers for important emails

---

## 🚀 RECOMMENDED FIXES (You Need to Do These)

### Option 1: Use a Professional Email Service (RECOMMENDED)

Instead of Gmail SMTP, use a transactional email service:

#### **SendGrid** (Free tier: 100 emails/day)
```env
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASSWORD=your-sendgrid-api-key
SMTP_SECURE=false
```
- ✅ SPF/DKIM configured automatically
- ✅ High deliverability
- ✅ Free tier available
- 📝 Signup: https://sendgrid.com

#### **Mailgun** (Free tier: 1000 emails/month)
```env
SMTP_HOST=smtp.mailgun.org
SMTP_PORT=587
SMTP_USER=postmaster@your-domain.mailgun.org
SMTP_PASSWORD=your-mailgun-password
SMTP_SECURE=false
```
- ✅ SPF/DKIM configured automatically
- ✅ Good deliverability
- 📝 Signup: https://mailgun.com

#### **Brevo (formerly Sendinblue)** (Free tier: 300 emails/day)
```env
SMTP_HOST=smtp-relay.brevo.com
SMTP_PORT=587
SMTP_USER=your-brevo-email
SMTP_PASSWORD=your-brevo-smtp-key
SMTP_SECURE=false
```
- ✅ Easy setup
- ✅ Good free tier
- 📝 Signup: https://brevo.com

#### **Amazon SES** (Cheapest for high volume)
```env
SMTP_HOST=email-smtp.us-east-1.amazonaws.com
SMTP_PORT=587
SMTP_USER=your-aws-access-key
SMTP_PASSWORD=your-aws-secret-key
SMTP_SECURE=false
```
- ✅ $0.10 per 1000 emails
- ✅ Highly scalable
- ⚠️ Requires domain verification

### Option 2: Continue with Gmail (Less Recommended)

If you must use Gmail, follow these steps:

#### 1. Enable 2-Step Verification
- Go to: https://myaccount.google.com/security
- Enable 2-Step Verification

#### 2. Generate an App Password
- Go to: https://myaccount.google.com/apppasswords
- Select "Mail" and "Other (Custom name)"
- Name it "Braintico SMTP"
- Copy the 16-character password
- Update your `.env` file with this password

#### 3. Configure SPF Record (if using custom domain)
Add this TXT record to your domain's DNS:
```
v=spf1 include:_spf.google.com ~all
```

#### 4. Request Increased Sending Limits
- Gmail free: 500 emails/day
- Google Workspace: 2000 emails/day

---

## 📧 Domain Email Setup (Best Practice)

### 1. Get a Custom Domain Email
Instead of `brantiico@gmail.com`, use `noreply@braintico.com` or `hello@braintico.com`

**Where to get:**
- Google Workspace (paid)
- Microsoft 365 (paid)
- Zoho Mail (free tier available)
- ProtonMail

### 2. Configure DNS Records

#### SPF Record (TXT)
```
v=spf1 include:_spf.your-email-provider.com ~all
```

#### DKIM Record (TXT)
Your email provider will give you this. Usually looks like:
```
k=rsa; p=MIGfMA0GCSqGSIb3DQEBAQUAA4GN...
```

#### DMARC Record (TXT)
Add to `_dmarc.yourdomain.com`:
```
v=DMARC1; p=quarantine; rua=mailto:dmarc@yourdomain.com
```

### 3. Update Environment Variables
```env
SMTP_USER=noreply@braintico.com
SMTP_PASSWORD=your-app-password
```

---

## 🧪 Testing Email Deliverability

### 1. **Mail Tester** (Free)
- Send a test email to the address shown at: https://www.mail-tester.com
- Get a score out of 10
- Follow the recommendations to improve your score
- **Target: 8/10 or higher**

### 2. **Gmail Postmaster Tools** (Free)
- Signup: https://postmaster.google.com
- Verify your domain
- Monitor spam rate and domain reputation

### 3. **SendForensics** (Free tier)
- Test: https://www.sendforensics.com
- Detailed spam analysis

---

## 🎯 Quick Wins

### 1. **Warm Up Your Email Address**
- Start by sending emails to yourself and friends
- Gradually increase volume over 2-3 weeks
- Don't send 100s of emails on day 1

### 2. **Ask Users to Whitelist**
On registration success page, add:
```
"Add noreply@braintico.com to your contacts to ensure you receive our emails."
```

### 3. **Monitor Bounces**
- Track bounced emails
- Remove invalid addresses from your list
- High bounce rate = bad reputation

### 4. **Verify Recipient Emails**
Before sending OTP, validate email format and check if it exists.

---

## 🔍 Current Issues to Check

Run these checks:

### 1. Check your current spam score
```bash
# Send a test email
Invoke-RestMethod -Uri "http://localhost:5000/api/auth/register" -Method Post -ContentType "application/json" -Body '{"name":"Test","email":"test-RANDOM@mail-tester.com","password":"test123"}'
```

Replace `RANDOM` with the random ID from https://www.mail-tester.com

### 2. Verify DNS records (if using custom domain)
```bash
# Check SPF
nslookup -type=TXT yourdomain.com

# Check DMARC
nslookup -type=TXT _dmarc.yourdomain.com
```

### 3. Test Gmail authentication
- Make sure you're using an App Password, not your regular password
- Verify 2FA is enabled

---

## 📊 Expected Timeline

| Action | Impact | Time to Effect |
|--------|--------|----------------|
| Add plain text version | Medium | Immediate |
| Switch to transactional service | High | 1-2 days |
| Configure SPF/DKIM/DMARC | High | 2-7 days |
| Build sender reputation | Very High | 2-4 weeks |

---

## 🆘 Still Having Issues?

1. **Check spam folder** and mark as "Not Spam" to train filters
2. **Contact your email provider** support
3. **Use email deliverability testing tools** mentioned above
4. **Consider a dedicated IP** (for high volume senders)

---

## 📝 Current Configuration

Your current setup (from `.env`):
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=brantiico@gmail.com
SMTP_PASSWORD=stolpjkgwhzyyyrh (App Password - Good!)
```

**Status**: ⚠️ Using Gmail - moderate deliverability
**Recommendation**: Switch to SendGrid, Mailgun, or Brevo for better deliverability

---

## Next Steps

1. ✅ Email templates updated (already done)
2. ⬜ Test current spam score at mail-tester.com
3. ⬜ Sign up for SendGrid/Mailgun/Brevo
4. ⬜ Update SMTP credentials in `.env`
5. ⬜ Test deliverability again
6. ⬜ Monitor and adjust as needed
