<div align="center">

<img src="img/icona.png" alt="" width="88">

# Card Seller · sito

**Una foto e la carta è in vendita.**

[Apri il sito](https://marcedon.github.io/card-seller-landing/) · [English](https://marcedon.github.io/card-seller-landing/en.html) · [Note legali](https://marcedon.github.io/card-seller-landing/note-legali.html)

<img src="video/card-seller.gif" alt="Una carta viene fotografata, salvata nell'album e messa in vendita sugli store" width="420">

</div>

Sito di presentazione e note legali di Card Seller, app per Android e iPhone in sviluppo per chi vende carte collezionabili.

## Contenuto

| File | A cosa serve |
| --- | --- |
| `index.html`, `en.html` | Presentazione in italiano e in inglese, con il video. Vanno aggiornate insieme |
| `note-legali.html` | Termini, privacy e copyright. L'app apre `#termini`, `#privacy` e `#copyright`: non cambiare questi nomi |
| `legal-notice.html` | Le stesse note in inglese. L'app apre `#terms`, `#privacy` e `#copyright` |
| `stile.css` | Colori e carattere, uguali all'app: tema chiaro e scuro, un colore per gioco |
| `sito.js` | Cambio di tema, lingua e colore, comparsa delle sezioni, video |
| `icone.svg` | Icone Ionicons, le stesse dell'app |
| `video/` | Video, immagine di anteprima e GIF per i README |

Pagine statiche: niente da compilare, niente cookie o statistiche, nessuna richiesta a servizi esterni.

## Modificarlo

```bash
python3 -m http.server   # poi apri http://localhost:8000
```

GitHub Pages pubblica il ramo `main` a ogni push. Gli avvisi legali vanno tenuti allineati a quelli dell'app.

## Licenze

© 2026 SecondiglianoWare, tutti i diritti riservati. Di terzi: carattere [Hanken Grotesk](fonts/OFL-HankenGrotesk.txt) (SIL Open Font) e icone [Ionicons](fonts/MIT-Ionicons.txt) (MIT). Le carte mostrate sono inventate.

Progetto indipendente, non affiliato a Cardmarket, a CardTrader, ai produttori dei giochi o ai titolari dei loro marchi.
