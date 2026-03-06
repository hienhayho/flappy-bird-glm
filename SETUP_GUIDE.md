# Setup Guide - Flappy Bird Game

## Quick Setup (Recommended)

### Option 1: Using Docker (Easiest)

1. Make sure you have Docker and Docker Compose installed
2. Run:
   ```bash
   docker-compose up
   ```
3. Open your browser and go to `http://localhost:3000`

That's it! All services (MySQL, FastAPI, Next.js) will be automatically configured.

---

### Option 2: Manual Setup

#### Step 1: Database Setup

1. Install MySQL 8.0+ if not already installed
2. Start MySQL service
3. Create the database:
   ```bash
   mysql -u root -p
   ```
   ```sql
   CREATE DATABASE flappy_bird CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   EXIT;
   ```

#### Step 2: Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create a Python virtual environment:
   ```bash
   python -m venv venv
   ```

3. Activate the virtual environment:
   - **Windows:**
     ```bash
     venv\Scripts\activate
     ```
   - **macOS/Linux:**
     ```bash
     source venv/bin/activate
     ```

4. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

5. Configure environment variables:
   ```bash
   cp .env.example .env
   ```

6. Edit `.env` with your MySQL credentials:
   ```env
   DATABASE_HOST=localhost
   DATABASE_PORT=3306
   DATABASE_NAME=flappy_bird
   DATABASE_USER=root
   DATABASE_PASSWORD=your_mysql_password
   SERVER_HOST=0.0.0.0
   SERVER_PORT=8000
   ```

7. Initialize the database:
   ```bash
   python init_db.py
   ```

8. Start the backend server:
   ```bash
   python main.py
   ```

   Backend will be running at `http://localhost:8000`

#### Step 3: Frontend Setup

1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. (Optional) Configure API URL:
   ```bash
   echo "NEXT_PUBLIC_API_URL=http://localhost:8000" > .env.local
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

   Frontend will be running at `http://localhost:3000`

---

### Option 3: Using Quick Start Script

1. Make the script executable (Linux/macOS):
   ```bash
   chmod +x quick-start.sh
   ```

2. Run the script:
   ```bash
   ./quick-start.sh
   ```

3. Follow the prompts

---

## Verification

Once everything is running:

1. **Check Backend:**
   - Go to `http://localhost:8000/health`
   - Should return: `{"status": "healthy"}`

2. **Check API Documentation:**
   - Go to `http://localhost:8000/docs`
   - Should show Swagger UI with API endpoints

3. **Check Frontend:**
   - Go to `http://localhost:3000`
   - Should see the Flappy Bird home page

---

## Troubleshooting

### Backend Issues

**Error: Access denied for user**
- Check your MySQL credentials in `backend/.env`
- Make sure MySQL is running

**Error: Unknown database 'flappy_bird'**
- Run `python init_db.py` in the backend directory
- Or create the database manually (see Step 1 above)

**Error: Port 8000 already in use**
- Change `SERVER_PORT` in `backend/.env`
- Or kill the process using port 8000

### Frontend Issues

**Error: Failed to fetch**
- Make sure the backend is running
- Check `NEXT_PUBLIC_API_URL` in `frontend/.env.local`

**Error: Cannot find module**
- Run `npm install` in the frontend directory

### Database Issues

**Connection refused**
- Make sure MySQL is running:
  - **Windows:** Check Services
  - **macOS:** `brew services list`
  - **Linux:** `systemctl status mysql`

**Permission denied**
- Check your MySQL user has proper privileges
- Grant permissions if needed:
  ```sql
  GRANT ALL PRIVILEGES ON flappy_bird.* TO 'your_user'@'localhost';
  FLUSH PRIVILEGES;
  ```

---

## Development Tips

### Backend Development

- The server auto-reloads on file changes (in development mode)
- Check `http://localhost:8000/docs` for API testing
- Database queries are logged in the console

### Frontend Development

- Hot reload is enabled
- Browser DevTools can be used for debugging
- Check Console tab for any JavaScript errors

### Database Management

- View scores:
  ```sql
  SELECT * FROM scores ORDER BY score DESC LIMIT 10;
  ```

- Reset leaderboard:
  ```sql
  TRUNCATE TABLE scores;
  ```

---

## Production Deployment

For production deployment, refer to the production setup guide (TODO: add production guide).

Key considerations:
1. Use environment variables for all secrets
2. Enable HTTPS
3. Use a production WSGI server (e.g., gunicorn)
4. Build Next.js for production: `npm run build`
5. Use a process manager (e.g., PM2, systemd)
6. Set up database backups
7. Configure proper CORS settings

---

## Getting Help

If you encounter any issues:

1. Check the logs in the terminal
2. Review the error messages carefully
3. Check that all services are running
4. Verify environment variables are correct
5. Ensure firewall isn't blocking connections

Good luck and enjoy playing! 🐦