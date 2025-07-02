# Creative-City-Center (CCC)

Creative City Center (CCC) is een creatief platform en broedplaats in Almere, gericht op talentontwikkeling, communitybuilding en het creëren van kansen voor jongeren. Wij bieden ruimte en trajecten voor jonge makers en artiesten/producers die zich willen ontwikkelen in muziek, performance en branding.

---

## 🌐 Website-overzicht

De website is gebouwd met **HTML**, **CSS** (`style.css`), **JavaScript** en een **SQL-database**. Het is een interactieve webapplicatie waar bezoekers informatie vinden over CCC, het programma, de community én zich direct kunnen inschrijven.

---

## 📄 Pagina’s

- **Home**  
  Introductie tot Creative City Center en overzicht van belangrijke onderdelen.

- **Over CCC**  
  Uitleg over de missie, visie en het doel van CCC.

- **Programma**  
  Een overzicht van actuele trajecten, workshops en events. Bezoekers kunnen gebruik maken van een **moderne filterfunctie** om te selecteren op:
  - `Trajecten`
  - `Workshops`
  - `Events`

  Elk item toont:
  - **Duur:** bijv. 12 weken
  - **Frequentie:** bijv. 2x per week
  - **Voor wie:** Muzikanten, producers, performers (18-30 jaar)
  - **Kosten:** bijv. Gratis

- **Community**  
  Verhalen, ervaringen en beeldmateriaal van deelnemers.

- **Aanmelden**  
  Inschrijfformulier gekoppeld aan de database (SQL), zodat gebruikers zich direct kunnen registreren voor programma’s.

---

## 🧰 Technologieën

De site maakt gebruik van de volgende technologieën:

- **HTML5** – Paginastructuur
- **CSS3** (`style.css`) – Styling en layout
- **JavaScript** – Interacties en filters
- **SQL Database** – Voor het opslaan van:
  - Programma-informatie (Trajecten / Workshops / Events)
  - Inschrijvingen van gebruikers

---

## 📁 Structuur van de bestanden

```plaintext
/
├── index.html               # Homepagina
├── over.html                # Over CCC
├── programma.html           # Programma met filterfunctie
├── community.html           # Communitypagina
├── aanmelden.html           # Inschrijfformulier
├── style.css                # Centrale styling
├── script.js                # JavaScript voor filtering en interactie
├── db/
│   └── schema.sql           # SQL-bestanden voor database setup
│   └── connect.php          # Databaseconnectie (indien van toepassing)
├── data/
│   └── programma.json       # (optioneel) JSON als tussenvorm voor import/export
