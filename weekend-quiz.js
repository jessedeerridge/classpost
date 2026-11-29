(() => {
 const questions = [
  ["しゅうまつ", "どこか", "へ", "いきましたか"],
  ["はい", "公園", "へ", "いきました"],
  ["いいえ", "どこへ", "も", "いきません", "でした"]
 ];
 const dialog = document.getElementById("weekendQuiz");
 const progress = document.getElementById("weekendQuizProgress");
 const answer = document.getElementById("weekendQuizAnswer");
 const choices = document.getElementById("weekendQuizChoices");
 const status = document.getElementById("weekendQuizStatus");
 const action = document.getElementById("weekendQuizAction");
 let questionIndex = 0;
 let shuffled = [];
 let selected = [];
 let correct = false;

 function render(focusWord) {
  answer.replaceChildren();
  choices.replaceChildren();
  function addWord(row, word) {
   const button = document.createElement("button");
   button.type = "button";
   button.textContent = word;
   button.disabled = correct;
   button.addEventListener("click", () => {
    if (row === answer) selected.splice(selected.indexOf(word), 1);
    else selected.push(word);
    status.textContent = "";
    render(word);
   });
   row.append(button);
   if (word === focusWord) button.focus();
  }
  selected.forEach(word => addWord(answer, word));
  shuffled.filter(word => !selected.includes(word)).forEach(word => addWord(choices, word));
  action.disabled = selected.length !== shuffled.length;
 }

 function showQuestion() {
  const words = questions[questionIndex];
  shuffled = [...words];
  for (let index = shuffled.length - 1; index > 0; index--) {
   const other = Math.floor(Math.random() * (index + 1));
   [shuffled[index], shuffled[other]] = [shuffled[other], shuffled[index]];
  }
  if (shuffled.every((word, index) => word === words[index])) shuffled.push(shuffled.shift());
  selected = [];
  correct = false;
  progress.textContent = `第 ${questionIndex + 1} 問（全 ${questions.length} 問）`;
  status.textContent = "";
  action.textContent = "答え合わせ";
  render();
  choices.firstElementChild.focus();
 }

 action.addEventListener("click", () => {
  if (correct) {
   questionIndex++;
   if (questionIndex < questions.length) showQuestion();
   else {
    dialog.close();
    document.getElementById("nameInput").focus();
   }
   return;
  }
  if (!questions[questionIndex].every((word, index) => word === selected[index])) {
   status.textContent = "順番が ちがいます。もう一度 やってみましょう。";
   return;
  }
  correct = true;
  status.textContent = "正解です！";
  action.textContent = questionIndex === questions.length - 1 ? "ホームへ" : "次の 問題へ";
  render();
 });
 dialog.addEventListener("cancel", event => event.preventDefault());
 dialog.showModal();
 showQuestion();
})();
