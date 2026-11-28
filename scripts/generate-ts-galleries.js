const fs = require('fs');
const https = require('https');

const urls = [
  { id: 'villa-zahi', url: 'https://www.airbnb.fr/rooms/1469416086790096167' },
  { id: 'riad-patio-verriere', url: 'https://www.airbnb.fr/rooms/1809349132864671964' },
  { id: 'ecrin-gueliz', url: 'https://www.airbnb.fr/rooms/1620986582215440176' },
  { id: 'havre-palmeraie', url: 'https://www.airbnb.fr/rooms/708532340805776784' },
  { id: 'escapade-chic-gueliz', url: 'https://www.airbnb.fr/rooms/1639320357750541895' },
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
  const result = {};

  for (const item of urls) {
    const html = await fetchUrl(item.url);
    const matches = html.match(/https:\/\/a0\.muscache\.com\/im\/pictures\/hosting\/Hosting-[a-zA-Z0-9\/_\.\-]+/g) || [];
    
    const cleaned = matches
      .map((m) => m.split('?')[0] + '?im_w=1200')
      .filter((m) => m.endsWith('.png?im_w=1200') || m.endsWith('.jpg?im_w=1200') || m.endsWith('.jpeg?im_w=1200'));

    const unique = Array.from(new Set(cleaned));
    result[item.id] = unique;
  }

  const tsContent = `// Auto-generated real Airbnb gallery image sets for Collection sous Gestion Exclusive\nexport const AIRBNB_GALLERIES: Record<string, string[]> = ${JSON.stringify(result, null, 2)};\n`;

  fs.writeFileSync('lib/data/airbnbGalleries.ts', tsContent, 'utf8');
  console.log('Successfully written lib/data/airbnbGalleries.ts!');
}

main();
