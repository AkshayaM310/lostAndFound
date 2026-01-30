# College Lost & Found System

A MERN stack application for managing lost and found items on campus.

## Features 
- Report lost items with images and descriptions
- Report found items to help owners
- Browse all lost/found items
- Contact information for item recovery
- Image upload support

## Setup Instructions

### Prerequisites
- Node.js installed
- MongoDB installed and running

### Backend Setup
1. Navigate to backend folder:
   ```
   cd backend
   npm install
   ```

2. Start MongoDB service

3. Start backend server:
   ```
   npm run dev
   ```

### Frontend Setup
1. Navigate to frontend folder:
   ```
   cd frontend
   npm install
   ```

2. Start React app:
   ```
   npm start
   ```

### Usage
1. Open http://localhost:3000
2. Click "Report Item" to add lost/found items
3. Upload images and provide detailed descriptions
4. Browse items using the filter dropdown
5. Contact owners using provided contact information

## API Endpoints
- GET /api/items - Get all items
- GET /api/items?type=lost - Get lost items only
- GET /api/items?type=found - Get found items only
- POST /api/items - Add new item (with image upload)
- PATCH /api/items/:id - Update item status