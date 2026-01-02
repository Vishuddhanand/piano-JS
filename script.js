// Audio notes array
const notes = [
  new Audio("./note/28.mp3"),
  new Audio("./note/29.mp3"),
  new Audio("./note/30.mp3"),
  new Audio("./note/31.mp3"),
  new Audio("./note/32.mp3"),
  new Audio("./note/33.mp3"),
  new Audio("./note/34.mp3"),
  new Audio("./note/35.mp3"),
  new Audio("./note/36.mp3"),
  new Audio("./note/37.mp3"),
  new Audio("./note/38.mp3"),
  new Audio("./note/39.mp3"),
  new Audio("./note/40.mp3"),
  new Audio("./note/41.mp3"),
  new Audio("./note/42.mp3"),
  new Audio("./note/43.mp3"),
  new Audio("./note/44.mp3"),
  new Audio("./note/45.mp3"),
  new Audio("./note/46.mp3"),
  new Audio("./note/47.mp3"),
  new Audio("./note/48.mp3"),
  new Audio("./note/49.mp3"),
  new Audio("./note/50.mp3"),
  new Audio("./note/51.mp3"),
  new Audio("./note/52.mp3"),
  new Audio("./note/53.mp3"),
  new Audio("./note/54.mp3"),
  new Audio("./note/55.mp3"),
  new Audio("./note/56.mp3"),
  new Audio("./note/57.mp3"),
  new Audio("./note/58.mp3"),
  new Audio("./note/59.mp3"),
  new Audio("./note/60.mp3"),
  new Audio("./note/61.mp3"),
  new Audio("./note/62.mp3"),
  new Audio("./note/63.mp3"),
];

const keyMap = ["a","1","s","2","d","f","3","g","4","h","5","j","k","6","l","7","q","w","8","e","9","r","0","t","y","z","u","x","i","o","c","p","v","n","b","m"];


//  Select all piano keys
const pianoKeys = document.querySelectorAll(".piano-keys");

//  Function to highlight a key
function highlightKey(keyChar) {
  const keyEl = document.querySelector(`.piano-keys[data-key="${keyChar}"]`);
  if (!keyEl) return;

  keyEl.classList.add("active");
  setTimeout(() => keyEl.classList.remove("active"), 150);
}

//  Keyboard press listener
document.addEventListener("keydown", (e) => {
  if (e.repeat) return;

  const pressedKey = e.key;
  const index = keyMap.indexOf(pressedKey);

  if (index !== -1 && notes[index]) {
    notes[index].currentTime = 0;
    notes[index].play();
    highlightKey(pressedKey);
  }
});

//  Mouse click listener on piano keys
pianoKeys.forEach((key, i) => {
  key.addEventListener("click", () => {
    if (notes[i]) {
      notes[i].currentTime = 0;
      notes[i].play();
      key.classList.add("active");
      setTimeout(() => key.classList.remove("active"), 150);
    }
  });
});
