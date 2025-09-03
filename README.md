# React Projekt starten

## Voraussetzungen

- **Node.js** (Empfohlen: [LTS-Version](https://nodejs.org/))
- **npm** (ist bei Node.js dabei) oder **yarn** als Paketmanager
- Optional: **Git**, falls du das Projekt von einem Repository klonst

Überprüfe, ob Node.js und npm installiert sind:

```bash
node -v
npm -v
```

Falls nicht, lade Node.js von [nodejs.org](https://nodejs.org/) herunter und installiere es.

---

## Projekt klonen

Falls das Projekt auf GitHub liegt:

```bash
git clone <repository-url>
cd <projektordner>
```

Falls du den Code bereits hast, einfach ins Projektverzeichnis wechseln:

```bash
cd <projektordner>
```

---

## Dependencies installieren

Mit **npm**:

```bash
npm install
```

Oder mit **yarn**:

```bash
yarn install
```

---

## Projekt starten

Mit **npm**:

```bash
npm start
```

Oder mit **yarn**:

```bash
yarn start
```

Das Projekt läuft jetzt in der Regel unter  
[http://localhost:3000](http://localhost:3000)  

---

## Optional: Build für Produktion

Um eine optimierte Version für den Server zu bauen:

```bash
npm run build
```

Die fertigen Dateien liegen dann im `build`-Ordner.

---

## Typische Probleme

- **Fehlende Dependencies**  
  Prüfe, ob `package.json` vorhanden ist und ob du im richtigen Ordner bist.
- **Port belegt**  
  Ändere den Port über  
  - Linux/Mac: `PORT=3001 npm start`  
  - Windows: `set PORT=3001 && npm start`

---
