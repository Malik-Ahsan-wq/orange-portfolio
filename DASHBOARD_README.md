# Portfolio Dashboard

A fully functional admin dashboard for managing your portfolio website.

## 🚀 Features

### Authentication
- Secure login system with JWT tokens
- Protected routes for admin access
- Session management

### Dashboard Overview
- Contact statistics (total, new, read, replied)
- Quick action buttons
- Real-time data updates

### Contact Management
- View all contact form submissions
- Update message status (new/read/replied)
- Delete unwanted messages
- View detailed message information
- Email integration tracking

### Project Management
- Add new projects with full details
- Edit existing projects
- Delete projects
- Upload project images
- Set featured projects
- Categorize projects (web, mobile, desktop, other)
- Technology tags management

### Skills Management
- Add technical skills
- Set proficiency levels (0-100%)
- Categorize skills (frontend, backend, database, tools, other)
- Custom colors and icons
- Visual progress bars

## 🛠️ Setup Instructions

### 1. Run Setup Script
```bash
# Run the setup script to install dependencies and create admin user
setup-dashboard.bat
```

### 2. Manual Setup (Alternative)
```bash
# Install backend dependencies
cd backend
npm install

# Create admin user
npm run create-admin

# Install frontend dependencies
cd ..
npm install
```

### 3. Start the Application
```bash
# Terminal 1: Start backend
cd backend
npm run dev

# Terminal 2: Start frontend
npm start
```

## 🔐 Dashboard Access

- **URL**: http://localhost:3000/admin/login
- **Username**: admin
- **Password**: admin123

**⚠️ Important**: Change the default password after first login!

## 📱 Dashboard Features

### Navigation
- Clean sidebar navigation
- Tab-based interface
- Responsive design
- Mobile-friendly

### Data Management
- Real-time CRUD operations
- Form validation
- Success/error notifications
- Confirmation dialogs for deletions

### Security
- JWT token authentication
- Protected API routes
- Automatic token refresh
- Secure logout functionality

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/login` - Admin login
- `POST /api/auth/create-admin` - Create admin user

### Dashboard Stats
- `GET /api/contact/stats` - Get contact statistics

### Contact Management
- `GET /api/contact` - Get all contacts (protected)
- `PATCH /api/contact/:id/status` - Update contact status (protected)
- `DELETE /api/contact/:id` - Delete contact (protected)

### Project Management
- `GET /api/projects` - Get all projects (public)
- `POST /api/projects` - Create project (protected)
- `PUT /api/projects/:id` - Update project (protected)
- `DELETE /api/projects/:id` - Delete project (protected)

### Skills Management
- `GET /api/skills` - Get all skills (public)
- `POST /api/skills` - Create skill (protected)
- `PUT /api/skills/:id` - Update skill (protected)
- `DELETE /api/skills/:id` - Delete skill (protected)

## 🎨 UI Components

### Dashboard Stats
- Statistics cards with icons
- Color-coded metrics
- Quick action buttons

### Data Tables
- Sortable columns
- Status indicators
- Action buttons
- Pagination support

### Forms
- Input validation
- File upload support
- Rich text editing
- Color pickers
- Range sliders

### Modals
- Confirmation dialogs
- Detail views
- Form overlays
- Responsive design

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token authentication
- Protected API routes
- Input validation
- XSS protection
- CORS configuration
- Rate limiting

## 📊 Database Schema

All models include automatic timestamps (createdAt, updatedAt).

### Admin Model
```javascript
{
  username: String (unique, required),
  password: String (hashed, required)
}
```

### Contact Model
```javascript
{
  name: String (required),
  email: String (required, validated),
  message: String (required),
  status: String (enum: 'new', 'read', 'replied'),
  ipAddress: String,
  userAgent: String
}
```

### Project Model
```javascript
{
  title: String (required),
  description: String (required),
  technologies: [String],
  githubUrl: String,
  liveUrl: String,
  image: String,
  featured: Boolean,
  category: String (enum)
}
```

### Skill Model
```javascript
{
  name: String (required),
  category: String (enum),
  proficiency: Number (1-100),
  icon: String,
  color: String
}
```

## 🚀 Deployment Notes

### Environment Variables
Make sure to set these in production:
- `JWT_SECRET` - Strong secret key for JWT tokens
- `MONGODB_URI` - MongoDB connection string
- `FRONTEND_URL` - Frontend URL for CORS

### Security Recommendations
1. Change default admin password
2. Use strong JWT secret
3. Enable HTTPS in production
4. Set up proper CORS origins
5. Configure rate limiting
6. Regular security updates

## 📞 Support

For issues or questions about the dashboard:
- Check the console for error messages
- Verify MongoDB connection
- Ensure all environment variables are set
- Check network requests in browser dev tools

---

**Built with ❤️ by Ahsan Malik**