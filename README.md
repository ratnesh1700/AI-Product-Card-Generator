# AI Product Card Generator

An intelligent web application that generates engaging product card details (title, description, and keywords) using AI and displays them in a beautifully styled interface.

## 🎯 Features

- **AI-Powered Content Generation**: Uses OpenAI's GPT-3.5 to create compelling product descriptions
- **Interactive Form**: Simple input form for product name and category
- **Real-time Generation**: Instant product card creation with loading states
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Modern UI/UX**: Clean, gradient-based design with smooth animations

## 🏗️ Architecture

### Frontend (React + Vite)
- **React 18**: Modern functional components with hooks
- **State Management**: Simple useState hooks for managing application state
- **Component Structure**:
  - `App.jsx`: Main application component handling state and API calls
  - `ProductForm.jsx`: Form component for user input
  - `ProductCard.jsx`: Display component for generated product details
- **Styling**: Custom CSS with animations and responsive design

### Backend (Node.js + Express)
- **Express Server**: RESTful API server
- **OpenAI Integration**: Direct integration with OpenAI's GPT-3.5-turbo model
- **CORS Enabled**: Cross-origin resource sharing for frontend-backend communication
- **Error Handling**: Comprehensive error handling and validation

## 🎨 Design Choices

### Why React?
- **Component-Based**: Modular architecture makes the code maintainable and reusable
- **Virtual DOM**: Efficient rendering for smooth user experience
- **Hooks**: Simple state management without complex setups
- **Vite**: Lightning-fast development server and build tool

### UI/UX Decisions
- **Gradient Theme**: Purple gradient (667eea → 764ba2) creates a modern, premium feel
- **Card-Based Layout**: Clean separation between input form and output display
- **Loading States**: Visual feedback during AI generation for better UX
- **Error Handling**: User-friendly error messages for API failures
- **Animations**: Smooth transitions make the interface feel responsive and polished

### AI Integration Details

#### Where AI is Used
The AI (OpenAI GPT-3.5) is integrated at the backend level through a REST API endpoint (`/api/generate-product`).

**Process Flow**:
1. User enters product name and category in the form
2. Frontend sends POST request to backend with product details
3. Backend constructs a prompt for OpenAI with specific formatting instructions
4. OpenAI generates structured JSON with title, description, and keywords
5. Backend validates and returns the JSON response
6. Frontend displays the data in a styled product card

**AI Prompt Strategy**:
- System message defines the assistant's role as a product detail generator
- User message includes the product name, category, and specific format requirements
- Temperature set to 0.8 for creative yet relevant responses
- Max tokens limited to 300 for concise output
- JSON format enforced for structured data

**Why Backend Integration**?
- **Security**: API keys remain secure on the server
- **Control**: Better error handling and validation
- **Flexibility**: Easy to switch AI providers or add caching
- **Rate Limiting**: Can implement usage controls at the server level

## 📦 Project Structure

```
ai-product-card-generator/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── ProductForm.jsx
│   │   │   ├── ProductForm.css
│   │   │   ├── ProductCard.jsx
│   │   │   └── ProductCard.css
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
├── server/                 # Express backend
│   ├── server.js
│   ├── package.json
│   ├── .env.example
│   └── .env               # (create this with your API key)
└── README.md
```

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

### Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd ai-product-card-generator
   ```

2. **Set up the Backend**
   ```bash
   cd server
   npm install
   ```

3. **Configure Environment Variables**
   ```bash
   # Create .env file in the server directory
   cp .env.example .env
   ```
   
   Edit `.env` and add your OpenAI API key:
   ```
   OPENAI_API_KEY=your_actual_api_key_here
   PORT=3001
   ```

4. **Set up the Frontend**
   ```bash
   cd ../client
   npm install
   ```

### Running the Application

You'll need two terminal windows:

**Terminal 1 - Start the Backend Server:**
```bash
cd server
npm start
```
Server will run on http://localhost:3001

**Terminal 2 - Start the Frontend:**
```bash
cd client
npm run dev
```
Frontend will run on http://localhost:5173

### Using the Application

1. Open your browser and navigate to http://localhost:5173
2. Enter a product name (e.g., "Wireless Headphones")
3. Enter a category (e.g., "Electronics")
4. Click "✨ Generate Details"
5. Watch as AI creates a compelling product card with:
   - An engaging title
   - A descriptive 2-3 sentence description
   - 4-6 relevant keywords/tags

## 🧪 Testing

1. **Test with various product types**:
   - Electronics: "Smart Watch" - "Wearable Tech"
   - Fashion: "Leather Jacket" - "Apparel"
   - Food: "Organic Coffee" - "Beverages"

2. **Test error handling**:
   - Try submitting without filling fields
   - Stop the backend server and test frontend error handling

3. **Test responsive design**:
   - Resize browser window
   - Test on mobile devices

## 🛠️ Technology Stack

### Frontend
- React 18
- Vite 5
- CSS3 (Custom styling with animations)

### Backend
- Node.js
- Express 4
- OpenAI API (GPT-3.5-turbo)
- CORS
- dotenv

## 🔒 Security Considerations

- API keys are stored in environment variables (never committed to version control)
- Backend validates all incoming requests
- CORS is configured to prevent unauthorized access
- Error messages don't expose sensitive information

## 🚧 Future Enhancements

- Add product image generation using DALL-E
- Implement caching to reduce API calls
- Add ability to regenerate or edit details
- Save favorite product cards
- Export product cards as images or PDF
- Support for multiple languages
- Batch product card generation

## 📄 License

This project is open source and available for educational purposes.

## 👤 Author

Created as part of INT. Assignment 2

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements.

---

**Note**: Remember to never commit your `.env` file with actual API keys to version control!
