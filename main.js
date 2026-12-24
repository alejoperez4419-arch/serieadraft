let selectedCards = [];

function showSection(id) {
  document.querySelectorAll('.section').forEach(section => section.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

// SECTION 1 → 2
function goToCards() {
  const playerID = document.getElementById('playerID').value.trim();
  if (!playerID) {
    document.getElementById('playerID').focus();
    alert('Please enter your Player ID');
    return;
  }

  showSection('section2');
  const container = document.getElementById('cardsContainer');
  container.innerHTML = '';
  selectedCards = [];
  updateSelectedCount();

  for (let i = 1; i <= 6; i++) {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'card';
    card.setAttribute('aria-pressed', 'false');
    card.setAttribute('aria-label', `Select reward card ${i}`);
    card.innerHTML = `<img src="${i}.png" alt="Winter reward card ${i}">`;
    card.onclick = () => toggleSelect(card, `card${i}`);
    container.appendChild(card);
  }

  const specialCards = [
    { img: 'draft.png', amount: 100000, type: 'Draft' },
    { img: 'fcpoint.png', amount: 100000, type: 'FC Points' },
    { img: 'coin.png', amount: 100000, type: 'Star Shard' }
  ];

  specialCards.forEach(item => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'card';
    card.setAttribute('aria-pressed', 'false');
    card.setAttribute('aria-label', `Select ${item.amount} ${item.type}`);
    card.innerHTML = `<img src="${item.img}" alt="${item.type}"><div>${item.amount.toLocaleString('en-US')} ${item.type}</div>`;
    card.onclick = () => toggleSelect(card, `${item.amount}|${item.type}|${item.img}`);
    container.appendChild(card);
  });
}

function toggleSelect(card, value) {
  const isSelected = card.classList.toggle('selected');
  card.setAttribute('aria-pressed', String(isSelected));
  if (isSelected) selectedCards.push(value);
  else selectedCards = selectedCards.filter(item => item !== value);
  updateSelectedCount();
}

function updateSelectedCount() {
  const count = document.getElementById('selectedCount');
  if (count) count.textContent = `${selectedCards.length} SELECTED`;
}

function backToPlayer() { showSection('section1'); }

// SECTION 2 → 3
function goToSearching() {
  if (selectedCards.length === 0) {
    alert('Select at least one card');
    return;
  }

  showSection('section3');
  document.getElementById('searchingPlayer').innerText = 'ID: ' + document.getElementById('playerID').value.trim();

  let dots = 0;
  const loading = document.getElementById('loadingText');
  const interval = setInterval(() => {
    dots = (dots + 1) % 4;
    loading.innerText = 'Loading' + '.'.repeat(dots);
  }, 400);

  setTimeout(() => {
    clearInterval(interval);
    showFinal();
  }, 1500);
}

// SECTION 3 → 4
function showFinal() {
  showSection('section4');
  const final = document.getElementById('finalCards');
  final.innerHTML = '';

  selectedCards.forEach(item => {
    const card = document.createElement('div');
    card.className = 'card selected';
    if (item.includes('|')) {
      const [amount, type, img] = item.split('|');
      card.innerHTML = `<img src="${img}" alt="${type}"><div>${Number(amount).toLocaleString('en-US')} ${type}</div>`;
    } else {
      const num = item.replace('card', '');
      card.innerHTML = `<img src="${num}.png" alt="Winter reward card ${num}">`;
    }
    final.appendChild(card);
  });

  if (typeof confetti === 'function') {
    confetti({ spread: 360, particleCount: 150, origin: { y: 0.58 }, colors: ['#8df5ff', '#ffffff', '#3f9cff', '#23d8d0'] });
  }
}

function restart() {
  selectedCards = [];
  updateSelectedCount();
  document.getElementById('playerID').value = '';
  document.getElementById('cardsContainer').innerHTML = '';
  document.getElementById('finalCards').innerHTML = '';
  showSection('section1');
}
