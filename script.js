const choiceButtons = document.querySelectorAll('#choice-buttons .btn');
const resultMessage = document.getElementById('result-message');
const resetBtn = document.getElementById('reset-btn');

function playRound() {
  const won = Math.random() < 0.5;

  resultMessage.textContent = won ? 'Has ganado' : 'Has perdido';
  resultMessage.className = `result ${won ? 'win' : 'lose'}`;
  resetBtn.classList.remove('hidden');

  choiceButtons.forEach((btn) => {
    btn.disabled = true;
  });
}

function resetGame() {
  resultMessage.textContent = '';
  resultMessage.className = 'result hidden';
  resetBtn.classList.add('hidden');

  choiceButtons.forEach((btn) => {
    btn.disabled = false;
  });
}

choiceButtons.forEach((btn) => {
  btn.addEventListener('click', playRound);
});

resetBtn.addEventListener('click', resetGame);
