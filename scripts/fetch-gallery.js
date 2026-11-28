const https = require('https');

const urls = [
  'https://www.airbnb.fr/rooms/1469416086790096167',
  'https://www.airbnb.fr/rooms/1809349132864671964',
  'https://www.airbnb.fr/rooms/1620986582215440176',
  'https://www.airbnb.fr/rooms/708532340805776784',
  'https://www.airbnb.fr/rooms/1639320357750541895',
];

async function fetchUrl(url) {
  return new Promise((resolve) => {
    https
      .get(
        url,
        {
          headers: {
            'User-Agent':
              'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
          },
        },
        (res) => {
          let data = '';
          res.on('data', (chunk) => (data += chunk));
          res.on('end', () => resolve(data));
        }
      )
      .on('error', () => resolve(''));
  });
}

async function main() {
  for (let i = 0; i < urls.length; i++) {
    const url = urls[i];
    const html = await fetchUrl(url);
    
    // Extract picture URLs
    const matches = html.match(/https:\/\/a0\.muscache\.com\/im\/pictures\/[a-zA-Z0-9\/_\.\-]+/g) || [];
    
    // Clean and deduplicate
    const cleaned = matches
      .map((m) => m.split('?')[0])
      .filter((m) => m.endsWith('.png') || m.endsWith('.jpg') || m.endsWith('.jpeg'))
      .map((m) => m + '?im_w=1200');

    const unique = Array.from(new Set(cleaned));
    
    console.log(`\n=== ROOM ${i + 1}: ${url} ===`);
    console.log(`Total images found: ${unique.length}`);
    console.log(JSON.stringify(unique, null, 2));
  }
}

main();
