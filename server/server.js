import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import OpenAI from 'openai';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize OpenAI - will use API key from environment variable
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running' });
});

// Generate product details endpoint
app.post('/api/generate-product', async (req, res) => {
  try {
    const { productName, category } = req.body;

    if (!productName || !category) {
      return res.status(400).json({ 
        error: 'Product name and category are required' 
      });
    }

    // Check if API key is configured
    if (!process.env.OPENAI_API_KEY) {
      return res.status(500).json({ 
        error: 'OpenAI API key not configured. Please set OPENAI_API_KEY in .env file' 
      });
    }

    // Call OpenAI API to generate product details
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: "You are a helpful assistant that generates engaging product card details. Respond only with valid JSON containing title, description, and keywords array."
        },
        {
          role: "user",
          content: `Generate product card details for a ${category} product named "${productName}". Return JSON with:
- title: A catchy, concise product title (max 60 characters)
- description: A compelling 2-3 sentence description highlighting key benefits (max 150 characters)
- keywords: An array of 4-6 relevant keywords/tags

Example format:
{
  "title": "Premium Product Title",
  "description": "Brief engaging description that highlights the main benefits and features.",
  "keywords": ["keyword1", "keyword2", "keyword3", "keyword4"]
}`
        }
      ],
      temperature: 0.8,
      max_tokens: 300
    });

    // Parse the AI response
    const aiResponse = completion.choices[0].message.content;
    let productDetails;

    
    try {
      // Try to parse as JSON
      productDetails = JSON.parse(aiResponse);
    } catch (parseError) {
      // If parsing fails, extract information manually
      console.error('Failed to parse AI response as JSON:', aiResponse);
      return res.status(500).json({ 
        error: 'Failed to generate valid product details' 
      });
    }

    // Validate the response has required fields
    if (!productDetails.title || !productDetails.description || !productDetails.keywords) {
      return res.status(500).json({ 
        error: 'Invalid product details generated' 
      });
    }
    
    // Ensure keywords is always an array
    if (!Array.isArray(productDetails.keywords)) {
      productDetails.keywords = [];
    }

    res.json(productDetails);

  } catch (error) {
    console.error('Error generating product details:', error);
    res.status(500).json({ 
      error: 'Failed to generate product details',
      details: error.message 
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`OpenAI API Key configured: ${process.env.OPENAI_API_KEY ? 'Yes' : 'No'}`);
});
