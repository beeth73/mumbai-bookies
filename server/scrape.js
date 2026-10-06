import axios from 'axios';
import * as cheerio from 'cheerio';
import fs from 'fs';

const TARGET_URL = 'https://bookiesindia.org';

async function scrapeBookies() {
  console.log(`📡 Connecting to ${TARGET_URL}...`);

  try {
    const { data: html } = await axios.get(TARGET_URL, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      }
    });

    const $ = cheerio.load(html);

    // 1. Extract All Navigation Links
    const navLinks = [];
    $('nav a, header a').each((_, el) => {
      const text = $(el).text().trim();
      const href = $(el).attr('href');
      if (text && href) navLinks.push({ text, href });
    });

    // 2. Extract Headings and Paragraphs
    const textBlocks = [];
    $('h1, h2, h3, h4, p').each((_, el) => {
      const tag = el.tagName;
      const text = $(el).text().replace(/\s+/g, ' ').trim();
      if (text.length > 5) {
        textBlocks.push({ tag, text });
      }
    });

    // 3. Extract All Images (Crowd photos, logos, banners)
    const images = [];
    $('img').each((_, el) => {
      const src = $(el).attr('src');
      const alt = $(el).attr('alt') || 'No description';
      if (src) {
        const fullUrl = src.startsWith('http') ? src : `${TARGET_URL}${src}`;
        images.push({ src: fullUrl, alt });
      }
    });

    // 4. Extract Buttons & CTAs (Registration links)
    const buttons = [];
    $('button, a[role="button"], a.btn, a[href*="register"], a[href*="forms"]').each((_, el) => {
      buttons.push({
        label: $(el).text().trim(),
        target: $(el).attr('href') || 'button-action'
      });
    });

    const scrapedPayload = {
      scrapedAt: new Date().toISOString(),
      source: TARGET_URL,
      navigation: navLinks,
      content: textBlocks,
      images: images,
      actions: buttons
    };

    // Save to local JSON for our database seed
    fs.writeFileSync('./scraped_bookies_data.json', JSON.stringify(scrapedPayload, null, 2));
    console.log('✅ Scraping completed successfully!');
    console.log(`📁 Saved to server/scraped_bookies_data.json:`);
    console.log(`   - ${textBlocks.length} text blocks extracted`);
    console.log(`   - ${images.length} images located`);
    console.log(`   - ${navLinks.length} navigation targets found`);

  } catch (error) {
    console.error('❌ Scraping failed:', error.message);
  }
}

scrapeBookies();