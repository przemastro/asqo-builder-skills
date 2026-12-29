---
name: project-review
version: 0.1.0
description: Porównanie oczekiwanego i obserwowanego zachowania według kryteriów
---
# project-review

## Wejście

Wybrany fragment projektu i cel.

## Zadanie

Porównaj implementację z kryteriami akceptacji.

## Wynik

Uwagi wraz z lokalizacją i testem odtwarzającym.

## Ograniczenia

Tylko przekazane dane. Bez działań zewnętrznych. Oznacz braki i nie uzupełniaj ich domysłami.

## Pilot lokalny 0.1.0

Porównanie oczekiwanego i obserwowanego zachowania według kryteriów. Wejściem jest obiekt JSON według przykładu. Wynikiem jest tekst do przeglądu. Brak połączeń z siecią, zapisu i dostępu do urządzeń. Podawaj wyłącznie zanonimizowane dane. Daty w formacie RRRR-MM-DD.

```json
{
  "checks": [
    {
      "location": "ui/form.js:8",
      "test": "Wyślij pusty formularz",
      "expected": "Błąd",
      "observed": "Zapis"
    }
  ]
}
```

Test z katalogu skilla — `node --test skill.test.mjs`.

Z katalogu repozytorium uruchom przykład poleceniem `node pilot.mjs project-review`. Własne dane przekaż jako ostatni argument, np. `node pilot.mjs project-review dane.json`. Uruchamiaj wyłącznie sprawdzony kod z tej gałęzi.
