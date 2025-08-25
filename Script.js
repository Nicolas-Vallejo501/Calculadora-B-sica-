(() => {
  const keys = document.getElementById('keys');
  const output = document.getElementById('output');
  const history = document.getElementById('history');
  const modeToggle = document.getElementById('modeToggle');
  let expr = '';

  const isOperator = (c) => /[+\-*/%]/.test(c);

  function updateDisplay() { history.textContent = expr; }

  function append(value) {
    if (value === 'BACK') { expr = expr.slice(0,-1); updateDisplay(); return; }
    if (value === 'C') { expr=''; output.textContent='0'; updateDisplay(); return; }
    if (value === '=') { return evaluate(); }
    if (value === '.') {
      const parts = expr.split(/([+\-*/%])/);
      if (parts.at(-1).includes('.')) return;
      expr += (parts.at(-1)==='' ? '0.' : '.');
      updateDisplay(); return;
    }
    if (isOperator(value)) {
      if (!expr) return;
      expr = isOperator(expr.slice(-1)) ? expr.slice(0,-1)+value : expr+value;
      updateDisplay(); return;
    }
    expr += value;
    updateDisplay();
  }

  function evaluate() {
    if (!expr) return;
    const safe = expr.replace(/[^0-9+\-*/%.]/g,'');
    const trimmed = /[+\-*/%]$/.test(safe) ? safe.slice(0,-1) : safe;
    try {
      const result = Function(`\"use strict\"; return (${trimmed||'0'})`)();
      output.textContent = Number.isFinite(result) ? result : 'Error';
      expr = String(result);
      updateDisplay();
    } catch { output.textContent='Error'; }
  }

  keys.addEventListener('click', e => {
    const btn = e.target.closest('button.key');
    if (btn) append(btn.dataset.value);
  });

  window.addEventListener('keydown', e => {
    if (/[0-9]/.test(e.key)) return append(e.key);
    if (e.key==='Backspace') return append('BACK');
    if (e.key==='Delete'||e.key==='Escape') return append('C');
    if (e.key==='Enter'||e.key==='=') return append('=');
    if (['+','-','*','/','%','.'].includes(e.key)) return append(e.key);
    if (e.key.toLowerCase()==='x') return append('*');
  });

  // ----- Modo nocturno / diurno -----
  modeToggle.addEventListener('change', () => {
    document.body.classList.toggle('dark', !modeToggle.checked);
    document.body.classList.toggle('light', modeToggle.checked);
  });

  updateDisplay();
})();
