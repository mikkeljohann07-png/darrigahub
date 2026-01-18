let tokens = 0;

function earnTokens() {
  tokens += Math.floor(Math.random() * 10) + 1;
  document.getElementById("tokenCount").textContent = "Tokens: " + tokens;
  document.getElementById("youScore").textContent = tokens;
}
