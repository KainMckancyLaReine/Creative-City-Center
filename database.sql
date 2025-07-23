CREATE TABLE aanmeldingen (
  id INT AUTO_INCREMENT PRIMARY KEY,
  naam VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  telefoon VARCHAR(20) NOT NULL,
  leeftijd INT NOT NULL,
  programma VARCHAR(100) NOT NULL,
  ervaring TEXT NOT NULL,
  opmerkingen TEXT,
  nieuwsbrief BOOLEAN DEFAULT 0,
  privacy_toestemming BOOLEAN NOT NULL,
  aangemeld_op DATETIME DEFAULT CURRENT_TIMESTAMP
);
