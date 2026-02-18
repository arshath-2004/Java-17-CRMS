# Supabase PostgreSQL Setup Guide

## Step 1: Create Supabase Project

1. Go to https://supabase.com
2. Sign up or log in
3. Click "New Project"
4. Fill in:
   - Project name: `campus-resource-management`
   - Database password: (create a strong password)
   - Region: Choose closest to you
5. Wait for project to be created (2-3 minutes)

## Step 2: Get Database Credentials

1. In your Supabase project dashboard
2. Go to **Settings** → **Database**
3. Scroll to **Connection String** section
4. Copy the **URI** (it looks like):
   ```
   postgresql://postgres:[YOUR-PASSWORD]@db.xxxxxxxxxxxxx.supabase.co:5432/postgres
   ```

## Step 3: Update application.properties

Replace these values in `backend/src/main/resources/application.properties`:

```properties
# Supabase PostgreSQL Configuration
spring.datasource.url=jdbc:postgresql://db.xxxxxxxxxxxxx.supabase.co:5432/postgres
spring.datasource.username=postgres
spring.datasource.password=YOUR_ACTUAL_PASSWORD
spring.datasource.driver-class-name=org.postgresql.Driver
```

**Example:**
If your Supabase connection string is:
```
postgresql://postgres:mySecretPass123@db.abcdefghijk.supabase.co:5432/postgres
```

Then configure:
```properties
spring.datasource.url=jdbc:postgresql://db.abcdefghijk.supabase.co:5432/postgres
spring.datasource.username=postgres
spring.datasource.password=mySecretPass123
```

## Step 4: Restart Backend

1. Stop the current backend (if running)
2. Run: `RUN_REAL_BACKEND.ps1`
3. Wait for startup (tables will be created automatically)

## Step 5: Verify Connection

1. Check backend logs for successful connection
2. Go to Supabase dashboard → **Table Editor**
3. You should see 3 tables:
   - `users`
   - `resources`
   - `bookings`

## Benefits of Supabase

✅ **Persistent Storage** - Data survives restarts
✅ **Cloud Hosted** - Access from anywhere
✅ **Free Tier** - 500MB database, 2GB bandwidth
✅ **Real-time** - Built-in real-time subscriptions
✅ **Dashboard** - Visual database management
✅ **Backups** - Automatic daily backups
✅ **Scalable** - Easy to upgrade as you grow

## Troubleshooting

**Connection Timeout:**
- Check if your IP is allowed in Supabase
- Go to Settings → Database → Connection Pooling
- Enable "Use connection pooling"

**Authentication Failed:**
- Double-check password (no extra spaces)
- Make sure you're using the database password, not your Supabase account password

**Tables Not Created:**
- Check `spring.jpa.hibernate.ddl-auto=create-drop` in application.properties
- Check backend logs for errors

## Switching Back to H2

To switch back to H2 in-memory database:

1. Comment out Supabase config
2. Uncomment H2 config in `application.properties`
3. Restart backend

## Connection Pooling (Optional)

For better performance, add to `application.properties`:

```properties
# Connection Pool Settings
spring.datasource.hikari.maximum-pool-size=10
spring.datasource.hikari.minimum-idle=5
spring.datasource.hikari.connection-timeout=30000
```

## Security Note

⚠️ **Never commit your database password to Git!**

Consider using environment variables:
```properties
spring.datasource.password=${DB_PASSWORD}
```

Then set environment variable before running:
```powershell
$env:DB_PASSWORD="your_password"
```
