// server.js
import express from 'express';
import fetch from 'node-fetch';  

const app = express();
const port = 3000;

app.use(express.json());


app.get("/nasa", async (req, res) => {
  try {
    const apiKey = "DEMO_KEY"; 
    const url = `https://api.nasa.gov/planetary/apod?api_key=${apiKey}`;

    const response = await fetch(url);
    const data = await response.json();

    res.status(200).json({
      success: true,
      nasaData: data
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching NASA API",
      error: error.message
    });
  }
});


app.get("/", (req, res) => {
  res.json({ message: `Hello, node app is  working` });
});

// Start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
