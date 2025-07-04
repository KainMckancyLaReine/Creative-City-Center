-- Schema voor items tabel
CREATE TABLE items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    duur INTEGER NOT NULL, -- Duur in weken
    frequentie INTEGER NOT NULL, -- Aantal keer per week
    doelgroep VARCHAR(255) NOT NULL, -- Voor wie het bedoeld is
    leeftijd_min INTEGER NOT NULL, -- Minimale leeftijd
    leeftijd_max INTEGER NOT NULL, -- Maximale leeftijd
    kosten DECIMAL(10,2), -- Kosten (NULL als het gratis is)
    is_gratis BOOLEAN NOT NULL DEFAULT FALSE, -- Boolean om aan te geven of het gratis is
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Index voor sneller zoeken op doelgroep
CREATE INDEX idx_items_doelgroep ON items(doelgroep);

-- Index voor leeftijdsbereik queries
CREATE INDEX idx_items_leeftijd ON items(leeftijd_min, leeftijd_max);

-- Trigger om updated_at automatisch bij te werken
CREATE TRIGGER update_items_timestamp 
    BEFORE UPDATE ON items
    FOR EACH ROW
    BEGIN
        UPDATE items SET updated_at = CURRENT_TIMESTAMP WHERE id = OLD.id;
    END;