'use strict';
console.log('Calculator page loaded');

// Tip Calculator
const bill = document.getElementById('bill');
const tip = document.getElementById('tip');
const btn = document.getElementById('calculate');
const out = document.getElementById('output');

btn.addEventListener('click', function() {

    if (bill.value === '' || tip.value === '') {
        out.textContent = 'Please enter both values.';
        return;
    }

    const billAmount = Number(bill.value);
    const tipPercent = Number(tip.value);

    if (!Number.isFinite(billAmount) ||
        !Number.isFinite(tipPercent) ||
        billAmount <= 0 || tipPercent < 0 || tipPercent > 100) {

        out.textContent = 'Please enter valid values.';
        return;
    }

    const tipAmount = billAmount * tipPercent / 100;
    const total = billAmount + tipAmount;

    out.textContent = 'Tip: ' + tipAmount.toFixed(2) +
        ' | Total: ' + total.toFixed(2);
});


// Grade Average
function average3(a, b, c) {
    return (a + b + c) / 3;
}

const g1 = document.getElementById('g1');
const g2 = document.getElementById('g2');
const g3 = document.getElementById('g3');
const avgBtn = document.getElementById('average');
const avgOut = document.getElementById('avgOutput');

avgBtn.addEventListener('click', function() {

    if (g1.value === '' || g2.value === '' || g3.value === '') {
        avgOut.textContent = 'Please enter all three grades.';
        return;
    }

    const a = Number(g1.value);
    const b = Number(g2.value);
    const c = Number(g3.value);

    if (!Number.isFinite(a) || !Number.isFinite(b) ||
        !Number.isFinite(c) ||
        a < 0 || a > 100 ||
        b < 0 || b > 100 ||
        c < 0 || c > 100) {

        avgOut.textContent = 'Enter grades between 0 and 100.';
        return;
    }

    const result = average3(a, b, c);

    avgOut.textContent = 'Your average is: ' + result.toFixed(2);
});
