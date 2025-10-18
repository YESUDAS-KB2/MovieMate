# MovieMate

MovieMate is a web application that allows users to explore movies, view details, and get recommendations. It fetches data from The Movie Database (TMDb) API and provides an interactive and user-friendly interface.

---

## 🚀 Setup Steps

Backend 

1. Navigate to the backend folder:
   ```bash
   cd backend

2. Install required dependencies:

    pip install -r requirements.txt

3. Start the backend server:

    python app.py

    The backend will run at: http://127.0.0.1:5000

Frontend

1. Navigate to the frontend folder:

    cd frontend

2. Install Node.js dependencies:

    npm install

3. Start the React development server:

    npm start

    The frontend will run at: http://localhost:3000

4. Open your browser and explore movies!



🌟 Features

Search Movies – Search movies by title using TMDb API.

View Movie Details – See movie overview, release date, rating, and poster.

Top Trending Movies – Browse trending movies of the week.

Movie Recommendations – Get related movie suggestions.

Responsive Design – Works seamlessly on desktop and mobile devices.

Interactive UI – Smooth user experience with React components.

🧰 Tech Stack

Frontend: React, Axios, CSS

Backend: Python Flask / Node.js (if used)

API: TMDb API

Other Libraries: Recharts, React Router



📂 Project Structure


MovieMate/
├─ backend/          
│  ├─ app.py
|  ├─database.py
│  ├─ requirements.txt
│  └─ ...
├─ frontend/         # React frontend
│  ├─ src/
|  ├    ├─ components/
|  ├       ├─Header.jsx
|  ├       ├─MovieCard.jsx
|  ├       ├─MovieForm.jsx
|  ├       ├─MovieItem.jsx
|  ├       ├─MovieList.jsx
|  ├       ├─Navbar.jsx
│  ├─ package.json
│  └─ ...
├─ README.md         # Project documentation
└─ Demo.mp4          # demo video


📄 License

This project is for educational purposes. For reuse or commercial use, please contact the developer.