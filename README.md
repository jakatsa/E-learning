E-Learning Platform

This is an E-Learning Platform built with Django and Django REST Framework (DRF).
It provides APIs for managing courses, users, and authentication (JWT-based).

Features

User authentication with JWT (access + refresh tokens)

Course management (create, update, list courses)

Secure API endpoints using Django REST Framework

Cross-Origin support with CORS

SQLite database (default) with support for Postgres/MySQL

Modular structure for easy scaling

Tech Stack

Python 3

Django

Django REST Framework

SimpleJWT
for authentication

SQLite
(default DB)

Installation

1.Clone the repository
git clone https://github.com/yourusername/elearning.git
cd elearning

2.Create and activate a virtual environment
python -m venv venv
source venv/bin/activate # Mac/Linux
venv\Scripts\activate # Windows

3.Install dependencies
pip install -r requirements.txt

4.Create a .env file

5.Run migrations

6.Run the server
