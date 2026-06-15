function rollDice() {
	const n = Number(document.getElementById('count').value);
	const values = [];
    const imgs = [];
    let total = 0;
	for (let i = 0; i < n; i++) {
        const v = Math.floor(Math.random() * 6) + 1;
        total += v;
		values.push(v);
		imgs.push(`
        <div class="die">
            <img src="dice-images/dice-${v}.png" alt="Die ${v}">
        </div>
        `);
	}

	document.getElementById('values').textContent = 'dice: ' + values.join(', ');
	document.getElementById('diceRow').innerHTML = imgs.join('');
	document.getElementById('total').textContent = 'Total: ' + total;
}

document.getElementById('roll').onclick = rollDice;

