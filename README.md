# 🎯 Laboratorul de pinball · The Pinball Lab

Aplicație 3D pentru Eva (8 ani, Year 4), în **română și engleză**. Eva învață întâi cum se calculează **ricoșeul, unghiul de impact și pierderea de energie**, vede câteva momente din istorie în care aceste idei au contat, apoi își **construiește propria masă de pinball** și o joacă.

Merge pe laptop, fără internet: dublu-click pe `index.html`.

## Cele patru secțiuni

| Secțiunea | Ce face Eva | Ce învață |
|---|---|---|
| 🎓 **1. Antrenament** | 4 scene 3D, cu cameră pe care o poate roti: **Ricoșeul** (tun de alamă, raportor, provocarea cupei și „trucul oglinzii”), **Tamponul rotund** (unde e normala), **Energia care se pierde** (4 bile cad de la 1 m pe oțel, cauciuc, lemn și burete), **Paleta** (alege când apasă, iar aplicația calculează viteza și direcția) | unghiul de impact = unghiul de ricoșeu; normala; energie păstrată = (v după ÷ v înainte)²; viteza = viteza de rotire × distanța |
| 📜 **2. Din istorie** | 4 animații 3D: **Galileo** și planul înclinat cu clopoței (≈1600, cartea din 1638) · **Coriolis** și biliardul (1835) · **Barnes Wallis** și bilele care sar pe apă (1942) · **Pinball-ul**: primele palete, „Humpty Dumpty” (Gottlieb, 1947), și „lovitura anunțată” a lui Roger Sharpe (New York, 1976) | legătura dintre fizică și jocuri, cu date reale |
| 🛠️ **3. Atelierul** | Își așază piesele pe masă: tampoane, stâlpi de cauciuc, ținte, deflectori. Le mută, le rotește (rotița mouse-ului sau Q / E) și le șterge. Are **2 mese gata configurate** („Astrolabul” și „Sonarul din adânc”), o masă goală și 3 teme vizuale. **Raza de test** arată drumul bilei cu toate ricoșeurile, unghiul la fiecare lovitură și energia rămasă | planificarea loviturilor, calcul cu procente |
| 🕹️ **4. Joacă** | Pinball 3D: cameră fixă deasupra mesei, ușor înclinată, cadru 16:9 de la o margine la alta. 3 bile pe partidă, puncte pentru ținte, tampoane și rampă, record salvat | **Analiza loviturilor**: pentru fiecare lovitură, unghiul de impact, unghiul de ricoșeu, viteza înainte și după, și energia păstrată (tabel + etichete pe masă) |

## Comenzile jocului

| Tasta | Ce face |
|---|---|
| **←** | paleta stângă (și **Z**) |
| **→** | paleta dreaptă (și **M**) |
| **Spațiu** | ții apăsat = tragi arcul; dai drumul = lansezi bila pe culoarul din dreapta |
| **A** | pornește / oprește analiza loviturilor |
| **S** | încetinitor (bila merge de 3 ori mai încet, ca să se vadă ricoșeurile) |
| **P** | pauză |
| **N** | joc nou |

Pe tabletă apar butoane pe ecran. Opțiunea „Salvare bilă (8 s)” îi dă bila înapoi dacă o pierde imediat după lansare.

## Masa de joc

Așezarea pieselor urmează imaginile de referință:
- cele trei tampoane rotunde din stânga sus;
- rampa transparentă din dreapta, cu rândul de ținte dedesubt;
- praștiile de deasupra paletelor;
- centrul liber pentru loviturile în diagonală;
- culoarul de lansare în dreapta, cu arcul vizibil.

Materialele:
- lemn lăcuit pe ramă și pe teren;
- șine din oțel periat;
- lumini încastrate în teren;
- bila din oțel lustruit, care reflectă masa în timp real (se vede bine și pe sub rampă);
- palete cu margine de cauciuc.

| Temă | După imaginea |
|---|---|
| **Astrolabul de la miezul nopții** | bleumarin cu auriu, capace cu roza vânturilor, palete crem cu cauciuc vișiniu |
| **Sonarul din adânc** | turcoaz cu alamă, tampoane-manometru, palete galbene |
| **Raliul alpin** | gri cu dungi roșu-crem, jante cu spițe, cauciuc portocaliu |

## Fizica

- Bila se mișcă pe un plan înclinat la 6,5°: gravitația o trage spre palete.
- Fiecare material are un coeficient de restituție *e*, iar energia păstrată la o lovitură este *e*²:

| Material | *e* | Energie păstrată |
|---|---|---|
| perete | 0,5 | 25% |
| cauciuc | 0,78–0,8 | 61–64% |
| țintă | 0,45 | 20% |

- Tampoanele și praștiile au un arc care împinge bila, așa că ea pleacă mai repede decât a venit.
- Paletele transmit bilei viteza punctului atins: vârful paletei se mișcă cel mai repede.
- Simularea rulează la 480 de pași pe secundă, ca bila să nu treacă prin pereți.

## Structura

```
index.html
assets/css/style.css
assets/js/i18n.js      textele RO / EN
assets/js/sound.js     sunete generate în browser + „Citește-mi”
assets/js/engine.js    renderer, mediul de reflexie, texturi procedurale, materiale
assets/js/physics.js   fizica bilei și raza de test
assets/js/layouts.js   temele și mesele gata configurate
assets/js/art.js       desenul terenului, al capacelor și al țintelor
assets/js/table.js     masa 3D + lumea fizică
assets/js/lab.js       ajutoare pentru scenele de antrenament și istorie
assets/js/game.js      jocul (tastatură, scor, analiza loviturilor)
assets/js/builder.js   atelierul
assets/js/training.js  zona de antrenament
assets/js/history.js   momentele din istorie
assets/js/app.js       meniul și bucla de animație
assets/vendor/         Three.js r147 (inclus, merge și offline)
```

## Opțiuni din adresă

- `?tab=play` deschide direct jocul (`train`, `hist`, `build` pentru celelalte secțiuni).
- `?lang=en` deschide aplicația în engleză.
- `?lite` pornește varianta ușoară, pentru calculatoare mai slabe: fără umbre și fără reflexie în timp real în bilă.

## Publicare pe GitHub Pages

1. Creează un repository nou, de exemplu `laboratorul-de-pinball`, și urcă tot conținutul folderului, inclusiv `.github/`.
2. Mergi la **Settings → Pages → Source: GitHub Actions**.
3. Aplicația apare la `https://<utilizator>.github.io/laboratorul-de-pinball/`.

Pașii exacți sunt în `adresa pagina aplicatie.txt`.
