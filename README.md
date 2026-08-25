# Guhan Hotel Booking Website

A modern, responsive hotel booking website for discovering and booking hotels across Tamil Nadu.

**Developed by Guhan**  
Email: guhanvikas@gmail.com  
Mobile: +91 70107 97593

## Project Highlights

- Animated hotel/travel-inspired hero background
- Tamil Nadu city and destination search
- Hotel cards with ratings, prices and facilities
- Search and filter interface
- Hotel details and room selection
- Booking form with instant confirmation
- My Bookings section
- Responsive design for mobile, tablet and desktop
- Admin dashboard UI
- Flask REST API starter
- NestJS API starter
- MongoDB-ready data structure
- Vercel-ready frontend configuration

## Technology Stack

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- Python Flask
- NestJS

### Database
- MongoDB

## Demo Data

This portfolio project uses demo hotel data. It does not claim to contain every real hotel in Tamil Nadu. Real hotel listings should only be added using authorized/public data or hotel-owner submissions.

## Main Tamil Nadu Destinations

Chennai, Coimbatore, Madurai, Trichy, Salem, Thanjavur, Tirunelveli, Erode, Vellore, Ooty, Kodaikanal, Kanyakumari and Rameswaram.

## Run Frontend Locally

Open `frontend/index.html` directly in a browser, or use VS Code Live Server.

## Run Flask API

```bash
cd backend/flask-api
python -m venv venv
# Windows
venv\Scripts\activate
# macOS/Linux
source venv/bin/activate
pip install -r requirements.txt
python app.py
```

The API starts at `http://localhost:5000`.

## Run NestJS API

```bash
cd backend/nestjs-api
npm install
npm run start:dev
```

The API starts at `http://localhost:3000`.

## MongoDB

Create a MongoDB database named:

`guhan_hotel_booking`

Suggested collections:

- users
- hotels
- rooms
- bookings
- reviews
- admins

For a real production deployment, store the MongoDB connection string in environment variables.

## Vercel Deployment

The included `vercel.json` is prepared for the frontend static deployment.

Recommended GitHub structure:

```text
Guhan-Hotel-Booking-Website/
├── frontend/
├── backend/
│   ├── flask-api/
│   └── nestjs-api/
├── database/
├── docs/
├── vercel.json
└── README.md
```

### GitHub

```bash
git init
git add .
git commit -m "Initial Guhan Hotel Booking Website"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

Then import the GitHub repository into Vercel and set the project root to `frontend` if you want the static frontend deployed separately.

## Important Production Notes

- Add real authentication before accepting real users.
- Never store passwords as plain text.
- Use hashed passwords and secure sessions/JWT.
- Use environment variables for database credentials.
- Add a real payment gateway only after completing server-side validation.
- Add authorized hotel inventory before publishing real hotel availability.
- Add HTTPS and proper input validation.

## Developer

**Guhan**  
BE Computer Science and Engineering  
Email: guhanvikas@gmail.com  
Mobile: +91 70107 97593
