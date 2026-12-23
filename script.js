const $ = id => document.getElementById(id);
let tip = 15;
const fmt = cents => (cents / 100).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});

function calc() {
  const bill = parseFloat($('bill').value.replace(',', '.'));
  const n = Math.max(1, Math.min(50, parseInt($('people').value, 10) || 1));
  if (!(bill >= 0)) {
    $('each').textContent = '0.00';
    $('detail').textContent = 'Enter the bill as a number, for example 86.40.';
    $('detail').className = 'status bad';
    return;
  }
  const cents = Math.round(bill * 100);
  const tipC = Math.round(cents * tip / 100);
  const total = cents + tipC;
  const base = Math.floor(total / n), extra = total % n;
  $('each').textContent = fmt(extra ? base + 1 : base);
  let text = 'Tip ' + fmt(tipC) + ', total ' + fmt(total) + '.';
  if (extra) text += ' The total does not divide evenly: ' + (n - extra) + (n - extra === 1 ? ' person pays ' : ' people pay ') + fmt(base) + ' and ' + extra + (extra === 1 ? ' pays ' : ' pay ') + fmt(base + 1) + '.';
  $('detail').textContent = text;
  $('detail').className = 'status';
}
function setTip(v, fromButton) {
  tip = v;
  document.querySelectorAll('[data-tip]').forEach(b => b.setAttribute('aria-pressed', fromButton && Number(b.dataset.tip) === v));
  if (fromButton) $('custom').value = '';
  calc();
}
document.querySelectorAll('[data-tip]').forEach(b => b.onclick = () => setTip(Number(b.dataset.tip), true));
$('custom').oninput = () => { const v = parseFloat($('custom').value); if (v >= 0) setTip(Math.min(v, 100), false); };
$('bill').oninput = calc;
$('people').oninput = calc;
$('minus').onclick = () => { $('people').value = Math.max(1, (parseInt($('people').value, 10) || 1) - 1); calc(); };
$('plus').onclick = () => { $('people').value = Math.min(50, (parseInt($('people').value, 10) || 1) + 1); calc(); };
calc();
