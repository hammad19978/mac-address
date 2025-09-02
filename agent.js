const express = require('express');
const macaddress = require('macaddress');
const cors = require('cors');

const app = express();
const PORT = 4000;

app.use(cors());

app.get('/mac', async (req, res) => {
  try {
    const mac = await macaddress.one();
    res.json({ mac });
  } catch (error) {
    res.status(500).json({ error: 'Unable to get MAC address' });
  }
});

app.listen(PORT, () => {
  console.log(`MAC Agent running at http://localhost:${PORT}`);
});
