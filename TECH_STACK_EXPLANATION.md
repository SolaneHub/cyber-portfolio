# 🚀 Tech Stack: Overview & Deep Dive

---

## 🟢 1. GSAP (GreenSock Animation Platform)
È il "motore" del sito. Ecco i componenti specifici che abbiamo usato:

*   **ScrollTrigger:**
    *   `trigger`: Definisce quale elemento attiva l'animazione.
    *   `start / end`: Punti esatti di inizio e fine dell'animazione rispetto alla viewport.
    *   `scrub`: Lega l'animazione direttamente alla "testina" dello scroll. Se scrolli avanti, l'animazione avanza; se torni indietro, riavvolge.
    *   `pin`: Blocca un elemento (es. la galleria dei progetti) in una posizione fissa mentre altre animazioni avvengono all'interno.
*   **gsap.timeline():**
    *   Permette di creare sequenze di animazioni. Invece di far partire tutto insieme, possiamo dire: "prima accendi la TV, poi muovi il testo, poi carica le immagini".
*   **gsap.context():**
    *   **Fondamentale in Vue/Nuxt:** Raggruppa tutte le animazioni di un componente. Quando il componente viene distrutto (es. cambi pagina), `ctx.revert()` pulisce tutto istantaneamente, evitando bug grafici e spreco di memoria (memory leaks).
*   **Stagger:**
    *   Usato per animare liste di elementi (es. le "capsule" delle tecnologie) con un piccolo ritardo tra l'uno e l'altro, creando un effetto a cascata.

---

## 🔵 2. Lenis (Smooth Scroll)
È lo "chassis" su cui poggia il movimento.

*   **RAF (Request Animation Frame):**
    *   Abbiamo sincronizzato Lenis con il "ticker" di GSAP. Questo significa che Lenis dice a GSAP esattamente in che millisecondo si trova lo scroll, garantendo che le animazioni siano fluide a 60fps (o più).
*   **lenis.scrollTo():**
    *   Usato nella `SideNavigation`. Invece del salto brusco dell'ancora HTML standard, Lenis calcola una curva di decelerazione per arrivare alla sezione desiderata in modo naturale.
*   **Wrapper & Content:**
    *   Configurati su `#main-content`. Questo permette di avere una scrollbar personalizzata e di gestire lo scroll in modo indipendente dal `body`, fondamentale per il look Cyberpunk.

---

## 🟡 3. Pinia
Il "cervello" che ricorda lo stato del sito.

*   **Store `ui.ts`:**
    *   Gestisce la "fase" del sito (`HACKING` -> `HOME`). Serve a decidere quando mostrare la navigazione o quando attivare il cursore personalizzato.
*   **Store `projects.ts`:**
    *   Contiene i dati grezzi. Abbiamo usato `markRaw` per le descrizioni dei progetti: questo dice a Vue di non "osservare" ogni singola parola, risparmiando CPU dato che i testi non cambiano durante la navigazione.

---
