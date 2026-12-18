const characters = [
  { name: "Steve",     img: "assets/Steve.png" },
  { name: "El Primo",  img: "assets/El_Primo.png" },
  { name: "Skeleton",  img: "assets/Skeleton.png" },
  { name: "Jacky",     img: "assets/Jacky.png" }
];

const state = { round: characters.slice(), index: 0, roundNumber: 1, champion: null, nextRound: [] }; // [NEW IN L2] winners collected

const ui = {
  game:   document.getElementById("game"),
  c1Img:  document.getElementById("char1-img"),
  c1Name: document.getElementById("char1-name"),
  c2Img:  document.getElementById("char2-img"),
  c2Name: document.getElementById("char2-name"),
  vote1:  document.getElementById("vote1"),
  vote2:  document.getElementById("vote2"),
  cards:  document.querySelectorAll(".card")               // [NEW in L2]
};

const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
ui.status = el("p", "subtitle status-box", "Round 1 — Make your pick!");
ui.game.before(ui.status);

const votes = [ui.vote1, ui.vote2];
const setStatus = t => ui.status.textContent = t;
const setButtons = on => votes.forEach(b => b.disabled = !on);          // [NEW in L2]
const clearStyles = () => ui.cards.forEach(c => c.classList.remove("win","dim")); // [NEW in L2]
const highlightWin = win => ui.cards.forEach((c,i)=>{                    // [NEW in L2]
  c.classList.toggle("win", i===win);  // [NEW in L2]
  c.classList.toggle("dim", i!==win);  // [NEW in L2]
});

function getPair() {
  const i = state.index * 2;
  return [state.round[i], state.round[i + 1]];
}

function showPair() {
  const [a, b] = getPair();
  ui.c1Img.src = a.img; ui.c1Name.textContent = a.name;
  ui.c2Img.src = b.img; ui.c2Name.textContent = b.name;
  setButtons(true);                                                   // [NEW in L2]
  clearStyles();                                                      // [NEW in L2]
  setStatus(state.round.length === 2 ? "Final Round" : `Round ${state.roundNumber}`);
}

function goNextRound(){
  state.round = state.round.filter((_,i) => i % 2 === 0);
  state.index = 0;
  state.roundNumber++;
  showPair();
}

function announceChampion(){
  setStatus(`${state.champion.name} is the Champion!🎉`);
  votes.forEach(b => b.classList.add("hidden"));
}

function vote(side) {
  const [a, b] = getPair();
  const picked = side === 0 ? a : b;
  setStatus(`You picked ${picked.name}!`);
  highlightWin(side);                                                 // [NEW in L2]
  setButtons(false);  
     state.round[state.index * 2] = picked;      //L3
       // [NEW in L2]
  setTimeout(() => {                                                  // [NEW in L2]
    state.index++;
    const finishedRound = state.index * 2 >= state.round.length;  //L3
    if (!finishedRound) return showPair();

    if (state.round.length ===2){
      state.champion = picked;
      announceChampion();
    } else {
      goNextRound();
    }
  }, 700);
}

votes.forEach((btn, i) => btn.addEventListener("click", () => vote(i)));
showPair();