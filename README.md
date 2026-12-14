# Receptgyűjtő

Full-stack webalkalmazás receptek és hozzávalóik kezelésére, **Spring Boot** és
**React + TypeScript** alapokon. Receptek böngészhetők, létrehozhatók,
szerkeszthetők és törölhetők, minden recepthez kezelhetők a hozzávalók, kereshető
recept neve vagy hozzávaló szerint, és a mennyiségek átszámolhatók másik adagszámra.


## Funkciók

- Teljes CRUD **receptekre** és **hozzávalókra** (1:N kapcsolat)
- Keresés recept neve vagy hozzávaló szerint (kis- és nagybetű nélkül, részleges egyezéssel)
- Adagátszámítás: a mennyiségek az adagszámmal arányosan változnak
- Az összes hozzávaló áttekintése név szerint csoportosítva, a receptek számával
- Bejelentkezés HTTP Basic hitelesítéssel, védett útvonalak a frontenden
- Szerveroldali validáció, érthető hibaüzenetek a felületen
- Központi hibakezelés (404 és validációs hibák egységes JSON válaszként)

## Technológiák

| Réteg | Technológiák |
|---|---|
| Backend | Java 25, Spring Boot 4, Spring Web MVC, Spring Data JPA (Hibernate), Bean Validation, Spring Security, Lombok |
| Adatbázis | H2 (memóriában), a `data.sql` tölti fel induló adatokkal |
| Frontend | React, TypeScript, Vite, React Router |
| Build | Maven (a wrapper a repóban van), npm |

## Felépítés

```
React SPA (Vite, :5173)  ──/api──►  Spring Boot REST API (:8087)  ──►  H2 / JPA
        │                                   │
   api/ réteg (fetch)               controller → repository
   pages/ (képernyők)               GlobalExceptionHandler, SecurityConfig
```

- A frontend a backenddel egy kis API-rétegen keresztül beszél (`src/_api`);
  egy közös `request` segédfüggvény teszi hozzá a belépési fejlécet és kezeli a hibákat.
- Fejlesztés közben a Vite fejlesztői szervere továbbítja az `/api` kéréseket
  a backendnek, ezért nincs szükség CORS-beállításra.
- A controllerek interfészként vannak definiálva, a megvalósításuk külön osztályban van.

### Adatmodell

- `Recipe` (név, elkészítés, adag): egy receptnek több hozzávalója van
- `Ingredient` (név, mennyiség, mértékegység): pontosan egy recepthez tartozik

### REST API (minden végponthoz bejelentkezés kell)

| Metódus | Útvonal | Leírás |
|---|---|---|
| GET | `/api/recipes` | receptek listája |
| GET | `/api/recipes/search?name=&ingredient=` | receptek keresése |
| GET / POST | `/api/recipes`, `/api/recipes/{id}` | recept lekérése / létrehozása |
| PUT / DELETE | `/api/recipes/{id}` | recept módosítása / törlése |
| GET | `/api/ingredients` | az összes hozzávaló |
| POST | `/api/recipes/{recipeId}/ingredients` | hozzávaló felvétele egy recepthez |
| PUT / DELETE | `/api/ingredients/{id}` | hozzávaló módosítása / törlése |

## Indítás

**Előfeltételek:** JDK 25, Node.js 22+ és npm.

**1. Backend** (http://localhost:8087)

```
cd recipes-back
./mvnw spring-boot:run
```

**2. Frontend** (másik terminálban, http://localhost:5173)

```
cd recipes-front
npm install
npm run dev
```

Demó belépés: `admin` / `admin123` (kitalált demófiók, nem valódi jelszó).

Az adatok memóriában vannak, minden újraindításkor visszaállnak. H2 konzol:
http://localhost:8087/db (JDBC URL: `jdbc:h2:mem:receptdb`, felhasználó: `sa`, jelszó: üres).

## Lehetséges fejlesztések

- Tartós adatbázis (PostgreSQL) és adatbázis-migráció
- JWT-alapú hitelesítés felhasználói fiókokkal és jogosultságokkal
- Automatizált tesztek (controller- és frontend-komponens tesztek)
- Lapozás és rendezés nagyobb adatmennyiségnél
- Dockerfile / docker-compose egy paranccsal történő indításhoz