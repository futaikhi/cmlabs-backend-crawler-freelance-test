const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

const crawlWebsite = async (url, filename) => {
    const browser = await puppeteer.launch({
        headless: "new"
    });

    const page = await browser.newPage();

    await page.goto(url, {
        waitUntil: 'networkidle2',
        timeout: 60000
    });

    // pastikan SPA sudah render
    await page.waitForSelector('body');

    const html = await page.content();

    const filePath = path.join(__dirname, '../../results', `${filename}.html`);

    fs.writeFileSync(filePath, html);

    // BONUS: screenshot
    await page.screenshot({
        path: path.join(__dirname, '../../results', `${filename}.png`),
        fullPage: true
    });

    await browser.close();

    return {
        file: `${filename}.html`,
        screenshot: `${filename}.png`
    };
};

module.exports = crawlWebsite;