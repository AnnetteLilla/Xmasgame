# Téli műhely 🎄

Magyar, angol, spanyol és francia nyelvű, valódi 3D karácsonyfa-díszítő játék. A fenyő ágai és tűlevelei, a díszek, az anyagok és a fények procedurálisan készülnek. Nem kell hozzá távoli kép-, betűtípus- vagy JavaScript-szolgáltatás.

## Indítás

GitHub Pages-en vagy bármely statikus webszerveren használható. Helyben a mappában futtasd:

```bash
python3 -m http.server 8000
```

Ezután nyisd meg a böngészőben: http://localhost:8000

A közvetlen `file://` megnyitás helyett használj HTTP-szervert, mert a játék JavaScript-modulokat használ. Modern, WebGL 2-t támogató böngésző szükséges.

## Nyelvválasztás / Language

A felső sávban választható a **Magyar / English / Español / Français** nyelv. Első megnyitáskor a játék a böngésző támogatott nyelvét használja (egyébként angolt), utána megjegyzi a választást. A nyelvváltás nem módosítja a fa díszeit vagy a játékállást.

## Választható szobabelsők

A **Hangulat / Szobabelső** panelen hat fotórealisztikus háttér választható: klasszikus nappali, skandináv otthon, elegáns kastély, hegyi faház, modern városi lakás és a Mikulás műhelye. Mindegyikhez külön nappali és esti kép, valamint hozzá igazított 3D megvilágítás tartozik. Az eredeti egyszerű háttér is elérhető.

A háttér és a napszak a játékállással együtt mentődik; a nyelvváltás nem változtatja meg őket. A fa továbbra is szabadon forgatható a háttér előtt, amely a PNG-képen is megjelenik. A saját, generált fotóhátterek WebP formátumban helyben, a `rooms/` mappában vannak.

## Játékmenet

- Egérrel húzva vagy egy ujjal mozgatva körbeforgathatod a 360°-os fát.
- Egérgörgővel, két ujjal vagy a +/− gombokkal nagyíthatsz.
- A hat kategóriából válassz díszt, majd kattints a fa ágára; az ajándékot a szőnyegre helyezd. A csúcsdísz és a fényfüzér választáskor automatikusan megjelenik.
- A kijelölt dísz színe, mérete, forgatása és anyagának fényessége módosítható. Szerkesztés módban a dísz áthelyezhető és törölhető.
- A fényfüzérek, a nappali/esti világítás, a finom lengés és a varázsdíszítés külön funkciók.
- A Hangulat rész Háttérzene menüjében bekapcsolható az **Xmas Decoration** zene, amely folyamatosan ismétlődik. A **Nincs zene** lehetőség leállítja a lejátszást. Új megnyitáskor a játék csendben indul.
- Az állapot automatikusan helyben mentődik. A **Mentés** gomb kézi mentést végez; a **Kép mentése** PNG-képet készít.
- A visszavonás gomb (vagy Ctrl+Z) az utolsó szerkesztési műveleteket vonja vissza. A Delete a kijelölt díszt törli.

## GitHub Pages

A repóban a `Settings → Pages` beállításoknál válaszd a **Deploy from a branch** lehetőséget, majd az alapértelmezett ágat és a `/(root)` mappát. Az oldal telepítése után a GitHub megadja a játék URL-jét.

## Technológia

HTML, CSS, ES-modulok, Three.js r170 és WebGL. A harmadik féltől származó könyvtárak helyben, a `vendor/` mappában vannak, a Three.js MIT licencével együtt. Az alkalmazás nem küld személyes adatot kiszolgálóra; a mentés a böngésző LocalStorage tárhelyén történik.
