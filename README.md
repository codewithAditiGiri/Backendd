# Backend Authentication & Authorization API

This is a backend REST API built using Node.js and Express that provides secure
authentication and authorization functionality.

## 🚀 Features
- User Signup & Signin
- JWT-based Authentication
- Protected Routes
- Password Hashing
- Role-based Access (Admin / User)
- Secure API structure

## 🛠 Tech Stack
- Node.js
- Express.js
- MongoDB
- JWT (JSON Web Tokens)
- bcrypt

## 📂 Project Structure
controllers/
middlewares/
models/
routers/
utils/
index.js
package.json

bash
Copy code

## ⚙️ Installation & Setup

1. Clone the repository
```bash
git clone https://github.com/codewithAditiGiri/Backendd.git
Install dependencies

bash
Copy code
npm install
Create a .env file and add:

env
Copy code
PORT=8000
MONGO_URI=your_mongodb_connection_string
TOKEN_SECRET=your_secret_key
Run the project

bash
Copy code
npm run dev
🔐 API Endpoints (Example)
POST /api/auth/signup

POST /api/auth/signin

POST /api/auth/signout

📌 Purpose
This project was built for learning and practicing backend authentication,
authorization, and secure API development.

👩‍💻 Author
Aditi Giri
GitHub: https://github.com/codewithAditiGiri







