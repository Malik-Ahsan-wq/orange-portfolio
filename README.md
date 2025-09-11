# Ahsan Malik - Full Stack Portfolio

A professional full-stack portfolio website built with React.js, Node.js, Express, and MongoDB.

## 🚀 Features

### Frontend
- **Modern React.js** with hooks and functional components
- **Responsive Design** with Tailwind CSS
- **Smooth Animations** with AOS library
- **Professional UI/UX** with glassmorphism effects
- **Toast Notifications** for user feedback
- **Dynamic Content** loaded from backend API

### Backend
- **Node.js & Express.js** RESTful API
- **MongoDB** database with Mongoose ODM
- **Email Integration** with Nodemailer
- **Input Validation** with express-validator
- **Security** with Helmet and CORS
- **Rate Limiting** for API protection

### Database Features
- **Contact Form** submissions saved to MongoDB
- **Projects Management** with CRUD operations
- **Skills Management** with categories and proficiency levels
- **Data Validation** and error handling

## 🛠️ Technologies Used

### Frontend
- React.js 18
- Tailwind CSS 3
- React Router DOM
- Axios for API calls
- React Toastify
- AOS (Animate On Scroll)
- React Icons

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- Nodemailer
- Express Validator
- Helmet (Security)
- CORS
- Rate Limiting

## 📦 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud)
- Git

### 1. Clone Repository
```bash
git clone https://github.com/Malik-Ahsan-wq/portfolio
cd portfolio
```

### 2. Install Dependencies
```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
npm install
cd ..
```

### 3. Environment Setup

#### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:5000/api
```

#### Backend (backend/.env)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/portfolio
FRONTEND_URL=http://localhost:3000
JWT_SECRET=your_jwt_secret_here
EMAIL_USER=ahsanmalikking57@gmail.com
EMAIL_PASS=your_gmail_app_password
```

### 4. Database Setup
```bash
# Seed database with sample data
npm run seed
```

### 5. Run Application
```bash
# Run both frontend and backend
npm run dev

# Or run separately:
# Frontend: npm start
# Backend: npm run server
```

## 📧 Email Configuration

1. Enable 2-Factor Authentication in Gmail
2. Generate App Password in Google Account settings
3. Add the App Password to `EMAIL_PASS` in backend/.env

## 🗄️ Database Schema

### Contact Model
```javascript
{
  name: String (required),
  email: String (required, validated),
  message: String (required),
  status: String (enum: 'new', 'read', 'replied'),
  ipAddress: String,
  userAgent: String,
  timestamps: true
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
  category: String (enum),
  timestamps: true
}
```

### Skill Model
```javascript
{
  name: String (required),
  category: String (enum),
  proficiency: Number (1-100),
  icon: String,
  color: String,
  timestamps: true
}
```

## 🔧 API Endpoints

### Contact Routes
- `POST /api/contact/submit` - Submit contact form
- `GET /api/contact` - Get all contacts
- `PATCH /api/contact/:id/status` - Update contact status

### Project Routes
- `GET /api/projects` - Get all projects
- `POST /api/projects` - Create project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Skill Routes
- `GET /api/skills` - Get all skills
- `POST /api/skills` - Create skill

## 🚀 Deployment

### Frontend (Netlify/Vercel)
1. Build the project: `npm run build`
2. Deploy the `build` folder
3. Set environment variables in deployment platform

### Backend (Heroku/Railway)
1. Deploy the `backend` folder
2. Set environment variables
3. Connect to MongoDB Atlas

## 📱 Features Overview

### Contact Form
- ✅ Real-time validation
- ✅ Email notifications
- ✅ Database storage
- ✅ Loading states
- ✅ Error handling
- ✅ Success feedback

### Portfolio Management
- ✅ Dynamic project loading
- ✅ Skill categorization
- ✅ Featured projects
- ✅ Responsive design
- ✅ Professional animations

### Security Features
- ✅ Input validation
- ✅ Rate limiting
- ✅ CORS protection
- ✅ Helmet security headers
- ✅ Environment variables

## 📞 Contact

- **Email**: ahsanmalikking57@gmail.com
- **GitHub**: https://github.com/Malik-Ahsan-wq
- **LinkedIn**: https://www.linkedin.com/in/ahsan-bashir-618339361/

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

**Built with ❤️ by Ahsan Malik**