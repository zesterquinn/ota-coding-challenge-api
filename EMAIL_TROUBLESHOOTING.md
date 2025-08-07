# Email Troubleshooting Guide - Resend Transport

## Issues Identified and Fixed

### 1. ✅ Fixed: From Address
**Problem**: Using `zesterquinn.albano@gmail.com` as the from address
**Solution**: Changed to `onboarding@resend.dev` (Resend's default verified sender)

### 2. ✅ Fixed: Error Handling
**Problem**: No error handling in email sending code
**Solution**: Added try-catch block to prevent job creation failures

### 3. ✅ Fixed: Test Route
**Problem**: No way to test email functionality
**Solution**: Added `/test-email` route for testing

## Current Configuration

### Environment Variables
```env
RESEND_API_KEY=re_akiJ1Mp4_GZg7Mh1rzbjHGk2TbPfQoo22
```

### Mail Configuration (config/mail.ts)
```typescript
resend: transports.resend({
  key: env.get('RESEND_API_KEY'),
  baseUrl: 'https://api.resend.com/v2',
}),
```

## Testing Steps

### 1. Test Email Route
Visit: `http://localhost:3333/test-email`

This will attempt to send a test email and return JSON response.

### 2. Test Job Creation
Create a new job to trigger the email notification in the `@afterCreate` hook.

## Common Issues and Solutions

### Issue: "Unauthorized" or "Invalid API Key"
**Solution**: 
1. Verify your API key in the Resend dashboard
2. Make sure the key starts with `re_` and is 36 characters long
3. Check if the key has proper permissions

### Issue: "Domain not verified"
**Solution**:
1. Use `onboarding@resend.dev` for testing (already verified)
2. Or verify your own domain in Resend dashboard
3. Or use a verified email address

### Issue: "Rate limit exceeded"
**Solution**:
1. Check your Resend account limits
2. Implement rate limiting in your application
3. Upgrade your Resend plan if needed

## Next Steps

1. **Test the email functionality** using the `/test-email` route
2. **Verify your domain** in Resend dashboard if you want to use custom from addresses
3. **Monitor logs** for any email-related errors
4. **Check Resend dashboard** for delivery status and analytics

## Debugging

If emails still don't work:

1. Check the application logs for error messages
2. Verify the API key is correct and active
3. Test with the Resend dashboard directly
4. Check if your Resend account is in good standing

## Alternative Solutions

If Resend continues to have issues:

1. **Switch to SMTP**: Update mail config to use SMTP transport
2. **Use a different provider**: Consider SendGrid, Mailgun, or AWS SES
3. **Local development**: Use Mailtrap or similar for testing 