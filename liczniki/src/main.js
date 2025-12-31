// --- Elementy DOM ---
const timerKlasowyOutput = document.getElementById("timer-klasowy");
const timerDomknieciowyOutput = document.getElementById("timer-domknieciowy");


// ============================================================
// ZADANIE 1: Timer oparty na Klasie (problem "this")
// ============================================================

class TimerKlasowy {
  constructor(elementDOM) {
    this.elementDOM = elementDOM;
    this.sekundy = 0;
  }

  start() {
    setInterval(() => {
      this.sekundy++;
      this.elementDOM.innerHTML = `Licznik (Klasa): ${this.sekundy}`;
    }, 1000);
  }
}

// Uruchomienie Timera Klasowego
const timer1 = new TimerKlasowy(timerKlasowyOutput);
timer1.start();


// ============================================================
// ZADANIE 2: Timer oparty na Domknięciu
// ============================================================

function stworzTimerDomknieciowy(elementDOM) {
  let sekundy = 0;

  setInterval(() => {
    sekundy++;
    elementDOM.innerHTML = `Licznik (Domknięcie): ${sekundy}`;
  }, 1000);
}

// Uruchomienie Timera Domknięciowego
stworzTimerDomknieciowy(timerDomknieciowyOutput);
