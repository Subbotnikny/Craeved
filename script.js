const questions = [
  {
    q: 'Какой крупный природный объект находится к востоку от Алматы и сильно влияет на климат города?',
    a: ['Каспийское море','Тянь-Шань','Уральские горы','Алтай','Памир'],
    correct: 1
  },
  {
    q: 'Какой из перечисленных видов транспорта обычно считается наиболее экологичным в городской среде?',
    a: ['Личный автомобиль с бензиновым двигателем','Электросамокат','Мотоцикл','Грузовой фургон','Вертолёт'],
    correct: 1
  },
  {
    q: 'Какой сезон чаще всего ассоциируется с повышенным уровнем пыли и смога в Алматы?',
    a: ['Зима','Весна','Лето','Осень','Круглый год одинаково'],
    correct: 1
  },
  {
    q: 'Что из перечисленного является примером возобновляемого источника энергии?',
    a: ['Уголь','Нефть','Газ','Солнечная энергия','Уран'],
    correct: 3
  },
  {
    q: 'Какой городской объект чаще всего высаживают для улучшения качества воздуха и создания тени?',
    a: ['Парковка','Скверы и аллеи деревьев','Торговый центр','Завод','Автобусная остановка'],
    correct: 1
  }
];

let current = 0;
let score = 0;
let answered = false;

const startBtn = document.getElementById('startBtn');
const nextBtn = document.getElementById('nextBtn');
const restartBtn = document.getElementById('restartBtn');
const questionTitle = document.getElementById('questionTitle');
const answersList = document.getElementById('answers');
const progressBar = document.getElementById('progressBar');
const totalEl = document.getElementById('total');
const correctEl = document.getElementById('correct');
const percentEl = document.getElementById('percent');

function startQuiz(){
  current = 0; score = 0; answered = false;
  document.getElementById('total').textContent = questions.length;
  renderQuestion();
  document.getElementById('restartBtn').style.display = 'none';
}

function renderQuestion(){
  const item = questions[current];
  questionTitle.textContent = `Вопрос ${current+1}: ${item.q}`;
  answersList.innerHTML = '';
  item.a.forEach((text, idx) => {
    const li = document.createElement('li');
    li.tabIndex = 0;
    li.dataset.index = idx;
    li.innerHTML = `<strong>${String.fromCharCode(65+idx)}.</strong> <span style="margin-left:8px">${text}</span>`;
    li.addEventListener('click', onSelect);
    li.addEventListener('keydown', (e)=>{ if(e.key === 'Enter' || e.key === ' ') onSelect.call(li,e) });
    answersList.appendChild(li);
  });
  updateProgress();
  nextBtn.disabled = true;
  answered = false;
}

function onSelect(e){
  if(answered) return;
  const li = this instanceof HTMLElement ? this : e.currentTarget;
  const idx = Number(li.dataset.index);
  const correctIdx = questions[current].correct;
  answered = true;

  // mark selected
  Array.from(answersList.children).forEach((el)=>el.classList.remove('selected'));
  li.classList.add('selected');

  if(idx === correctIdx){
    li.classList.add('correct');
    score++;
  } else {
    li.classList.add('incorrect');
    // highlight correct
    const correctElNode = answersList.querySelector(`[data-index='${correctIdx}']`);
    if(correctElNode) correctElNode.classList.add('correct');
  }

  nextBtn.disabled = false;
  updateScoreCard();
}

function updateProgress(){
  const pct = Math.round((current/questions.length)*100);
  progressBar.style.width = `${pct}%`;
}

function updateScoreCard(){
  totalEl.textContent = questions.length;
  correctEl.textContent = score;
  percentEl.textContent = `${Math.round((score/questions.length)*100)}%`;
}

nextBtn.addEventListener('click', ()=>{
  if(!answered) return;
  current++;
  if(current >= questions.length){
    finishQuiz();
  } else {
    renderQuestion();
  }
});

restartBtn.addEventListener('click', ()=>{
  startQuiz();
});

startBtn.addEventListener('click', ()=>{
  // scroll to quiz and start
  document.querySelector('#quiz').scrollIntoView({behavior:'smooth'});
  startQuiz();
});

function finishQuiz(){
  updateProgress();
  // show final state
  progressBar.style.width = '100%';
  document.getElementById('restartBtn').style.display = 'inline-block';
  nextBtn.disabled = true;
  // show summary alert (small) — оставим мягкое модальное
  setTimeout(()=>{
    alert(`Викторина окончена!\nПравильных ответов: ${score} из ${questions.length} (${Math.round((score/questions.length)*100)}%)`);
  },200);
}

// Инициализация данных в карточке результата
updateScoreCard();
// небольшая анимация появления прогресс-бара при загрузке
setTimeout(()=>{ progressBar.style.transition = 'width .6s ease'; },50);
