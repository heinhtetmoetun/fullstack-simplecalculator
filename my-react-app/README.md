# Calculator Full-Stack App

A simple calculator application with a Node.js backend API and React frontend.

## Backend Setup

1. Navigate to the server directory:
   \`\`\`bash
   cd server
   \`\`\`

2. Install dependencies (if any):
   \`\`\`bash
   npm install
   \`\`\`

3. Start the server:
   \`\`\`bash
   npm run dev
   \`\`\`

The server will run on http://localhost:3000

## Frontend Setup

The frontend is built with Next.js and will run on http://localhost:3001 (or next available port).

## API Endpoints

- `GET /add?num1=1&num2=2` - Addition
- `GET /subtract?num1=1&num2=2` - Subtraction  
- `GET /multiply?num1=1&num2=2` - Multiplication
- `GET /divide?num1=1&num2=2` - Division (handles division by zero)

## Features

- Clean, responsive UI with shadcn/ui components
- Real-time API communication
- Error handling for invalid inputs and server errors
- Division by zero protection
- Loading states for better UX
