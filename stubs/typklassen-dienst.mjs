// Stub für den Typklassen-Dienst. Vertrag: anforderungen/REQ-KFZ-003.md
// HSN und TSN sind erfunden: T10 bis T25 liefern die Typklasse 10 bis 25.
import { createServer } from 'node:http';
import { setTimeout as warte } from 'node:timers/promises';

const stoerungen = {
  '/typklassen/9999/LAN': async (antwort) => {
    await warte(10_000);
    antwort.writeHead(200).end('{ "typklasse": 15 }');
  },
  '/typklassen/9999/DEF': (antwort) => antwort.writeHead(200).end('{ "typklasse": "fünfzehn" }'),
  '/typklassen/9999/HTM': (antwort) => antwort.writeHead(200).end('<h1>Wartungsarbeiten</h1>'),
  '/typklassen/9999/ERR': (antwort) => antwort.writeHead(500).end(),
};

const server = createServer((anfrage, antwort) => {
  if (stoerungen[anfrage.url]) return stoerungen[anfrage.url](antwort);

  const [, typklasse] = anfrage.url.match(/^\/typklassen\/9999\/T(1\d|2[0-5])$/) ?? [];
  if (!typklasse) return antwort.writeHead(404).end();

  antwort.writeHead(200, { 'content-type': 'application/json' });
  antwort.end(JSON.stringify({ typklasse: Number(typklasse) }));
});

server.listen(4010, () => console.log('Typklassen-Stub auf http://localhost:4010'));
