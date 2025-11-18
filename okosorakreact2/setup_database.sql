-- Okosórák adatbázis létrehozása és feltöltése
-- Használat: MySQL-ben futtatva hozza létre az okosorak adatbázist

-- Adatbázis létrehozása
CREATE DATABASE IF NOT EXISTS okosorak CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE okosorak;

-- Tábla létrehozása
CREATE TABLE IF NOT EXISTS smartwatches (
    id INT AUTO_INCREMENT PRIMARY KEY,
    marka VARCHAR(50) NOT NULL,         -- Okosóra márkája
    modell VARCHAR(50) NOT NULL,        -- Okosóra modellje  
    ar DECIMAL(10,2) NOT NULL,          -- Ár forintban
    uzemido_nap INT NOT NULL,           -- Üzemidő napokban
    vizallo BOOLEAN NOT NULL            -- TRUE = vízálló, FALSE = nem vízálló
);

-- Adatok beszúrása
INSERT INTO smartwatches (marka, modell, ar, uzemido_nap, vizallo) VALUES
('Apple', 'Watch Series 9', 189999.99, 18, TRUE),
('Samsung', 'Galaxy Watch 6', 129999.00, 24, TRUE),
('Xiaomi', 'Mi Watch', 49999.00, 14, TRUE),
('Garmin', 'Venu 3', 159999.00, 20, TRUE),
('Huawei', 'Watch GT 4', 89999.00, 30, TRUE);

-- Tábla tartalmának ellenőrzése
SELECT * FROM smartwatches ORDER BY marka, modell;