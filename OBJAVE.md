# Čestitke i poruke

Slike za sve prijašnje, aktualne i buduće objave spremaj u mapu `poruke/` u repozitoriju `tandara-common`. Javni i privatni web koriste istu sliku. Prije povezivanja provjeri da je slika objavljena na GitHub Pages.

Za svaku poruku u repozitorijima `Tandara` i `PRIVAT` ažuriraj odgovarajuće zapise.

- U `poruke-arhiva.json` dodaj jedan zapis u `entries`. Datumi `publishedAt` i `validUntil` određuju kad će se čestitka prikazati u Knjizi poruka i prijeći u arhivu. Buduće čestitke kategorije `religious` prikazuju se među nadolazećim kršćanskim blagdanima.
- U `objava.json` postavi skočnu poruku. Buduće poruke dodaj u `upcoming`. Svaka ima vlastiti `id`, `startsAt` i `endsAt`. Vrijeme završetka nije uključeno u prikaz. Koristi zagrebačko vrijeme s odgovarajućim pomakom.
- Za `image.hr`, `image.en` i `image.de` koristi punu adresu slike. Primjer je `https://tandarajure-crypto.github.io/tandara-common/poruke/roda.hr.jpg`. Ako sve tri verzije koriste istu sliku, ponovi istu adresu u sva tri polja.
- Upiši naslov i kratak opis slike u `title` i `imageAlt` na sva tri jezika. Ako je tekst već na slici, ostavi polja `message` prazna i postavi `imageOnly` na `true` za skočnu poruku.

Gumb za zatvaranje i tipka Escape zatvaraju skočnu poruku. Zatvaranje se pamti za njezin `id` tijekom sesije kartice.
