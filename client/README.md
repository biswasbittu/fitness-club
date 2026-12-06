# 🏋️ Fitness Club

A modern, responsive gym and fitness management website built with the **MERN stack**. Features a dark glassmorphism design, smooth animations and a fully responsive layout for mobile, tablet, laptop and large screens.

> 🚧 **Status:** Under active development. The public Home page is complete. Authentication, backend and dashboards are coming soon.

## 🔗 Live Demo

Coming soon

## 📸 Screenshots

Screenshots will be added here.

## ✨ Features

### ✅ Completed
- Fully responsive layout (mobile, tablet, laptop, large screens)
- Glassmorphism navbar with mobile hamburger menu
- Hero image slider with fade effect, per-slide animations and arrow controls
- Animated stats counter
- "Why Choose Us" section with hover effects
- Popular classes cards
- Poster banners with slide-in animation
- Trainers slider (1 to 4 cards depending on screen size)
- Pricing section with Monthly / Yearly toggle
- Reviews slider with star ratings
- Footer with quick links, opening hours and contact details
- Custom 404 page
- Nested routing with a shared layout (Navbar + Outlet + Footer)

### 🚧 Coming Soon
- Classes page with category filters and schedule
- Trainers page
- Interactive BMI calculator
- Contact and free trial form
- Firebase authentication (Email/Password and Google Sign-In)
- Private and Admin protected routes
- User dashboard (profile, bookings, reviews)
- Admin dashboard (stats, manage trainers and classes, approve or cancel bookings)
- Node.js, Express and MongoDB backend with REST API

## 🛠️ Tech Stack

**Frontend**
- React 19 with Vite
- React Router (data router with nested routes)
- Tailwind CSS v4 with a custom theme
- Framer Motion (animations)
- Swiper (sliders)
- React Icons

**Planned**
- Firebase Authentication
- Node.js, Express.js, MongoDB (Mongoose)
- Axios, React Hot Toast, SweetAlert2

## 📁 Project Structure

```
fitness-club/
└── client/
    └── src/
        ├── assets/       # images
        ├── components/   # reusable UI sections (Navbar, Hero, Footer...)
        ├── data/         # sample data (will move to MongoDB)
        ├── layouts/      # page layouts
        ├── pages/        # route pages
        ├── routes/       # router configuration
        ├── index.css     # Tailwind and theme tokens
        └── main.jsx      # app entry
```

## 🚀 Getting Started

**Prerequisites:** Node.js 22 or newer and npm.

```bash
# 1. Clone the repository
git clone https://github.com/biswasbittu/fitness-club.git

# 2. Go to the client folder
cd fitness-club/client

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Open `http://localhost:5173` in your browser.

## 🗺️ Roadmap

- [x] Project setup and routing
- [x] Home page
- [x] 404 page
- [ ] Classes, Trainers, BMI and Contact pages
- [ ] Firebase authentication
- [ ] Backend API and database
- [ ] User and Admin dashboards
- [ ] Deployment

## 👤 Author

**Bittu**
GitHub: [@biswasbittu](https://github.com/biswasbittu)

## 📄 License

This project is built for learning and portfolio purposes.