const rates = {
    USD_PKR: 278.50,
    EUR_PKR: 301.20,
    GBP_PKR: 350.10,
    USD_EUR: 0.92,
    USD_AED: 3.67
};

const cardsContainer = document.getElementById("cards");

/**
 * Initialize Dashboard Cards
 */
function createCards() {
    cardsContainer.innerHTML = "";
    for (let pair in rates) {
        const value = rates[pair];

        cardsContainer.innerHTML += `
        <div class="card" id="card_${pair}">
            <h3>${pair.replace("_"," / ")}</h3>
            <div class="rate">
                <span class="buy-val">Buy: ${value.toFixed(2)}</span>
                <span id="arrow_${pair}" class="arrow">-</span>
            </div>
            <div class="rate">
                <span class="sell-val">Sell: ${(value + 0.70).toFixed(2)}</span>
            </div>
            <div class="updated" id="time_${pair}">Updated: Just now</div>
        </div>
        `;
    }
}

/**
 * Simulate Real-time Market Fluctuations
 */
setInterval(() => {
    for (let pair in rates) {
        const oldRate = rates[pair];
        const change = parseFloat((Math.random() * 0.5).toFixed(2));

        // Randomly go up or down
        if (Math.random() > 0.5) {
            rates[pair] += change;
        } else {
            rates[pair] -= change;
        }

        // Update UI elements
        const card = document.getElementById(`card_${pair}`);
        const arrow = document.getElementById(`arrow_${pair}`);
        const time = document.getElementById(`time_${pair}`);
        
        card.querySelector(".buy-val").innerText = "Buy: " + rates[pair].toFixed(2);
        card.querySelector(".sell-val").innerText = "Sell: " + (rates[pair] + 0.70).toFixed(2);

        if (rates[pair] > oldRate) {
            arrow.innerHTML = "↑";
            arrow.className = "green";
        } else if (rates[pair] < oldRate) {
            arrow.innerHTML = "↓";
            arrow.className = "red";
        }

        time.innerText = "Updated: " + new Date().toLocaleTimeString();
    }
}, 3000);

/**
 * Currency Conversion Logic
 */
function convert() {
    const from = document.getElementById("from").value;
    const to = document.getElementById("to").value;
    const amount = parseFloat(document.getElementById("amount").value);

    if (isNaN(amount) || amount <= 0) {
        alert("Please enter a valid positive amount");
        return;
    }

    let result;

    if (from === to) {
        result = amount;
    } else {
        const key = from + "_" + to;
        const reverseKey = to + "_" + from;

        if (rates[key]) {
            result = amount * rates[key];
        } else if (rates[reverseKey]) {
            result = amount / rates[reverseKey];
        } else {
            alert("This currency pair conversion is currently unavailable.");
            return;
        }
    }

    document.getElementById("result").innerText =
        `Result: ${result.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})} ${to}`;
}

// Run on load
createCards();