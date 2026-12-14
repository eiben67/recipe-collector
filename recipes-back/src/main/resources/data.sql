-- Receptek (üres adatbázisnál az id-k 1, 2, 3, 4 lesznek)
INSERT INTO recipe (name, instructions, portion) VALUES ('Palacsinta', 'Keverd csomómentesre a lisztet, a tejet és a tojást, majd süsd ki vékonyra serpenyőben.', 4);
INSERT INTO recipe (name, instructions, portion) VALUES ('Gulyásleves', 'Pirítsd meg a hagymát, add hozzá a húst és a paprikát, majd önts fel vízzel és főzd puhára a zöldségekkel.', 6);
INSERT INTO recipe (name, instructions, portion) VALUES ('Rántotta', 'Verd fel a tojásokat, sózd, és kevergetve süsd meg forró vajon.', 2);
INSERT INTO recipe (name, instructions, portion) VALUES ('Tejberizs', 'Forrald fel a tejet, add hozzá a rizst, és kevergetve főzd puhára. Cukorral és fahéjjal tálald.', 4);

-- Palacsinta (recipe_id = 1)
INSERT INTO ingredient (name, quantity, unit, recipe_id) VALUES ('liszt', 250, 'g', 1);
INSERT INTO ingredient (name, quantity, unit, recipe_id) VALUES ('tej', 5, 'dl', 1);
INSERT INTO ingredient (name, quantity, unit, recipe_id) VALUES ('tojás', 2, 'db', 1);
INSERT INTO ingredient (name, quantity, unit, recipe_id) VALUES ('olaj', 2, 'evőkanál', 1);

-- Gulyásleves (recipe_id = 2)
INSERT INTO ingredient (name, quantity, unit, recipe_id) VALUES ('marhahús', 600, 'g', 2);
INSERT INTO ingredient (name, quantity, unit, recipe_id) VALUES ('hagyma', 2, 'db', 2);
INSERT INTO ingredient (name, quantity, unit, recipe_id) VALUES ('burgonya', 500, 'g', 2);
INSERT INTO ingredient (name, quantity, unit, recipe_id) VALUES ('pirospaprika', 2, 'evőkanál', 2);

-- Rántotta (recipe_id = 3)
INSERT INTO ingredient (name, quantity, unit, recipe_id) VALUES ('tojás', 4, 'db', 3);
INSERT INTO ingredient (name, quantity, unit, recipe_id) VALUES ('vaj', 20, 'g', 3);
INSERT INTO ingredient (name, quantity, unit, recipe_id) VALUES ('só', 1, 'csipet', 3);

-- Tejberizs (recipe_id = 4)
INSERT INTO ingredient (name, quantity, unit, recipe_id) VALUES ('tej', 1, 'l', 4);
INSERT INTO ingredient (name, quantity, unit, recipe_id) VALUES ('rizs', 150, 'g', 4);
INSERT INTO ingredient (name, quantity, unit, recipe_id) VALUES ('cukor', 3, 'evőkanál', 4);
INSERT INTO ingredient (name, quantity, unit, recipe_id) VALUES ('fahéj', 1, 'teáskanál', 4);