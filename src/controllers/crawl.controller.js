const crawlWebsite = require('../crawler/crawler');

const crawl = async (req, res) => {
    const { url, name } = req.query;

    if (!url || !name) {
        return res.status(400).json({
            message: 'url dan name wajib diisi'
        });
    }

    try {
        const result = await crawlWebsite(url, name);

        return res.json({
            message: 'Crawling berhasil',
            data: result
        });
    } catch (error) {
        return res.status(500).json({
            message: 'Error crawling',
            error: error.message
        });
    }
};

module.exports = { crawl };