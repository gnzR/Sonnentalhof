# Anleitung: Desktop-Pakete auf GitHub veröffentlichen (Releases)

Damit die Download-Links auf deiner GitHub-Seite (`https://github.com/gnzR/Sonnentalhof`) funktionieren, müssen die fertigen Dateien einmalig als **GitHub Release** hochgeladen werden.

## Methode 1: Direkt im Browser (am schnellsten)
1. Gehe im Browser auf dein Repository: [github.com/gnzR/Sonnentalhof](https://github.com/gnzR/Sonnentalhof)
2. Klicke rechts in der Sidebar auf **Releases** (bzw. direkt auf **Create a new release** / **Draft a new release**).
3. **Tag version:** Trage `v1.1.0` ein.
4. **Release title:** `Sonnental Hof Beta 1.1 (Windows & Linux)`
5. **Description:**
   ```markdown
   Offizieller Desktop-Release von Sonnental Hof (Beta 1.1) für Windows 10/11 und CachyOS/Linux. Komplett offline spielbar!
   ```
6. **Binaries per Drag & Drop hochladen:**
   Ziehe folgende drei Dateien aus dem lokalen `release/`-Ordner deines Projekts in das Upload-Feld:
   - `release/Sonnental-Hof-Setup-Beta-1.1-win-x64.exe`
   - `release/Sonnental-Hof-Beta-1.1-linux-x64.tar.gz`
   - `release/SHA256SUMS.txt`
7. Klicke unten auf **Publish release**.

---

## Methode 2: Per GitHub CLI (`gh`) auf deinem PC
Falls du Git & GitHub CLI lokal installiert hast:
```bash
gh release create v1.1.0 release/Sonnental-Hof-Setup-Beta-1.1-win-x64.exe release/Sonnental-Hof-Beta-1.1-linux-x64.tar.gz release/SHA256SUMS.txt --title "Sonnental Hof Beta 1.1" --notes "Offline Desktop-Edition für Windows und Linux"
```

Sobald das Release veröffentlicht ist, funktionieren alle Download-Links auf deiner GitHub-Seite sofort!
