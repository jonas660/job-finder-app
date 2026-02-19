# Backend Integration Guide

## Important Note About PHP Backend

This application is built with React and runs entirely in the browser. **PHP backends cannot be run in this environment.** However, we can integrate with **Supabase**, which provides a complete backend solution that is superior to traditional PHP backends for modern web applications.

## Why Supabase Instead of PHP?

### Supabase Advantages:
- ✅ **Real-time database** with PostgreSQL
- ✅ **Built-in authentication** (email, social login, magic links)
- ✅ **File storage** for resume uploads
- ✅ **Email notifications** via triggers and Edge Functions
- ✅ **Row-level security** for data protection
- ✅ **Auto-generated REST APIs**
- ✅ **Serverless** - no server maintenance required
- ✅ **Free tier** available
- ✅ **Direct integration** with React

### PHP Backend Limitations:
- ❌ Requires separate server setup and hosting
- ❌ Manual API creation needed
- ❌ Complex security implementation
- ❌ Email server configuration required
- ❌ File upload handling complexity
- ❌ No real-time capabilities by default

## Supabase Integration Plan

### 1. Database Schema

```sql
-- Users table (handled by Supabase Auth automatically)

-- Job applications table
CREATE TABLE applications (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  job_id TEXT NOT NULL,
  job_title TEXT NOT NULL,
  company TEXT NOT NULL,
  resume_url TEXT,
  resume_name TEXT,
  resume_size INTEGER,
  status TEXT DEFAULT 'pending',
  applied_at TIMESTAMP DEFAULT NOW()
);

-- Interviews table
CREATE TABLE interviews (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  application_id UUID REFERENCES applications(id) ON DELETE CASCADE,
  job_title TEXT NOT NULL,
  company TEXT NOT NULL,
  interview_date DATE NOT NULL,
  interview_time TEXT NOT NULL,
  interview_type TEXT NOT NULL,
  status TEXT DEFAULT 'scheduled',
  created_at TIMESTAMP DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE interviews ENABLE ROW LEVEL SECURITY;

-- Policies for applications
CREATE POLICY "Users can view own applications"
  ON applications FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own applications"
  ON applications FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Policies for interviews
CREATE POLICY "Users can view own interviews"
  ON interviews FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own interviews"
  ON interviews FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own interviews"
  ON interviews FOR DELETE
  USING (auth.uid() = user_id);
```

### 2. Storage Bucket for Resumes

```sql
-- Create storage bucket for resumes
INSERT INTO storage.buckets (id, name, public)
VALUES ('resumes', 'resumes', false);

-- Storage policies
CREATE POLICY "Users can upload own resumes"
  ON storage.objects FOR INSERT
  WITH CHECK (
    bucket_id = 'resumes' AND
    auth.uid()::text = (storage.foldername(name))[1]
  );

CREATE POLICY "Users can view own resumes"
  ON storage.objects FOR SELECT
  USING (
    bucket_id = 'resumes' AND
    auth.uid()::text = (storage.foldername(name))[1]
  );
```

### 3. Email Notifications with Edge Functions

Create a Supabase Edge Function for sending emails:

```typescript
// supabase/functions/send-email/index.ts
import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

serve(async (req) => {
  const { type, email, data } = await req.json()
  
  // Use Supabase's built-in email service or integrate with SendGrid, Resend, etc.
  if (type === 'application') {
    await sendApplicationEmail(email, data)
  } else if (type === 'interview') {
    await sendInterviewEmail(email, data)
  }
  
  return new Response(JSON.stringify({ success: true }), {
    headers: { "Content-Type": "application/json" },
  })
})
```

### 4. Database Triggers for Automatic Emails

```sql
-- Trigger function to send email on application
CREATE OR REPLACE FUNCTION send_application_email()
RETURNS TRIGGER AS $$
BEGIN
  PERFORM net.http_post(
    url := 'YOUR_SUPABASE_URL/functions/v1/send-email',
    headers := '{"Content-Type": "application/json", "Authorization": "Bearer YOUR_ANON_KEY"}'::jsonb,
    body := json_build_object(
      'type', 'application',
      'email', (SELECT email FROM auth.users WHERE id = NEW.user_id),
      'data', json_build_object(
        'jobTitle', NEW.job_title,
        'company', NEW.company
      )
    )::jsonb
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Attach trigger to applications table
CREATE TRIGGER on_application_created
  AFTER INSERT ON applications
  FOR EACH ROW
  EXECUTE FUNCTION send_application_email();

-- Similar trigger for interviews
CREATE OR REPLACE FUNCTION send_interview_email()
RETURNS TRIGGER AS $$
BEGIN
  PERFORM net.http_post(
    url := 'YOUR_SUPABASE_URL/functions/v1/send-email',
    headers := '{"Content-Type": "application/json", "Authorization": "Bearer YOUR_ANON_KEY"}'::jsonb,
    body := json_build_object(
      'type', 'interview',
      'email', (SELECT email FROM auth.users WHERE id = NEW.user_id),
      'data', json_build_object(
        'jobTitle', NEW.job_title,
        'company', NEW.company,
        'date', NEW.interview_date,
        'time', NEW.interview_time,
        'type', NEW.interview_type
      )
    )::jsonb
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER on_interview_scheduled
  AFTER INSERT ON interviews
  FOR EACH ROW
  EXECUTE FUNCTION send_interview_email();
```

## Implementation Steps

### Step 1: Set Up Supabase Project
1. Go to https://supabase.com
2. Create a new project (free tier available)
3. Copy your project URL and anon key

### Step 2: Install Supabase Client
The Supabase client is already available in this environment. Just import it:
```typescript
import { createClient } from '@supabase/supabase-js'
```

### Step 3: Create Supabase Client Configuration
Create `/lib/supabase.ts`:
```typescript
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'YOUR_SUPABASE_URL'
const supabaseAnonKey = 'YOUR_SUPABASE_ANON_KEY'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
```

### Step 4: Update Authentication Components
Replace localStorage authentication with Supabase Auth:
```typescript
// Login
const { data, error } = await supabase.auth.signInWithPassword({
  email: email,
  password: password,
})

// Register
const { data, error } = await supabase.auth.signUp({
  email: email,
  password: password,
  options: {
    data: {
      full_name: name,
    }
  }
})

// Logout
await supabase.auth.signOut()
```

### Step 5: Update Resume Upload
```typescript
// Upload resume to Supabase Storage
const uploadResume = async (file: File, userId: string) => {
  const filePath = `${userId}/${Date.now()}_${file.name}`
  
  const { data, error } = await supabase.storage
    .from('resumes')
    .upload(filePath, file)
  
  if (error) throw error
  
  // Get public URL
  const { data: { publicUrl } } = supabase.storage
    .from('resumes')
    .getPublicUrl(filePath)
  
  return { filePath, publicUrl }
}
```

### Step 6: Save Application to Database
```typescript
const saveApplication = async (jobId: string, jobTitle: string, company: string, resumeUrl: string) => {
  const { data, error } = await supabase
    .from('applications')
    .insert({
      job_id: jobId,
      job_title: jobTitle,
      company: company,
      resume_url: resumeUrl,
    })
    .select()
  
  // Email will be sent automatically via database trigger
  return data
}
```

### Step 7: Save Interview to Database
```typescript
const scheduleInterview = async (applicationId: string, interviewData: any) => {
  const { data, error } = await supabase
    .from('interviews')
    .insert({
      application_id: applicationId,
      job_title: interviewData.jobTitle,
      company: interviewData.company,
      interview_date: interviewData.date,
      interview_time: interviewData.time,
      interview_type: interviewData.type,
    })
    .select()
  
  // Email will be sent automatically via database trigger
  return data
}
```

## Email Service Integration Options

### Option 1: Resend (Recommended)
```typescript
// In Supabase Edge Function
import { Resend } from 'resend'
const resend = new Resend('YOUR_RESEND_API_KEY')

await resend.emails.send({
  from: 'jobs@yourcompany.com',
  to: userEmail,
  subject: 'Application Confirmation',
  html: '<p>Your application has been submitted!</p>'
})
```

### Option 2: SendGrid
```typescript
import sgMail from '@sendgrid/mail'
sgMail.setApiKey('YOUR_SENDGRID_API_KEY')

await sgMail.send({
  to: userEmail,
  from: 'jobs@yourcompany.com',
  subject: 'Application Confirmation',
  html: '<p>Your application has been submitted!</p>'
})
```

### Option 3: SMTP (like PHP mail())
Configure in Supabase Dashboard under Authentication → Email Settings

## Benefits Summary

✅ **Automatic email notifications** via database triggers
✅ **Secure file storage** for resumes with access control
✅ **User authentication** with built-in security
✅ **Real-time updates** when interviews are scheduled
✅ **Scalable infrastructure** that grows with your app
✅ **No server maintenance** required
✅ **PostgreSQL database** with powerful querying
✅ **API automatically generated** for all tables

## Would you like me to implement the Supabase integration?

I can help you:
1. Connect to your Supabase project
2. Set up authentication
3. Implement resume upload to Supabase Storage
4. Save applications and interviews to database
5. Configure email notifications

This would provide full backend functionality equivalent to (and better than) a PHP backend!
