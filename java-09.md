# RideShare — Java 9

## Çfarë ndërtova
[Shtova butonin për ruajtjen e udhëtimit te të preferuarat. Ndërfaqja përditësohet menjëherë dhe tregon kur ruajtja është në proces. Nëse kërkesa dështon, gjendja e mëparshme rikthehet dhe mund të provohet përsëri. Të preferuarat ruhen në localStorage] Përshkruaj ndryshimin e kësaj jave me fjalët e tua.

## Provat që bëra
### Prova 1: Ruajtja e suksesshme mbetet pas rifreskimit.
[E pritura është që udhëtimi i ruajtur të shfaqet ende si i preferuar pas rifreskimit. Kodi i lexon të preferuarat nga localStorage kur hapet faqja.] Hapat, rezultati i pritur dhe çfarë ndodhi.

### Prova 2: Gabimi i serverit nuk lë një sukses të rremë në ekran.
[E pritura është që ndërfaqja të rikthejë gjendjen e mëparshme dhe të shfaqë Provo përsëri. Verifikova vetëm se API-ja lokale kthen 200 për kërkesë të vlefshme dhe 400 për të dhëna të pavlefshme.] Hapat, rezultati i pritur dhe çfarë ndodhi.

### Prova 3: Klikimet e përsëritura nuk krijojnë kopje.
[Kodi bllokon klikimet derisa kërkesa të përfundojë dhe përdor një Set për të ruajtur ID-të pa dublikime.] Hapat, rezultati i pritur dhe çfarë ndodhi.

## Ku gjendet puna
[[Preferuari.tsx](/C:/Users/LENOVO/rideshare-mobile/aplikacioni/src/components/Preferuari.tsx) — gjendja optimiste, rikthimi dhe ruajtja lokale.
[KartaUdhetimi.tsx](/C:/Users/LENOVO/rideshare-mobile/aplikacioni/src/components/KartaUdhetimi.tsx) — butoni në kartën e udhëtimit.
[route.ts](/C:/Users/LENOVO/rideshare-mobile/aplikacioni/src/app/api/preferuara/route.ts) — API-ja e simuluar.
[java-09.md](/C:/Users/LENOVO/rideshare-mobile/java-09.md) — raporti i ruajtur në repository] Shëno skedarët kryesorë dhe linkun e demonstrimit nëse është publikuar.

## Çfarë mbetet për përmirësim
[Ruajtja bëhet në shfletues, jo në databazë, prandaj të preferuarat nuk ndahen mes pajisjeve. Hapi tjetër është t’i provoj me kolegun rifreskimin, gabimin e serverit dhe klikimet e përsëritura, pastaj t’i shënoj rezultatet reale.] Një kufizim ose gabim që vure re dhe hapi i ardhshëm.

## Ndihma nga AI (Artificial Intelligence – inteligjencë artificiale)
[ Nuk përdora AI.] Çfarë ndihme more dhe çfarë verifikove vetë, ose: Nuk përdora AI.
