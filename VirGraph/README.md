# VirGraph - Data Visualization Dashboard

A full-stack data visualization dashboard built with Node.js, Express, MongoDB, and React.js.

## Features

- Load data from JSON into MongoDB
- RESTful API for data fetching with filters
- Vuexy-inspired responsive UI
- Interactive charts using Chart.js
- Dynamic filters for various data fields
- Summary cards and visualizations

## Setup

1. Ensure MongoDB is installed and running locally.

2. Place the `jsondata.json` file in the root of the VirGraph directory.

3. Install backend dependencies:
   ```
   cd VirGraph/backend
   npm install
   ```

4. Load data into MongoDB:
   ```
   node loadData.js
   ```

5. Start the backend server:
   ```
   npm start
   ```

6. Install frontend dependencies:
   ```
   cd ../frontend
   npm install
   ```

7. Start the frontend:
   ```
   npm start
   ```

8. Open http://localhost:3000 in your browser.

## API Endpoints

- GET /api/data - Fetch data with optional query parameters for filtering

## Technologies Used

- Backend: Node.js, Express, MongoDB, Mongoose
- Frontend: React, Chart.js, Axios
- Styling: CSS (Vuexy-inspired)
