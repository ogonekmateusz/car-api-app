# Car API App

Prosta aplikacja webowa do zarządzania samochodami (lista, wyszukiwanie, dodawanie, usuwanie) zbudowana w React + Vite + Tailwind CSS.

http://localhost:5005/api/cars

## Funkcje

- Wyświetlanie listy samochodów w formie kart
- Wyszukiwanie aut po marce i modelu
- Dodawanie nowego samochodu przez formularz
- Usuwanie samochodu z listy
- Responsywny interfejs (mobile + desktop)

## Tech stack

- React 19
- Vite
- Tailwind CSS 4

## Wymagania

- Node.js 18+ 
- npm

## Uruchomienie projektu

### 1) Uruchom backend

Backend jest w osobnym repozytorium. Sklonuj je i uruchom:

```bash
git clone https://github.com/DanielSikora/APICars
cd APICars
npm install
npm run start
```

Po starcie backend powinien działać na porcie 5005.

### 2) Uruchom frontend (ten projekt)

W drugim terminalu:

```bash
cd car-api-app
npm install
npm run dev
```

Domyślnie frontend uruchomi się pod adresem podanym przez Vite (zwykle http://localhost:5173).

## Struktura projektu

```text
src/
	components/
		CarCard.jsx
		CarForm.jsx
		CarList.jsx
		Navbar.jsx
	utils/
		queryHelpers.js
	App.jsx
	main.jsx
```
## Autor
Mateusz Ogonek