(() => {
  const screen = document.getElementById('transitionScreen');
  const shell = document.getElementById('archive');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let entered = false;
  function enterArchive() {
    if (entered) return;
    entered = true;
    document.body.classList.add('archive-entering');
    shell.classList.add('ready');
    screen.classList.add('fracture');
    window.setTimeout(() => screen.classList.add('done'), 850);
    window.setTimeout(() => { screen.hidden = true; document.body.classList.remove('archive-entering'); }, 1900);
  }
  document.getElementById('skipTransition').addEventListener('click', enterArchive);
  if (reduceMotion) {
    shell.classList.add('ready');
    screen.hidden = true;
    entered = true;
  } else {
    // Hold the public image, fracture the signal, then reveal the archive hero
    // underneath using the same cover image for visual continuity.
    shell.classList.add('ready');
    window.setTimeout(() => screen.classList.add('fracture'), 2350);
    window.setTimeout(enterArchive, 3900);
  }

  // Expandable responsibility cards: keep the focus on one actor at a time.
  const responsibilityCards = [...document.querySelectorAll('.responsibility-card')];
  responsibilityCards.forEach(card => card.addEventListener('toggle', () => {
    if (card.open) responsibilityCards.forEach(other => { if (other !== card) other.open = false; });
    const mark = card.querySelector('.expand-mark');
    if (mark) mark.textContent = card.open ? '−' : '＋';
  }));

  const claimReadouts = {
    brand: ['THE BRAND / PRODUCT CLAIM', 'Who supplied the product information? Who checked the evidence behind the comfort claim?', 'MARKER 01 / BRAND'],
    team: ['THE TEAM / SCRIPTED VOICE', 'Who shaped the first-person line, and was it clearly distinguished from a documented product experience?', 'MARKER 02 / PRODUCTION'],
    character: ['THE CHARACTER / VIRTUAL EXPERIENCE', 'The character can deliver a personal-sounding line. It cannot independently wear or experience the product.', 'MARKER 03 / VIRTUAL IP']
  };
  document.querySelectorAll('[data-claim]').forEach(button => button.addEventListener('click', () => {
    document.querySelectorAll('[data-claim]').forEach(item => item.classList.toggle('active', item === button));
    const [title, copy, index] = claimReadouts[button.dataset.claim];
    document.getElementById('claimTitle').textContent = title;
    document.getElementById('claimText').textContent = copy;
    document.getElementById('claimIndex').textContent = index;
  }));

  const layers = [
    ['SCRIPT & PERSONA','Words, tone, biography and recurring traits are written to make the character feel consistent and recognisable.','Who decided that a scripted line should sound like a personal product experience?'],
    ['CHARACTER DESIGN','Appearance, expressions, styling and visual identity turn a concept into a recognisable virtual person.','Who controls the character’s public identity and how it is presented?'],
    ['VISUAL PRODUCTION','Images, animation, rendering and compositing make the virtual character appear present in everyday settings.','What parts of the “real-life” scene are constructed or staged?'],
    ['EDITING','Captions, pacing, music and post-production shape what audiences notice and how a message feels.','Which edits make the endorsement feel spontaneous or authentic?'],
    ['BRAND COLLABORATION','Campaign briefs, product information and approval processes connect the character to commercial claims.','Who checks that a product claim has evidence behind it?'],
    ['MANAGEMENT','The account is kept active through planning, posting, community interaction and ongoing persona maintenance.','Who speaks publicly when a campaign needs an explanation?']
  ];
  const layerButtons = [...document.querySelectorAll('.layer')];
  function setLayer(index) {
    layerButtons.forEach((button,i) => {
      const selected = Number(button.dataset.layer) === index;
      button.classList.toggle('active', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    const item = layers[index];
    const layerNumber = String(index + 1).padStart(2, '0');
    document.getElementById('layerCount').textContent = `LAYER ${layerNumber} / 06`;
    document.getElementById('layerTitle').textContent = item[0];
    document.getElementById('layerText').textContent = item[1];
    document.getElementById('layerQuestion').textContent = item[2];
    document.getElementById('layerProgress').style.width = `${(index+1)/6*100}%`;
  }
  layerButtons.forEach(button => button.addEventListener('click', () => setLayer(Number(button.dataset.layer))));
  document.querySelectorAll('[data-layer-visual]').forEach(button => button.addEventListener('click', () => {
    const index = Number(button.dataset.layerVisual);
    setLayer(index);
    document.querySelectorAll('[data-layer-visual]').forEach(node => node.classList.toggle('active', node === button));
  }));
  layerButtons.forEach(button => button.addEventListener('click', () => {
    const index = Number(button.dataset.layer);
    document.querySelectorAll('[data-layer-visual]').forEach(node => node.classList.toggle('active', Number(node.dataset.layerVisual) === index));
  }));
  setLayer(0);
  document.querySelector('[data-layer-visual="0"]')?.classList.add('active');

  const viewpointTexts = [
    ['POSITION 01 / THE NON-HUMAN VIEW','This position separates the character from human agency. But it raises another question: if the character cannot answer, which people or organisations should be visible instead?'],
    ['POSITION 02 / THE TRUST VIEW','A virtual identity can still create a personal feeling. This view asks whether audiences deserve a clear explanation when a human-like endorsement shapes their decisions.'],
    ['POSITION 03 / THE ACCOUNTABILITY VIEW','This position focuses on traceability: audiences need to know which organisation operates the account, who can explain the claim, and where updates will appear.']
  ];
  document.querySelectorAll('.viewpoint').forEach(button => button.addEventListener('click', () => {
    document.querySelectorAll('.viewpoint').forEach(b => b.classList.toggle('active', b === button));
    const [label,copy] = viewpointTexts[Number(button.dataset.view)];
    document.getElementById('viewLabel').textContent = label;
    document.getElementById('viewResponse').textContent = copy;
  }));

  const questions = [
    {q:'If a virtual influencer’s product endorsement is challenged, who should be expected to respond?',a:['The brand','The account operator','The production team','More than one party']},
    {q:'Why might audiences still feel emotionally connected to a virtual influencer?',a:['The character feels relatable','The story feels consistent','The platform encourages interaction','A combination of these']},
    {q:'Should virtual influencers’ commercial endorsements face clear accountability expectations?',a:['Yes, similar expectations','Yes, but adapted to virtual production','Only when a claim is misleading','I am not sure yet']}
  ];
  let answers = [], current = 0;
  const questionNode = document.getElementById('quizQuestion');
  const resultNode = document.getElementById('quizResult');
  function renderQuestion() {
    resultNode.hidden = true; questionNode.hidden = false;
    const q = questions[current];
    document.getElementById('quizStep').textContent = `QUESTION 0${current+1} / 03`;
    document.querySelectorAll('.quiz-progress i').forEach((el,i) => el.classList.toggle('current', i <= current));
    questionNode.innerHTML = `<h3>${q.q}</h3><div class="quiz-options">${q.a.map(answer => `<button type="button" data-answer="${answer.replaceAll('"','&quot;')}">${answer}</button>`).join('')}</div>`;
    questionNode.querySelectorAll('button').forEach(button => button.addEventListener('click', () => {
      answers[current] = button.dataset.answer;
      current++;
      if (current < questions.length) renderQuestion(); else showResult();
    }));
  }
  function showResult() {
    questionNode.hidden = true; resultNode.hidden = false;
    document.getElementById('quizStep').textContent = 'REFLECTION / COMPLETE';
    document.querySelectorAll('.quiz-progress i').forEach(el => el.classList.add('current'));
    document.getElementById('quizSummary').textContent = `You prioritised “${answers[0]}” as a responder, saw audience connection through “${answers[1].toLowerCase()}”, and chose “${answers[2].toLowerCase()}” on accountability. These choices are not a score or a verdict. They show how responsibility depends on what we expect brands, operators and production teams to make visible.`;
  }
  document.getElementById('restartQuiz').addEventListener('click', () => { answers=[]; current=0; renderQuestion(); });
  renderQuestion();

  const priorityFeedback = {
    'Clear operator identity':'This makes it easier to know who manages the account and where a question should be directed. It still does not establish whether the product claim is true.',
    'Evidence for claims':'This makes the product statement easier to assess. It still leaves open who is responsible for publishing, correcting and updating the campaign.',
    'Visible virtual disclosure':'This helps audiences understand that the speaker is virtual. It does not, by itself, explain the source of the product experience.',
    'Shared responsibility rules':'This recognises that commercial endorsements involve multiple actors. The challenge is to make roles clear without allowing responsibility to disappear between them.'
  };
  document.querySelectorAll('.priority-options button').forEach(button => button.addEventListener('click', () => {
    document.querySelectorAll('.priority-options button').forEach(b => b.classList.toggle('selected', b === button));
    document.querySelector('.priority-feedback').textContent = priorityFeedback[button.textContent];
  }));

  // A single open future card keeps the branching section visually calm.
  const futureCards = [...document.querySelectorAll('.future-card')];
  futureCards.forEach(card => card.addEventListener('toggle', () => {
    if (card.open) futureCards.forEach(other => { if (other !== card) other.open = false; });
    const icon = card.querySelector('summary i');
    if (icon) icon.textContent = card.open ? '−' : '＋';
  }));
})();
