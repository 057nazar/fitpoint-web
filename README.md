# FitPoint — rozšírená verzia

Statická responzívna stránka vytvorená pomocou HTML, CSS a JavaScriptu. Nevyžaduje inštaláciu ani build nástroje.

## Spustenie

Otvorte `index.html` v prehliadači. Pri aktualizácii existujúceho GitHub Pages repozitára skopírujte obsah tohto priečinka (nie samotný priečinok) do koreňa repozitára tak, aby `index.html` zostal v koreňovom priečinku. Potom zmeny commitnite a pushnite.

## Čo je nové

- rozšírená navigácia a sekcie Programy, Rozvrh, Členstvo, Tréneri, Priestory, Odporúčania, Inšpirácia, FAQ a Kontakt;
- prepínateľný týždenný rozvrh skupinových tréningov;
- kalkulačka mesačného členstva a osobných tréningov;
- odporúčanie programu podľa cieľa;
- mobilná navigácia, FAQ a formulár s validáciou;
- responzívny dizajn, prístupné popisy obrázkov a ovládanie klávesnicou.

## Poznámky k nasadeniu

- Rozvrh je orientačný a treba ho potvrdiť pred reálnou prevádzkou.
- Formulár pripraví e-mail cez `mailto:`; na skutočné serverové prijímanie správ treba pripojiť backend alebo formulárovú službu.
- Fotografie priestorov sa načítavajú z Unsplash; pri nasadení s offline požiadavkou ich treba stiahnuť a uložiť lokálne.
- Profilové fotografie trénerov sú súčasťou priečinka `assets/`.
- Kontaktný e-mail `fitpoint@example.com` je ukážková adresa a pred reálnym použitím sa musí nahradiť funkčným kontaktom.


## Publikovanie cez Git

```bash
git add index.html styles.css script.js assets/ README.md
git commit -m "Expand FitPoint website"
git push
```
