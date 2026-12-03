# RideShare — Java 8

## Çfarë ndërtova
[Shtova një faqe prove të pavarur për udhëtimin fiktiv të Dritonit. Ajo përdor të njëjtin komponent të vendtakimit si faqja reale e detajeve të udhëtimit. Komponenti lejon konfirmimin e vendtakimit dhe shfaq gjendjen e kërkesës për vendndodhje.] Përshkruaj ndryshimin e kësaj jave me fjalët e tua.

## Provat që bëra
### Prova 1: Leja nuk kërkohet sapo hapet faqja.
[Hapa http://localhost:3000/java-08-test. Faqja u hap me përgjigje HTTP 200. Nga kodi, kërkesa për vendndodhje niset vetëm kur klikohet butoni Përdor vendndodhjen time. Nuk verifikova manualisht në shfletues nëse shfaqet kërkesë lejeje gjatë hapjes.] Hapat, rezultati i pritur dhe çfarë ndodhi.

### Prova 2: Refuzimi i lejes nuk e bllokon përdoruesin.
[Këtë provë nuk e ekzekutova manualisht. Kodi parashikon gjendjen denied kur shfletuesi raporton refuzim dhe lë të përdorshme fushën për vendtakimin. Duhet ta provoj duke klikuar butonin e vendndodhjes dhe duke refuzuar lejen.] Hapat, rezultati i pritur dhe çfarë ndodhi.

### Prova 3: Dëshmitë në GitHub nuk tregojnë adresën time reale.
[Kontrollova skedarët e commit-it: nuk përfshihen .env.local, koordinata ose skedarë të ndërtimit. Nuk kontrollova pamje apo dëshmi të tjera të publikuara në GitHub.] Hapat, rezultati i pritur dhe çfarë ndodhi.

## Ku gjendet puna
[Skedarët kryesorë janë:
- aplikacioni/src/app/java-08-test/page.tsx
- aplikacioni/src/components/Vendtakimi.tsx
- aplikacioni/src/app/udhetimi/[id]/page.tsx
- mobile-week08.json
Commit-i në main është 9bf19c2. Faqja u hap lokalisht; nuk verifikova nëse demonstrimi është publikuar. Nëse është vendosur në domenin e projektit, adresa e pritshme është https://aab-mobile-attendance.vercel.app/java-08-test.] Shëno skedarët kryesorë dhe linkun e demonstrimit nëse është publikuar.

## Çfarë mbetet për përmirësim
[Vendtakimi ruhet vetëm në gjendjen lokale të faqes dhe nuk dërgohet te shoferi apo databaza. Hapi tjetër është të provoj manualisht suksesin dhe refuzimin e vendndodhjes, si dhe hyrjen me hapësira dhe ndryshimin pa konfirmim.] Një kufizim ose gabim që vure re dhe hapi i ardhshëm.

## Ndihma nga AI (Artificial Intelligence – inteligjencë artificiale)
[Nuk përdora AI] Çfarë ndihme more dhe çfarë verifikove vetë, ose: Nuk përdora AI.

## Prova me një hyrje të re
[] Zgjidh me kolegun njërën: tekst me vetëm hapësira ose ndryshim vendtakimi pa konfirmim.
- Hyrja që provova:
- Parashikimi im para klikimit:
- Çfarë pashë realisht:
- Skedari dhe funksioni që e shpjegojnë:
- Çfarë kuptova ose korrigjova:

Këtë pjesë e shpjegoj në klasë. Kontrolli automatik nuk verifikon vërtetësinë e provës.
