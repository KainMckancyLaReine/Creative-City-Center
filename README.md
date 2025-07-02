# 🎨 Creative-City-Center (CCC)

![HTML](https://img.shields.io/badge/HTML5-%23E34F26.svg?style=flat&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-%231572B6.svg?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-%23F7DF1E.svg?style=flat&logo=javascript&logoColor=black)
![SQL](https://img.shields.io/badge/SQL-%2300BFFF.svg?style=flat&logo=sqlite&logoColor=white)

Creative City Center (CCC) is een creatief platform en broedplaats in Almere, gericht op talentontwikkeling, communitybuilding en het creëren van kansen voor jongeren. Wij bieden ruimte en trajecten voor jonge makers en artiesten/producers die zich willen ontwikkelen in muziek, performance en branding.

---

## 🌐 Website-overzicht

De website is gebouwd met **HTML**, **CSS** (`style.css`), **JavaScript** en een **SQL-database**. Het is een interactieve webapplicatie waar bezoekers informatie vinden over CCC, het programma, de community én zich direct kunnen inschrijven.

De gebruikersinterface maakt gebruik van **neon-effecten** (zoals text glow, felle accentkleuren en dark mode contrast) voor een creatieve, moderne uitstraling.

---

## 📄 Pagina’s

- **Home**  
  Introductie tot Creative City Center en overzicht van belangrijke onderdelen.

- **Over CCC**  
  Uitleg over de missie, visie en het doel van CCC.

- **Programma**  
  Een overzicht van actuele trajecten, workshops en events. Met een **filterfunctie** om te sorteren op:
  - `Trajecten`
  - `Workshops`
  - `Events`

  Elk item bevat:
  - **Duur:** bijv. 12 weken
  - **Frequentie:** bijv. 2x per week
  - **Voor wie:** Muzikanten, producers, performers (18–30 jaar)
  - **Kosten:** bijv. Gratis

- **Community**  
  Verhalen, ervaringen en beeldmateriaal van deelnemers.

- **Aanmelden**  
  Inschrijfformulier gekoppeld aan een SQL-database.

---

## 🧰 Technologieën

| Technologie  | Toepassing                                 |
|--------------|---------------------------------------------|
| HTML5        | Paginastructuur                            |
| CSS3         | Styling, neon-effecten, dark mode          |
| JavaScript   | Interacties en filters                     |
| SQL (MariaDB/MySQL) | Database voor programma’s en inschrijvingen |

---

## 📁 Structuur van de bestanden

```plaintext
/
├── index.html               # Homepagina
├── over.html                # Over CCC
├── programma.html           # Programma met filterfunctie
├── community.html           # Communitypagina
├── aanmelden.html           # Inschrijfformulier
├── style.css                # Centrale styling met neon-effecten
├── script.js                # JavaScript voor filtering en interactie
├── db/
│   └── schema.sql           # SQL-bestand voor aanmaken tabellen
│   └── connect.php          # Databaseconnectie
├── data/
│   └── programma.json       # Optioneel: JSON import/export
