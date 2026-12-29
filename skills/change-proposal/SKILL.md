---
name: change-proposal
version: 0.1.0
description: Plan poprawki do akceptacji z testem regresji i wycofaniem
---
# change-proposal

## Wejście

Opis problemu i zakres projektu.

## Zadanie

Zaproponuj minimalną zmianę i testy regresji bez zapisu.

## Wynik

Plan zmiany do zatwierdzenia.

## Ograniczenia

Tylko przekazane dane. Bez działań zewnętrznych. Oznacz braki i nie uzupełniaj ich domysłami.

## Pilot lokalny 0.1.0

Plan poprawki do akceptacji z testem regresji i wycofaniem. Wejściem jest obiekt JSON według przykładu. Wynikiem jest tekst do przeglądu. Brak połączeń z siecią, zapisu i dostępu do urządzeń. Podawaj wyłącznie zanonimizowane dane. Daty w formacie RRRR-MM-DD.

```json
{
  "problem": "Puste pole przechodzi",
  "scope": [
    "ui/form.js"
  ],
  "expected": "Zablokuj pustą wartość",
  "control": "Zapis poprawnej wartości"
}
```

Test z katalogu skilla — `node --test skill.test.mjs`.

Z katalogu repozytorium uruchom przykład poleceniem `node pilot.mjs change-proposal`. Własne dane przekaż jako ostatni argument, np. `node pilot.mjs change-proposal dane.json`. Uruchamiaj wyłącznie sprawdzony kod z tej gałęzi.
