function calculate() {
    let balance = parseFloat(document.getElementById('balance').value) || 0;
    let riskPct = parseFloat(document.getElementById('risk').value) || 0;
    let slPct = parseFloat(document.getElementById('stopLoss').value) || 0;
    let rr = parseFloat(document.getElementById('rr').value) || 0;
    let leverage = parseFloat(document.getElementById('leverage').value) || 1;

    let riskAmount = balance * (riskPct / 100);
    let posSize = riskAmount / (slPct / 100);
    let marginReq = posSize / leverage;

    let slDollar = posSize * (slPct / 100);
    let tpDollar = slDollar * rr;

    document.getElementById('posSize').textContent = posSize.toFixed(2);
    document.getElementById('margin').textContent = marginReq.toFixed(2);
    document.getElementById('slDollar').textContent = slDollar.toFixed(2);
    document.getElementById('slPercent').textContent = slPct.toFixed(2);
    document.getElementById('tpDollar').textContent = tpDollar.toFixed(2);
    document.getElementById('tpPercent').textContent = (slPct * rr).toFixed(2);
}

document.querySelectorAll('input').forEach(input => {
    input.addEventListener('input', calculate);
});

calculate();