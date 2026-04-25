const express = require('express');
const crawlRoutes = require('./routes/crawl.route');

const app = express();
const PORT = 3000;

app.use('/api', crawlRoutes);

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});