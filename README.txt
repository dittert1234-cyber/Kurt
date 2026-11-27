WEIHNACHTSMARKT TV – WLAN BILDSYNCHRONISIERUNG

Dateien:
- index.html: GitHub Pages TV-App + Handy-Upload-Seite
- worker.js: kostenlose Cloudflare Worker API für den Bildspeicher

Wichtig: Für Bildübertragung zwischen verschiedenen Geräten braucht die App einen kleinen Online-Speicher/Server. Supabase ist nicht nötig. Cloudflare Workers + KV ist die alternative Infrastruktur.

Einrichtung (einmalig):
1. Cloudflare-Konto öffnen und Workers & Pages -> KV aufrufen.
2. KV Namespace erstellen, z.B. WM-TV-IMAGES.
3. Worker erstellen und den Inhalt von worker.js einfügen.
4. In Worker Settings -> Bindings -> KV Namespace hinzufügen:
   Variable name: IMAGES
   KV namespace: WM-TV-IMAGES (dein Namespace)
5. Worker deployen und die workers.dev URL kopieren.
6. index.html auf GitHub Pages veröffentlichen.

Benutzung:
- TV: GitHub-Pages-App öffnen, Worker-URL eingeben, Verbinden. Bilder werden automatisch geladen und alle 4 Sekunden aktualisiert.
- Handy: Am TV in der App auf QR-Code fürs Handy drücken, QR mit dem iPhone scannen, Fotos auswählen. Bilder werden direkt in den gemeinsamen Speicher hochgeladen und erscheinen auf dem TV.
- Im TV-Modus starten, um Vollbild-Diashow zu nutzen.

Der Worker erlaubt Uploads bis 24 MB pro Bild. Bilder werden im Browser vor dem Upload auf max. 1920x1080 komprimiert.

Hinweis: Der Beispiel-Worker hat keine Zugangssperre. Für einen privaten Weihnachtsmarkt sollte später ein Upload-/Admin-Passwort ergänzt werden, damit niemand mit der Worker-Adresse Bilder hochladen oder löschen kann.
