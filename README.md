# EventHub — Online Event Registration System (MERN Stack)

A cloud-based event registration web application built with MongoDB, Express.js, React.js, and Node.js.

## 📁 Project Structure

```
event-registration-system/
├── server/
│   ├── config/db.js
│   ├── models/Registration.js
│   ├── routes/registrationRoutes.js
│   ├── controllers/registrationController.js
│   └── server.js
├── client/
│   ├── public/index.html
│   ├── src/
│   │   ├── components/Navbar.js
│   │   ├── components/EventCard.js
│   │   ├── pages/Home.js
│   │   ├── pages/RegistrationForm.js
│   │   ├── pages/Success.js
│   │   ├── pages/Registrations.js
│   │   ├── App.js
│   │   ├── App.css
│   │   └── index.js
│   └── package.json
├── package.json
└── .env
```

## ⚙️ Setup Instructions

### 1. Configure .env
```
MONGO_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/eventdb
PORT=3000
```

### 2. Install root dependencies
```bash
npm install
```

### 3. Install client dependencies & build
```bash
cd client && npm install
cd ..
npm run build
```

### 4. Start the server
```bash
node server/server.js
```

Open: `http://localhost:3000` or `http://<ec2-public-ip>:3000`

## 🔌 API Endpoints

| Method | Endpoint           | Description              |
|--------|--------------------|--------------------------|
| POST   | /api/register      | Submit a registration    |
| GET    | /api/registrations | Fetch all registrations  |

## 🚀 AWS EC2 Deployment Steps

1. Launch EC2 (Ubuntu/Amazon Linux), open port **3000** in Security Group
2. SSH into instance and install Node.js (v18+)
3. Clone repo: `git clone <your-repo-url>`
4. Follow Setup steps above
5. Access app at `http://<public-ip>:3000`

## 📄 Schema

```js
{
  name: String,       // required
  email: String,      // required
  phone: String,      // required
  eventName: String,  // required
  date: Date          // auto-set
}
```
