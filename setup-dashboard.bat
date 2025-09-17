@echo off
echo Setting up Portfolio Dashboard...
echo.

echo Installing backend dependencies...
cd backend
call npm install
echo.

echo Creating admin user...
call npm run create-admin
echo.

echo Installing frontend dependencies...
cd ..
call npm install
echo.

echo Setup complete!
echo.
echo Dashboard Access:
echo URL: http://localhost:3000/admin/login
echo Username: admin
echo Password: admin123
echo.
echo To start the application:
echo 1. Start backend: cd backend && npm run dev
echo 2. Start frontend: npm start
echo.
pause