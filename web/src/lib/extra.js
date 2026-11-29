// Pomocné funkce pro kalendárium, „dobu“ u osob a mapu v čase.
import { people } from './data.js';

const isLiving = (p) => /Žij/.test(p.note || '');

/** Rok narození z faktů nebo z rozsahu let (i přibližný „* asi 1836“). */
export function birthYear(p) {
  for (const f of p.facts) {
    const m = f.match(/^\*[^0-9]*(?:\d{1,2}\.\s*\d{1,2}\.\s*)?(\d{4})/);
    if (m) return Number(m[1]);
  }
  const m = (p.y || '').match(/^(?:asi\s*|≈|\*\s*)?(\d{4})/);
  return m ? Number(m[1]) : null;
}

export function deathYear(p) {
  for (const f of p.facts) {
    const m = f.match(/^†[^0-9]*(?:\d{1,2}\.\s*\d{1,2}\.\s*)?(\d{4})/);
    if (m) return Number(m[1]);
  }
  const m = (p.y || '').match(/–\s*(?:asi\s*)?(\d{4})/);
  return m ? Number(m[1]) : null;
}

/** Nejstarší rok, kdy osobu známe (narození, jinak první letopočet ve faktech). */
export function firstYear(p) {
  const b = birthYear(p);
  if (b) return b;
  const ys = p.facts.join(' ').match(/\b1[5-9]\d\d\b|\b20[0-2]\d\b/g);
  return ys ? Math.min(...ys.map(Number)) : null;
}

/** Události s přesným datem pro kalendárium (žijící vynechány). */
export function calendarEvents() {
  const out = [];
  const seen = new Set();
  for (const p of Object.values(people)) {
    if (isLiving(p)) continue;
    for (const f of p.facts) {
      const m = f.match(/^([*×†])\s*(\d{1,2})\.\s*(\d{1,2})\.\s*(\d{4})\s*(.*)$/);
      if (!m) continue;
      const [, t, d, mo, y, rest] = m;
      const key = `${t}${d}.${mo}.${y}:${t === '×' ? rest.replace(/\s.*$/, '') : p.slug}`;
      if (t === '×' && seen.has(`${t}${d}.${mo}.${y}`)) continue;   // svatbu stačí jednou za pár
      seen.add(t === '×' ? `${t}${d}.${mo}.${y}` : key);
      out.push({ t, d: Number(d), m: Number(mo), y: Number(y), slug: p.slug, name: p.name, sex: p.sex, rel: p.rel, rest: rest.trim() });
    }
  }
  return out;
}

/** Historické události v českých zemích pro kontext doby. */
export const DOBA = [
  [1740, 'na trůn nastoupila Marie Terezie'],
  [1742, 'Prusko získalo po válce téměř celé Slezsko'],
  [1757, 'u Kolína proběhla velká bitva sedmileté války'],
  [1771, 'Čechy postihl velký hladomor, zemřely statisíce lidí'],
  [1775, 'v Čechách vypuklo velké selské povstání proti robotě'],
  [1781, 'Josef II. zrušil nevolnictví a vydal toleranční patent'],
  [1805, 'Napoleon zvítězil v bitvě u Slavkova'],
  [1811, 'rakouský stát zbankrotoval a peníze ztratily většinu hodnoty'],
  [1816, 'po výbuchu sopky Tambora přišel „rok bez léta“ a neúroda'],
  [1832, 'začala jezdit koňská železnice z Českých Budějovic do Lince'],
  [1836, 'v Praze korunovali posledního českého krále Ferdinanda V.'],
  [1845, 'přijel první vlak do Prahy a do Pardubic'],
  [1848, 'revoluce zrušila robotu a sedláci se stali svobodnými'],
  [1859, 'Rakousko prohrálo válku v Itálii'],
  [1866, 'u Hradce Králové proběhla rozhodující bitva prusko-rakouské války'],
  [1868, 'byl položen základní kámen Národního divadla'],
  [1869, 'zákon zavedl povinnou osmiletou školní docházku'],
  [1881, 'vyhořelo nově otevřené Národní divadlo'],
  [1891, 'v Praze proběhla Jubilejní zemská výstava a vyrostla Petřínská rozhledna'],
  [1895, 'v Praze proběhla Národopisná výstava'],
  [1907, 'muži poprvé volili do říšské rady všeobecným hlasovacím právem'],
  [1914, 'začala první světová válka'],
  [1918, 'vzniklo Československo'],
  [1920, 'ženy v Československu poprvé volily do parlamentu'],
  [1929, 'začala velká hospodářská krize'],
  [1938, 'Mnichovská dohoda připravila Československo o pohraničí'],
  [1939, 'Němci obsadili zbytek českých zemí a začala druhá světová válka'],
  [1945, 'skončila druhá světová válka'],
  [1948, 'komunisté převzali v Československu moc'],
  [1953, 'měnová reforma připravila lidi o úspory'],
  [1968, 'pražské jaro skončilo srpnovou okupací vojsky Varšavské smlouvy'],
  [1989, 'sametová revoluce ukončila vládu komunistů'],
  [1993, 'vznikla samostatná Česká republika'],
  [2004, 'Česko vstoupilo do Evropské unie'],
];

const roku = (n) => (n === 1 ? 'rok' : n >= 2 && n <= 4 ? 'roky' : 'let');

/** Kontext doby pro osobu: událost kolem narození a pár událostí za života. */
export function dobaFor(p) {
  const b = birthYear(p);
  if (!b) return null;
  let d = deathYear(p);
  if (isLiving(p)) d = null;
  // bez známého úmrtí bereme jen prvních 40 let, aby text netvrdil, že se někdo dožil vysokého věku
  const end = d ?? (isLiving(p) ? 2026 : b + 40);
  const fem = p.sex === 'F';
  const near = DOBA.filter(([y]) => Math.abs(y - b) <= 3).sort((a, z) => Math.abs(a[0] - b) - Math.abs(z[0] - b))[0];
  const during = DOBA.filter(([y]) => y >= b + 4 && y <= end && y !== near?.[0]);
  // vybrat nejvýš tři, rozložené přes život
  const pick = during.length <= 3 ? during : [during[0], during[Math.floor(during.length / 2)], during[during.length - 1]];
  const items = pick.map(([y, t]) => {
    const age = y - b;
    return `Když ${t}, ${fem ? 'bylo jí' : 'bylo mu'} asi ${age} ${roku(age)} (${y}).`;
  });
  const born = near
    ? `${fem ? 'Narodila' : 'Narodil'} se ${near[0] === b ? 'v roce' : near[0] < b ? `${b - near[0]} ${roku(b - near[0])} poté, co` : `${near[0] - b} ${roku(near[0] - b)} předtím, než`}${near[0] === b ? `, kdy ${near[1]}` : ` ${near[1]}`}.`
    : null;
  return { born, items };
}
