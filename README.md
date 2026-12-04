# Weihnachtsmarkt TV – GitHub-Pages-Version


## Inhalt
- 10 feste Werbebilder (`slide-01.jpg` bis `slide-10.jpg`)
- Zwei komprimierte Weihnachtsmarkt-Werbevideos (MP4) werden zuerst nacheinander abgespielt; danach laufen die 10 Bilder automatisch weiter
- TV-Präsentation im 16:9-Querformat mit TV-Vollbild ohne Rahmen und Tapferem Schneiderlein
- automatische Bildwechsel, Pause, Zurück/Weiter und Vollbild
- WLAN-Fotoübertragung vom Handy oder Laptop
- zusätzlich übertragene Bilder erscheinen in der TV-Diashow
- Bilder können in der Verwaltungsansicht gelöscht werden
- Upload-Seite fürs Handy, die über QR-Code geöffnet wird


## 1. GitHub Pages
1. Erstelle ein GitHub-Repository.
2. Lade **alle Dateien aus diesem Ordner** in den Repository-Hauptordner hoch.
3. GitHub → Settings → Pages → `Deploy from a branch` → Branch `main` → `/ (root)` → Save.
4. Warte auf die Veröffentlichung und öffne die GitHub-Pages-Adresse am Fernseher.


## 2. WLAN-/Fotoübertragung einrichten (Cloudflare Worker + KV)
Die WLAN-Übertragung läuft über einen Cloudflare Worker und eine KV-Datenbank. GitHub Pages allein kann keine Bilder von einem Handy entgegennehmen oder zwischen Geräten synchronisieren.

1. Cloudflare öffnen und einen **KV Namespace** erstellen, z. B. `WEIHNACHTSMARKT_IMAGES`.
2. Einen Worker erstellen und den Inhalt von `worker.js` dort einfügen.
3. In Worker → Settings → Bindings → KV Namespace hinzufügen:
   - Variable name: **IMAGES**
   - Namespace: dein eben angelegtes KV.
4. Worker veröffentlichen. Die Worker-Adresse sieht ungefähr so aus: `https://dein-worker.deinname.workers.dev`.
5. Öffne die Weihnachtsmarkt-TV-Seite am TV/Laptop, trage die Worker-Adresse unter **WLAN-Verbindung** ein und drücke **Verbinden**.
6. Für Handy-Uploads: auf der TV-Seite **QR fürs Handy** anklicken und den QR-Code scannen. Die Upload-Seite auf dem Handy auswählen, Bilder senden. Die TV-App fragt alle 5 Sekunden nach neuen Bildern und nimmt sie automatisch in die Präsentation auf.

**Wichtig:** Der Worker-Endpunkt ist öffentlich erreichbar. Wer die Worker-Adresse kennt, kann Bilder hochladen oder löschen. Für den Weihnachtsmarkt ist das praktisch, die Adresse sollte aber nicht öffentlich geteilt werden. Die Bilder werden nicht über Supabase synchronisiert.

## Nutzung
- TV-Vollbild starten
- Bildwechsel-Intervall (5–60 Sekunden) auswählen
- Bilder auf dem Handy über den QR-Code übertragen
- Hochgeladene Bilder erscheinen nach wenigen Sekunden automatisch
- WLAN-Bilder in der Verwaltungsansicht mit `×` löschen



**Zusätzliches Video:** `Weihnachtsmarkt_Werbevideo_3_komprimiert.mp4` wurde für bessere TV-Kompatibilität auf 1280×720, H.264 (MP4) mit AAC-Ton komprimiert und automatisch in die TV-Präsentation aufgenommen. Die Reihenfolge ist: Video 1, Video 2, Video 3, danach die 10 Werbebilder.


Neues Werbevideo 4 hinzugefügt. Es wurde für die Web-/TV-Wiedergabe auf H.264 MP4 (1280×720, AAC-Ton) komprimiert. Die Videos laufen vor der anschließenden Bilderschleife.
