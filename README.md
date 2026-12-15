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


## AI Tool Usage

AI tools were used as development assistants during the project.

The following activities can be documented based on the work actually performed:

- Used AI assistance to understand the project requirements and plan the application structure.
- Used AI assistance to debug errors and improve code readability.
- Used AI assistance to refine UI layouts and improve the user experience.
- Used AI assistance to understand API integration and authentication-related concepts.

**Code0 VS Code Extension:** Add 3–5 specific activities you personally completed using Code0, such as codebase exploration, understanding component relationships, debugging, or reviewing generated suggestions. Only include activities you actually performed.

## Future Enhancements

- Favourite clothing items.
- Search, filter, and sort wardrobe items.
- Cost-per-wear calculation.
- Clothing wear history.
- Donation and recycling tracker.

## Known Limitations
- Local uploads are not persistent across some hosting platforms; use cloud object storage for deployment.
- The application currently focuses on wardrobe organisation and basic wear tracking.


## Code0 / CodeZero AI development experience
CodeZero is a VS Code engineering workspace. It helps developers understand repositories, inspect dependencies and Git history, map a feature, plan changes and work with a compatible coding agent. It does not replace the developer's understanding or independently guarantee correctness.

During this project, document the real work you do with CodeZero. Suggested activities:
1. Ask it to explain the route → controller → model flow for the wardrobe feature; independently trace the code.
2. Ask it to review the Mongoose schema and ownership rules; verify that every query uses the authenticated user's ID.
3. Ask it to help plan image upload; independently test file type/size handling and the returned URL.
4. Ask it to review JWT middleware; test missing, malformed and expired tokens.
5. Ask it to identify edge cases for wear tracking; reproduce and verify fixes.

For each activity, record the prompt, what CodeZero suggested, what you checked yourself, and the actual outcome. Do not claim an activity was performed until you have done it.
