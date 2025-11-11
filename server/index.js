const express = require('express');

const cors = require('cors');

const app = express();

const PORT = process.env.PORT || 3000;

app.use(
  cors({
    origin: 'http://localhost:5173',
  })
);

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.post('/translate', (req, res) => {
  res.send({ translated_text: 'Texto traduzido de exemplo' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
