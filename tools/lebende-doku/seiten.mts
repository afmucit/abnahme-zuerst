import MarkdownIt from 'markdown-it';
import type { Anforderungsdatei, GelesenerTest, leseMutanten } from './einlesen.mts';
import { STUFEN, type baueMatrix } from './matrix.mts';

export const REPO = 'https://github.com/afmucit/abnahme-zuerst';

type Matrix = ReturnType<typeof baueMatrix<Anforderungsdatei, GelesenerTest>>;

/** Breite Tabellen rollen am Handy für sich, auch mit der Tastatur. */
const ROLLBEREICH = '<div class="tabelle" role="region" aria-label="Tabelle" tabindex="0">';

const markdown = new MarkdownIt({ html: true });
markdown.renderer.rules.table_open = () => `${ROLLBEREICH}<table>`;
markdown.renderer.rules.table_close = () => '</table></div>';
const { escapeHtml } = markdown.utils;

const ART = {
  funktional: 'funktional',
  qualitaet: 'Qualitätsanforderung',
  randbedingung: 'Randbedingung',
};
const STATUS = {
  entwurf: 'Entwurf',
  freigegeben: 'freigegeben',
  'in-entwicklung': 'in Entwicklung',
  'in-test': 'im Test',
  abgenommen: 'abgenommen',
};
const ZEICHEN: Record<string, string> = { bestanden: '✓', 'erwartet rot': '○' };

const marke = (ergebnis: string) =>
  `<span class="marke ${ergebnis.replace(' ', '-')}">${ZEICHEN[ergebnis] ?? '✗'} ${ergebnis}</span>`;

const tabelle = (kopf: string[], zeilen: string[][]) => `
${ROLLBEREICH}<table>
<thead><tr>${kopf.map((zelle) => `<th>${zelle}</th>`).join('')}</tr></thead>
<tbody>${zeilen.map((zeile) => `<tr>${zeile.map((zelle) => `<td>${zelle}</td>`).join('')}</tr>`).join('\n')}</tbody>
</table></div>`;

/** Zahl und Einheit bleiben beim Zeilenumbruch zusammen. */
const satz = (text: string) =>
  markdown.renderInline(text).replaceAll(/(\d) (%|€|km)/g, '$1&nbsp;$2');

/** Markdown-Dateien verweisen aufeinander, im Ergebnis heißen dieselben Seiten .html */
export const ausMarkdown = (text: string) =>
  markdown.render(text).replaceAll(/href="([^":]+)\.md(#[^"]*)?"/g, 'href="$1.html$2"');

export function kennzahlen(
  { zeilen, luecken }: Matrix,
  tests: GelesenerTest[],
  mutanten: ReturnType<typeof leseMutanten>,
) {
  const anzahl = (ergebnis: string) => tests.filter((test) => test.ergebnis === ergebnis).length;
  return {
    'Kriterien mit bestandenem Test': `${zeilen.filter((zeile) => zeile.ergebnis === 'bestanden').length} von ${zeilen.length}`,
    'Kriterien ohne Test': String(luecken.length),
    'Tests bestanden': `${anzahl('bestanden')} von ${tests.length}`,
    'Tests erwartet rot': String(anzahl('erwartet rot')),
    'Mutanten gefunden': `${mutanten.gefunden} von ${mutanten.gesamt}`,
  };
}

export function startseite(
  anforderungen: Anforderungsdatei[],
  matrix: Matrix,
  tests: GelesenerTest[],
  zahlen: ReturnType<typeof kennzahlen>,
) {
  const kacheln = Object.entries(zahlen).map(
    ([name, wert]) => `<div><strong>${wert}</strong>${name}</div>`,
  );
  const verzeichnis = anforderungen.map((anforderung) => {
    const zeilen = matrix.zeilen.filter((zeile) => zeile.anforderung === anforderung);
    const bestanden = zeilen.filter((zeile) => zeile.ergebnis === 'bestanden').length;
    return [
      `<a href="anforderungen/${anforderung.id}.html">${anforderung.id}</a>`,
      anforderung.titel,
      ART[anforderung.art],
      STATUS[anforderung.status],
      `${bestanden} von ${zeilen.length} bestanden`,
    ];
  });
  const stufen = STUFEN.toReversed().map((stufe) => {
    const alle = tests.filter((test) => test.stufe === stufe);
    const bestanden = alle.filter((test) => test.ergebnis === 'bestanden');
    return [stufe, String(alle.length), String(bestanden.length)];
  });

  return `
<h1>Lebende Dokumentation</h1>
<p>Was der Fachbereich fordert, womit es geprüft ist und was dabei herauskam. Die Pipeline erzeugt
diese Seiten bei jedem Lauf neu aus Anforderungen, Szenarien und Testergebnissen.
<a href="${REPO}/issues?q=is%3Aopen+label%3Afehler">Offene Fehler</a> stehen in den Issues.</p>
<div class="kacheln">${kacheln.join('')}</div>
<h2>Anforderungen</h2>
${tabelle(['ID', 'Titel', 'Art', 'Status', 'Kriterien'], verzeichnis)}
<h2>Teststufen</h2>
${tabelle(['Stufe', 'Tests', 'bestanden'], stufen)}
<h2>Berichte und Unterlagen</h2>
<ul>
<li><a href="berichte/playwright/index.html">Playwright-Bericht</a>: jeder Browsertest Schritt für Schritt, mit Aufzeichnung</li>
<li><a href="berichte/cucumber.html">Cucumber-Bericht</a>: nur die Szenarien des Fachbereichs</li>
<li><a href="berichte/mutation.html">Mutationstests</a>: Ein Werkzeug baut Fehler ein, macht zum Beispiel
aus „unter 25“ ein „bis 25“. Bleiben dabei alle Komponententests grün, fehlt einer.</li>
<li><a href="docs/abnahme/testabschlussbericht.html">Testabschlussbericht</a></li>
<li><a href="docs/schulung-fachbereich.html">Schulung für den Fachbereich</a>, 60 Minuten</li>
</ul>`;
}

export function anforderungsseite(
  anforderung: Anforderungsdatei,
  matrix: Matrix,
  szenarien: string[],
) {
  const { id, titel, art, prioritaet, status, version, issue } = anforderung;
  const bloecke = new Map(
    matrix.zeilen
      .filter((zeile) => zeile.anforderung === anforderung)
      .map((zeile) => [zeile.kriterium.id, kriterium(zeile)]),
  );
  // Die Kriterien stehen im Text als Liste. Jeder Punkt wird durch seinen Block mit Ergebnis ersetzt.
  const text = anforderung.text.replaceAll(
    /^- \*\*(AK-[\w-]+):\*\* .+$/gm,
    (_, kriteriumId: string) => `${bloecke.get(kriteriumId)}\n`,
  );

  return `
<h1><small>${id}</small> ${titel}</h1>
<p class="kopf">${ART[art]} · Priorität ${prioritaet} · ${STATUS[status]} · Version ${version} ·
<a href="${REPO}/issues/${issue}">Issue ${issue}</a> ·
<a href="${REPO}/commits/main/anforderungen/${id}.md">Verlauf</a></p>
${ausMarkdown(text)}
${szenarien.length > 0 ? `<h2>Szenarien im Wortlaut</h2>${szenarien.map(gherkin).join('')}` : ''}`;
}

function kriterium({ kriterium: { id, text }, tests, ergebnis }: Matrix['zeilen'][number]) {
  const jeStufe = STUFEN.map((stufe) => [
    stufe,
    tests.filter((test) => test.stufe === stufe).length,
  ]);
  const uebersicht = jeStufe
    .filter(([, anzahl]) => anzahl)
    .map(([stufe, anzahl]) => `${anzahl} × ${stufe}`);
  const zeilen = tests.map((test) => [
    test.stufe + (test.browser ? ` (${test.browser})` : ''),
    test.berichtId
      ? `<a href="../berichte/playwright/index.html#?testId=${test.berichtId}">${escapeHtml(test.titel)}</a>`
      : escapeHtml(test.titel),
    marke(test.ergebnis),
  ]);
  return `
<section class="kriterium" id="${id}">
<h3>${id} ${marke(ergebnis)}</h3>
<p>${satz(text)}</p>
<details><summary>${uebersicht.join(', ') || 'kein Test'}</summary>
${tabelle(['Teststufe', 'Test', 'Ergebnis'], zeilen).replaceAll(/\n+/g, '\n')}
</details>
</section>`.trim();
}

function gherkin(inhalt: string) {
  const woerter =
    /^(\s*)(Funktionalität:|Grundlage:|Regel:|Szenario:|Szenariogrundriss:|Beispiele:|Angenommen|Wenn|Dann|Und)/gm;
  return `<pre>${escapeHtml(inhalt)
    .replaceAll(woerter, '$1<b>$2</b>')
    .replaceAll(/^(\s*)([@#].*)$/gm, '$1<i>$2</i>')}</pre>`;
}

export function matrixseite({ zeilen }: Matrix) {
  const rumpf = zeilen.map(({ anforderung, kriterium: { id, text }, tests, ergebnis }, nummer) => {
    const neu = zeilen[nummer - 1]?.anforderung !== anforderung;
    const gruppe = `<tr><th colspan="7"><a href="anforderungen/${anforderung.id}.html">${anforderung.id}</a> ${anforderung.titel}</th></tr>`;
    const jeStufe = STUFEN.map((stufe) => tests.filter((test) => test.stufe === stufe).length);
    return `${neu ? gruppe : ''}<tr>
<td><a href="anforderungen/${anforderung.id}.html#${id}">${id}</a></td>
<td>${satz(text)}</td>
${jeStufe.map((anzahl) => `<td class="zahl">${anzahl || '–'}</td>`).join('')}
<td>${marke(ergebnis)}</td></tr>`;
  });
  return `
<h1>Rückverfolgung</h1>
<p>Jedes Akzeptanzkriterium mit der Zahl seiner Tests je Teststufe. Hat ein Muss-Kriterium keinen Test
oder verweist ein Test auf kein bekanntes Kriterium, bricht die Pipeline ab.</p>
${ROLLBEREICH}<table class="matrix">
<thead><tr><th>Kriterium</th><th>Inhalt</th><th>Komponente</th><th>System</th><th>System&shy;integration</th><th>Abnahme</th><th>Ergebnis</th></tr></thead>
<tbody>${rumpf.join('\n')}</tbody>
</table></div>`;
}

/** Macht aus der Ausgabe von „bddgen export“ eine Seite, mit der der Fachbereich arbeiten kann. */
export function schritteseite(ausgabe: string) {
  const wort: Record<string, string> = { Given: 'Angenommen', When: 'Wenn', Then: 'Dann' };
  const platzhalter: Record<string, string> = {
    int: '15',
    zahl: '10.000',
    betrag: '520,00',
    word: 'Alter',
    zitat: '„Bitte ausfüllen“',
    garage: 'keine',
  };
  const schritte = [...ausgabe.matchAll(/^\* (Given|When|Then) (.+)$/gm)].map(([, art, satz]) => [
    wort[art],
    satz.replaceAll(/\{(\w+)\}/g, (_, name) => `<em>${platzhalter[name] ?? name}</em>`),
  ]);
  return `
<h1>Schrittbibliothek</h1>
<p>Diese Sätze sind automatisiert und können in jedem Szenario wiederverwendet werden. Das
<em>Hervorgehobene</em> ist ein Beispielwert, Wörter in Klammern dürfen fehlen.</p>
${tabelle(['', 'Satz'], schritte)}`;
}

export function rahmen(inhalt: string, wurzel: string, fuss: string) {
  const titel = inhalt.match(/<h1>(.+?)<\/h1>/)?.[1].replaceAll(/<[^>]+>/g, '') ?? '';
  const seiten = {
    Start: 'index.html',
    Rückverfolgung: 'rueckverfolgung.html',
    Testkonzept: 'docs/testkonzept.html',
    'Gherkin-Leitfaden': 'docs/gherkin-leitfaden.html',
    Schrittbibliothek: 'schritte.html',
    'KI-Protokoll': 'docs/ki-protokoll.html',
  };
  const navigation = Object.entries(seiten).map(
    ([name, ziel]) => `<a href="${wurzel}${ziel}">${name}</a>`,
  );
  return `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${titel} | Abnahme zuerst</title>
<link rel="stylesheet" href="${wurzel}stil.css">
</head>
<body>
<header><a href="${REPO}"><strong>Abnahme zuerst</strong></a><nav>${navigation.join('')}</nav></header>
<main>${inhalt}</main>
<footer>${fuss}</footer>
</body>
</html>
`;
}
