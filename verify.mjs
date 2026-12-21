import http from 'http';
import { JSDOM } from 'jsdom';

async function fetchHtml(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body: data }));
    }).on('error', reject);
  });
}

async function verify() {
  const res = await fetchHtml('http://localhost:3005/');
  const dom = new JSDOM(res.body);
  const document = dom.window.document;
  console.log("All link tags:", Array.from(document.querySelectorAll('link')).map(l => l.outerHTML));
  console.log("All style tags:", Array.from(document.querySelectorAll('style')).map(s => s.outerHTML));
}

verify();
