# Aqua Zielony Zakątek (React + Vite)

## Opis projektu
**Aqua Zielony Zakątek** to responsywna aplikacja internetowa dla pasjonatów akwarystyki, przepisana z klasycznego projektu HTML/CSS/JS na architekturę komponentową **React + Vite** z automatycznym wdrażaniem przez **GitHub Actions** na **GitHub Pages**.

Aplikacja przeprowadza użytkownika przez zakładanie pierwszego zbiornika krok po kroku, prezentuje popularne gatunki ryb i roślin oraz udostępnia interaktywne narzędzia:
- **Mini poradnik SPA** (*Start / Woda / Światło*) oparty na stanie React (`useState`),
- **Wyszukiwanie i filtrowanie gatunków ryb** po nazwie oraz poziomie trudności (`useState`),
- **Interaktywne karty roślin** z rozwijanymi wskazówkami po kliknięciu (`useState`),
- **Karuzelę zakładania akwarium** zsynchronizowaną z opisami i paskiem postępu,
- **Geolokalizację HTML5** z osadzoną mapą Google,
- **Kalkulator litrażu i obsady** wraz z **listą zapisanych ryb w `localStorage`**,
- **Formularz kontaktowy** z walidacją pól i podsumowaniem,
- **Przełącznik motywu jasny/ciemny** zapisywany w `localStorage`.

## Wykorzystane technologie
- **React 19 i JSX** (komponenty funkcyjne, `props`, `useState`, `useEffect`, obsługa zdarzeń)
- **JavaScript (ES6+)**
- **HTML5 i CSS3** (RWD, zmienne CSS, tryb ciemny, geolokalizacja)
- **Node.js i npm**
- **Vite** (środowisko deweloperskie i budowanie wersji produkcyjnej)
- **Git i GitHub**
- **GitHub Actions** (CI/CD — automatyczne budowanie i publikacja)
- **GitHub Pages** (hosting wersji produkcyjnej)

## Uruchomienie projektu lokalnie

1. Sklonuj repozytorium:
   ```bash
   git clone https://github.com/MazzMatt/Akwarystyka-React.git
   cd Akwarystyka-React
   ```

2. Zainstaluj zależności:
   ```bash
   npm install
   ```

3. Uruchom serwer deweloperski:
   ```bash
   npm run dev
   ```

4. Zbuduj wersję produkcyjną (katalog `dist/`):
   ```bash
   npm run build
   ```

## Linki
- **Repozytorium GitHub:** [https://github.com/MazzMatt/Akwarystyka-React](https://github.com/MazzMatt/Akwarystyka-React)
- **Opublikowana strona (GitHub Pages):** [https://mazzmatt.github.io/Akwarystyka-React/](https://mazzmatt.github.io/Akwarystyka-React/)
