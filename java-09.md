# Java 9 · Të preferuarat

## Çfarë ndërtova

Shtova një buton për ruajtjen e udhëtimit te të preferuarat. Ndërfaqja përditësohet menjëherë dhe tregon kur ruajtja është në proces. Përgjigjja e API-së është e simuluar; ID-të fiktive ruhen në `localStorage`, prandaj mbeten pas rifreskimit në të njëjtin shfletues.

Nëse kërkesa dështon, gjendja e mëparshme rikthehet dhe shfaqet butoni **Provo përsëri**. Klikimet gjatë ruajtjes bllokohen që të mos nisen kërkesa të dyfishta.

## Provat

Provat me koleg dhe rifreskimi manual nuk janë kryer ende. Nuk po raportoj rezultate që nuk i kam vëzhguar.

1. Ruajtje e suksesshme pas rifreskimit: për t'u provuar në shfletues.
2. Gabim i serverit dhe rikthim i gjendjes së mëparshme: për t'u provuar duke bërë që `POST /api/preferuara` të kthejë gabim.
3. Klikime të përsëritura dhe kopjet: për t'u provuar; komponenti bllokon klikimet derisa kërkesa të përfundojë dhe ruan ID-të në `Set`.

## Skedarët kryesorë

- `aplikacioni/src/components/Preferuari.tsx` — gjendja optimiste, rikthimi, riprovimi dhe ruajtja lokale.
- `aplikacioni/src/components/KartaUdhetimi.tsx` — vendos butonin në kartën ekzistuese.
- `aplikacioni/src/app/api/preferuara/route.ts` — përgjigjja lokale e simuluar.

## Ndihma nga AI

AI ndihmoi në përgatitjen e komponentit dhe rrugës API. Rezultatet e provave praktike duhen plotësuar pasi të provohen me kolegun.
