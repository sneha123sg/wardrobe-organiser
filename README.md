# ReWear – Sustainable Wardrobe Organiser

ReWear is a MERN stack web application that helps users organise and manage their wardrobes digitally. Users can add and manage clothing items, track how often they wear them, and view a visual breakdown of their wardrobe by category. The application also provides a colourful interface with light and dark theme options.

## Features

- **User Authentication:** Secure registration and login using JWT authentication and bcrypt password hashing.
- **Wardrobe Management:** Add, view, update, and delete clothing items.
- **Wear Tracking:** Increment the number of times a clothing item has been worn with a single click.
- **Dashboard:** View wardrobe statistics, including total clothing items and total wears.
- **Category Distribution:** Visualise the distribution of clothing items using a pie chart.
- **Theme Selection:** Switch between light and dark themes.
- **Image Upload:** Add images to clothing items for easier identification.
- **User-specific Data:** Each user can access and manage their own wardrobe.

## Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| CSS | Styling and responsive UI |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Database |
| Mongoose | Database modelling |
| JWT | Authentication |
| Bcrypt | Password hashing |

## Project Structure

```text
ReWear/
│
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── context/
│       ├── services/
│       └── App.jsx
│
├── server/
│   ├── config/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
│   └── .env
│
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/sneha123sg/wardrobe-organiser.git
cd ReWear
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/rewear
JWT_SECRET=your_secret_key
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd client
npm install
`npm run dev`
```

### 4. Open the Application

Open the local URL displayed in your frontend terminal.

Make sure MongoDB is running or that your MongoDB connection string is valid.

## Application Workflow

1. Register an account or log in.
2. Access your personal wardrobe dashboard.
3. Add clothing items with their details and images.
4. View and manage the clothing items in your wardrobe.
5. Click the Wore it option to increment the wear count of an item.
6. View wardrobe statistics and category distribution on the dashboard.
7. Switch between light and dark themes according to your preference.

## Screenshots

### Login

![Login](./screenshots/login.png)

### Register
![Register](screenshots/register.png)

### Dashboard
![Dashboard](screenshots/dashboard.png)


![](screenshots/statistics.png)

### Add New Item
![Add new item](screenshots/add_new_item.png)

### Wardrobe
![Wardrobe](screenshots/wardrobe.png)

### Light Theme
![Light Theme](screenshots/wardrobe_light_theme.png)


## AI Development Experience – CodeZero

I used the CodeZero VS Code extension as an AI development assistant while building ReWear. It helped me understand the existing codebase, analyse application workflows, identify potential issues and improve code quality.

### Tasks Performed Using CodeZero

1. **Project Architecture Analysis:** Used CodeZero to understand the overall MERN stack architecture and trace how data flows between React components, Express routes, controllers and MongoDB.

2. **CRUD Workflow Analysis:** Analysed the implementation of wardrobe management operations, including adding, displaying, updating and deleting clothing items.

3. **Authentication Analysis:** Used CodeZero to understand the authentication workflow, including user registration, bcrypt password hashing, JWT generation and protected routes.

4. **Bug Identification:** Used CodeZero to review the codebase and identify potential issues related to API handling, input validation, error handling and database operations.

5. **Code Quality Review:** Used CodeZero to review the project structure and identify opportunities to improve code organisation, reusability and maintainability.

### How AI Assisted My Development

CodeZero was used primarily to understand and review the codebase, explore application workflows and receive suggestions for improvements. I reviewed its explanations and suggestions to understand the implementation and make development decisions.

## Future Enhancements

- Favourite clothing items.
- Search, filter, and sort wardrobe items.
- Cost-per-wear calculation.
- Clothing wear history.
- Donation and recycling tracker.

## Known Limitations
- Local uploads are not persistent across some hosting platforms; use cloud object storage for deployment.
- The application currently focuses on wardrobe organisation and basic wear tracking.


