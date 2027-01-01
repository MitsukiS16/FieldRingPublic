# FieldRing: public page

The public page of FieldRing, an app for bird ringers: https://mitsukis16.github.io/FieldRingPublic/

- `index.html`: what the app is, what it does, and contact
- `fontes.html`: sources and licences
- `ajuda.html`: how to install the app on Android, iPhone and computers
- `en/`: the same pages in English

Plain HTML, CSS and JavaScript, with nothing to build.

## How it works

- **Language** (`lingua.js`): devices in Portuguese get the Portuguese pages, all others get `en/`. The language picked with the PT/EN button is remembered.
- **Access** (`acesso.js`): "Ask for access" shows the email address to write to. People who already have access go to the install page.

## Changing it

- **Text:** change it in both languages.
- **App address:** never put it on this site or in this repository; people get it by email.
- **Publishing:** GitHub Pages serves the `main` branch from `/ (root)`, so a push updates the page.
