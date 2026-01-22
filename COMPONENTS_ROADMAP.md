# 🗺️ Roadmap dei Componenti - Cyberpunk Portfolio

## 🛠️ 1. Core Components (`app/components/core`)
*Componenti fondamentali per l'interfaccia e l'esperienza utente globale.*

*   **`ThePreloader.vue`**
    *   **Scopo:** Gestire la fase di caricamento iniziale.
    *   **Funzionalità:** Sequenza animata di "boot di sistema", messaggi di errore simulati e glitch. Sblocca l'accesso alla "Home" tramite lo store UI.
*   **`TheCursor.vue`**
    *   **Scopo:** Cursore custom interattivo in stile HUD.
    *   **Funzionalità:** Segue il mouse con un effetto "trail" digitale. Reagisce agli elementi interattivi (hover) cambiando colore (giallo/azzurro) e scala.
*   **`SideNavigation.vue`**
    *   **Scopo:** Navigazione principale tra le sezioni.
    *   **Funzionalità:** Indicatori verticali (desktop) o barra inferiore (mobile). Gestisce lo scroll fluido verso le sezioni utilizzando GSAP e Lenis.

## 🦾 2. Cyberpunk UI Elements (`app/components/cyberpunk`)
*Utility grafiche e wrapper per animazioni tematiche.*

*   **`CyberReveal.vue`**
    *   **Scopo:** Animazione di comparsa del testo.
    *   **Funzionalità:** Supporta diversi tipi di reveal: `typewriter`, `glitch`, `scramble` e `scrub`.
*   **`CyberSection.vue`**
    *   **Scopo:** Layout base per le sezioni.
    *   **Funzionalità:** Fornisce lo sfondo `cyber-black`, il font tematico e gestisce le altezze minime (`min-h-screen`) in modo coerente.

## 🏠 3. Home Sections (`app/components/home`)
*Le sezioni principali della landing page.*

*   **`AboutSection.vue`**
    *   **Scopo:** Introduzione e biografia.
    *   **Funzionalità:** Animazioni di testo sincronizzate e visualizzazione di metadati di sistema (status online, localizzazione).
*   **`PassionsSection.vue`**
    *   **Scopo:** Visualizzazione interessi personali.
    *   **Funzionalità:** Card con rotazione 3D basata sulla posizione del mouse, filtri grafici (scanlines) e micro-animazioni HUD.
*   **`ContactSection.vue`** 
    *   **Scopo:** Sezione contatti e call to action.
    *   **Funzionalità:** Link a LinkedIn con estetica da "connessione sicura" e decorazioni tecniche animate.

## 📂 4. Project Showcase (`app/components/projects`)
*Sistema modulare per l'esposizione del portfolio.*

*   **`Gallery.vue`**
    *   **Scopo:** Iteratore principale dei progetti.
    *   **Funzionalità:** Cicla i dati dallo store `projects.ts` per istanziare i singoli elementi del portfolio.
*   **`ProjectItem.vue`**
    *   **Scopo:** Gestione dello scroll-trigger per il singolo progetto.
    *   **Funzionalità:** Controlla l'attivazione delle animazioni quando l'utente raggiunge il progetto durante lo scroll.
*   **`ProjectIntro.vue`**
    *   **Scopo:** Visualizzazione dettagliata e galleria immagini.
    *   **Funzionalità:** 
        *   **Stack Animation:** Immagini che si sovrappongono dinamicamente durante lo scroll.
        *   **Interactive Links:** Comparsa dei bottoni di link (GitHub/Sito) a fine sezione.
        *   **Fullscreen Viewer:** Modal per la visualizzazione ingrandita delle immagini.

## 🧬 5. Supporto Logico
*   **Stores (`app/stores/`)**: Gestione stato UI e database progetti.
*   **Composables (`app/composables/`)**: Logica per tracciamento scroll e algoritmi di manipolazione stringhe (glitch/scramble).
