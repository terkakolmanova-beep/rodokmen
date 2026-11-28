# Stav rodokmenu a pravidla práce

Tento soubor je vstupní bod. Po každém restartu (nová konverzace, zkrácený kontext) ho Claude čte jako první,
pak konec `research_log.md` a sekci „Rozpracováno“.

## Pro koho
- Výchozí osoba: Tereza Kolmanová (rok a místo narození doplnit); rodina z východních Čech (SOA Zámrsk)
- Kdo s Claudem pracuje a jak chce komunikovat: Tereza sama; tykat, stručně, bez pomlček v textu

## Kde co je
| Soubor | Obsah |
|---|---|
| `data/osoby.py` | Přímí předci podle Kekulého čísla + rody, boční příbuzní, otevřené otázky, hypotézy. |
| `data/zaznamy.json` | Každý použitý zápis z matriky (klíč = název obrázku). |
| `data/svazky.json` | Matriční svazky (archiv, signatura, odkaz). |
| `data/prepisy.json` | Přepis originálu a český překlad každého zápisu. |
| `data/zvyrazneni.json` | Rámečky – které místo výřezu čteme. |
| `data/research_log.md` | Deník VŠECH hledání, i neúspěšných. |
| `data/udaje_od_rodiny.md` | Co řekla rodina, rodinné dokumenty. |
| `data/zajimavosti.md`, `data/pribeh.md` | Texty na web. |
| `data/archivni_dotazy.md` | Co by šlo zjistit jen v archivu. |
| `data/mista.json`, `data/dokumenty.json`, `data/web.json` | Mapa, rodinné fotky a dokumenty, nastavení webu. |
| `vyrezy/`, `zdroje/` | Výřezy zápisů pro web (1800 px) a v plném rozlišení. |
| `dokumenty/` | Rodinné dokumenty a fotky od uživatele (originály). |
| `pracovni/` | Pracovní soubory (stažené stránky, kontrolní obrázky) – nejdou na web. |
| `web/` | Rodinný web. `cd web && npm run nahled` (data + sestavení + náhled); po změně dat stačí `npm run data && npm run build`. |

## Pravidla
1. Než něco ohlásím jako nové, prohledám `osoby.py`, `zaznamy.json` a `research_log.md` (jméno, místo, rok).
2. Údaj je „doloženo“ (doc) jen tehdy, když jsem ho přečetl přímo na snímku. Čtení od pomocníků ověřím sám.
3. Každé hledání (i neúspěšné) zapíšu do `research_log.md`.
4. Nejistá čtení označím (?) – nic nedomýšlím.
5. Ke každému novému zápisu: výřez (`tools/vyrez.py`), rámeček (`tools/ramecek.py`) a přepis s překladem.
6. Po změně dat spustím `python3 -I tools/kontrola.py`.

## Rozpracováno (aktualizovat průběžně)
- Fáze 1 (rozhovor o rodině) začala 10. 11. 2026. Dokumenty k rodině Kolmanů a export MyHeritage zapsány (udaje_od_rodiny.md).
- Isabella: pracovní kniha téměř jistě její (Synthesia do 11. 1945); chybí foto str. 3 (osobní údaje). Sňatek s Miroslavem není v O Církev čs. Pardubice 3.1945–7.1947.
- Čeká na rodinu: str. 3 pracovní knihy, oddací list Miroslava a Isabelly, babiččino rodné příjmení Machartová?, kam patří Šomega/Bendákovi/Machartovi z MyHeritage.
- Matriky (10. 11. 2026): doloženy křty Jana Kolmana 1889 (Živanice), Marie Žabkové 1896 (Rosice), Alžběty Kuklové 1918 (Pardubice). Bohuslav Jadrný 1916 není online (archivni_dotazy.md).
- Kolo 2 (10. 11. 2026): křest Miroslava Kolmana 1922 (Církev čs.), sňatky Matěj Kolman × Kateřina Freiberková 1872 (Živanice) a Bohuslav Kukla × Marie Pospíšilová 1916 (Sezemice). Nenalezeno online: sňatek Jana a Marie 1920 (O Rosice bez snímků), sňatek Žabka × Chudobová 1886 (O Kunčice po 1868 chybí).
- Kolo 3 (10. 11. 2026): křty Kateřiny Fleyberkové 1846, Matěje Kolmana 1849 (Živanice; děd Václav Kollmann ze Břehů?), Bohuslava Kukly 1889 (Pardubice; děd Václav Kukla z Prav). Marie Pospíšilová 1892 online není.
- Jilmovi/Bendákovi: MyHeritage doplnilo Annu Mapákovou (příjmení v ČR neexistuje, asi zkomolené), František Bendák výroba pián (Petrof HK?). Machartová roz. Soukupová * 3. 11. 1912 – sňatek není v Zdechovicích 1913–1936. Obce neznámé; rodina tipuje Jilmy u Přelouče, Bendáky u Hradce Králové (KdeJsme to podporuje). Čeká se na obec od rodiny (rodný list dědy Pavla 1953, oddací list Václava a Anny).
- Machartovi/Šomega: Štěpán Šomega z Liptovské Mary (Slovensko) – čeká na FamilySearch účet a jména jeho rodičů od rodiny.
- Jadrní: sňatek 1941 nalezen (Bohuslav * 1916 Kaliště čp. 1, rodiče † Václav Jadrný, dělník ve dvoře v Kališti, a Josefa Kubíková z Mor. Křižánek čp. 2). Sňatek rodičů: hledat v O Brandýs 1882–1920 (sign. 6438, po vsích, oddíl Kaliště neurčen) nebo v Křižánkách (MZA Brno, fara Herálec: rejstřík N/O/Z 1790–1933 = detail 978, O 1902–1949 = detail 14753; vestavěný prohlížeč dostal 403 – použít Claude in Chrome nebo snímky od uživatelky). V Brandýse (oddíl Kaliště sn. 141–147) sňatek není.; starší sourozenci v N Brandýs 1860–1916 (sign. 6436, Kaliště do 1908).
- Kolo 4: sňatek Matěje Kolmana st. × Dorota Kolářová (vdova Kučerová) 4. 7. 1836 Živanice nalezen; otec Václav, chalupník ve Břehách čp. 3. Křest Matěje (~1818) ve Břehách 1815–1820 NENÍ (rejstřík i matrika); Matěj se asi narodil jinde. Úmrtí Václava Kolmana: Z Břehy 1837– bez snímků, rejstřík Přelouč (sign. 4496) K 1843–1884 prošlý celý, bez výsledku (Václav asi zemřel jinde nebo před 1843). Další stopy: jeho sňatek s Barborou (O Přelouč), soupisy poddaných panství Pardubice.
- Další cíle: sňatek Josefa Fleyberka a Anny Sakařové (~1840–1846); sňatek Matěje Kukly a Marie Knížkové (Pardubice, ~1880–1889); křest Kateřiny Chudobové 1866 nalezen (Kunčice čp. 36); sňatek Františka Chudoby × Kateřiny Tomáškové nalezen (7. 2. 1854); Kateřina * 22. 11. 1835 (otec Josef potvrzen); křest Františka Chudoby nenalezen (rejstřík i matrika 12.1834–5.1836); zkusit jiné roky nebo Boharyni v N Nechanice 1832–1837 (sign. 108-8), oddíl Kunčice; sňatek Žabka × Chudobová 1886 podle rejstříku Nechanice sv. VIII fol. 29 (hledat svazek O fary Nechanice 1880s); sňatek Josef Žabka × Anna Baudyšová nalezen (Hořice 6. 9. 1852); křest Josefa nalezen (28. 10. 1830 Nechanice); sňatek Jan Žabka × Kateřina Rusová nalezen (21. 1. 1830); křest Jana nalezen (18. 4. 1797); sňatek Václav Žabka × Františka Vlachová 15. 11. 1789 potvrzen (křest syna 1792 v čp. 13). Křest Anny Baudyšové nalezen (11. 4. 1833 Hořice čp. 6). Větev Žabků/Baudyšů uzavřena po generaci *1753; dál by šlo jen křtem Václava (~1753) a Františky (~1773) v N 1730–1784 a Kateřiny Rusové (~1800), křest Anny Baudyšové (~1833 Hořice) (~1833 Hořice, rejstřík N 1795–1842 sign. 47-20) (Kunčice, N 1861–1891 sign. 108-3635).
- Prostředí: práce běží z chatu Claude přes Linux VM na Macu (složka ~/Documents/Rodokmen). Síť VM má allowlist: archivy (ARON aj.) zatím blokované (403), ImageMagick 6 (`convert`). Pro Fázi 2 povolit domény archivů, nebo pracovat v Claude Code / v prohlížeči.

- Kolo 6 (11. 11. 2026, večer): Kuklovi – sňatek Václav Kukla × Barbora Horská 20. 1. 1846 Pravy, křest Václava Kukly 22. 8. 1822 Voleč (fara Rohovládova Bělá), pravděpodobný sňatek Václava Kukly st. × Magdalena (Marie?) Veselá 12. 11. 1810 Chýšť (otec Kryštof Kukla z Malých Výkleků); Horští – křest Barbory Horské 21. 1. 1816 Pravy (otec Václav Horský invalida pluku Colloredo), sňatek Horský × Richterová v Pravech není; Žabkovi – křest Františky Vlachové 12. 8. 1773 a pravděpodobně Josefa Václava Žabky 2. 9. 1769 (Nechanice); Tomáškovi – sňatek Josef × Anna Hrušková v O Nechanice 1809–1833 není.
