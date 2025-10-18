MovieMate Project Documentation


1. Project Overview

    MovieMate is a full-stack movie discovery and tracking platform. It allows users to explore movies, view details, track favorites, and manage watchlists. The platform provides personalized recommendations and an interactive dashboard for movie enthusiasts.


    Purpose:
    To offer a centralized system for movie lovers to browse, organize, and track movies efficiently.


    Key Features:

    Movie search and discovery

    Movie details (rating, description, release date)

    Favorite movies and watchlist management

    Personalized recommendations

    Interactive dashboard and visual analytics


2. Technology Stack

    Frontend:

    React.js

        HTML5, CSS3, JavaScript

        Axios for API requests

        Tailwind CSS / Custom CSS

    Backend:

        Python (Flask)

        Flask-CORS for cross-origin requests

        SQLite

    Other Tools:

        Git & GitHub for version control

        Postman for API testing

        Virtual Environment (venv) for Python dependencies

        TMDB API for movie data


3. Project Structure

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



4. Setup Instructions
    Backend Setup

        1. Navigate to the backend folder:

            cd moviemate/backend


        2. Create and activate a virtual environment:

            python -m venv venv
            # Windows
            venv\Scripts\activate
            # Linux/Mac
            source venv/bin/activate


        3. Install dependencies:

            pip install -r requirements.txt


        4. Run the backend server:

            python app.py


            The backend will run at http://127.0.0.1:5000.



    Frontend Setup


        1. Navigate to the frontend folder:

            cd moviemate/frontend


        2. Install dependencies:

            npm install


        3. Run the frontend server:

            npm start

            the frontend will open at http://localhost:3000.


5. Features in Detail

    Movie Discovery: Search and browse movies by name, genre, or popularity.

    Movie Details: View detailed information including ratings, overview, release date, and cast.

    Favorites & Watchlist: Save favorite movies and create watchlists for future viewing.

    Recommendations: Personalized movie suggestions based on watch history.

    Dashboard & Visualization: See your movie activity and trends over time.



6. Future Enhancements

    User authentication and profiles

    Movie rating and review system

    Gamification (badges for watching movies)

    Mobile application support

    Integration with external streaming services


7. Contributors

    Yesudas K B – Full Stack Developer


8. References & Resources

    Flask Documentation: https://flask.palletsprojects.com

    React Documentation: https://reactjs.org/docs/getting-started.html

    TMDB API Documentation: https://developers.themoviedb.org/3