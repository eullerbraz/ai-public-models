const express = require('express');

const cors = require('cors');

const { translate } = require('./models/api');

const Translator = require('./models/Translator');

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

app.post('/translate', async (req, res) => {
  const { text } = req.body;

  res.send({ translated_text: await translate(text) });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
