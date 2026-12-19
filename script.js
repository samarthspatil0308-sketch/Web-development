let totalTransactions = 0;
let fraudCount = 0;
let intervalId = null;

const locations = ["New York, US", "London, UK", "Tokyo, JP", "Lagos, NG", "São Paulo, BR", "Unknown Proxy"];

function generateTransaction() {
    totalTransactions++;
    const amount = (Math.random() * 500 + 5).toFixed(2);
    const location = locations[Math.floor(Math.random() * locations.length)];
    
    // Simple heuristic rule acting as our "ML Model"
    const isSuspicious = amount > 400 || location === "Unknown Proxy";
    const riskScore = isSuspicious ? (Math.random() * 0.3 + 0.7).toFixed(2) : (Math.random() * 0.2).toFixed(2);
    
    if (isSuspicious) fraudCount++;

    // Update metrics UI
    document.getElementById("total-count").innerText = totalTransactions;
    document.getElementById("fraud-count").innerText = fraudCount;

    // Append to table
    const tbody = document.getElementById("transaction-log");
    const row = document.createElement("tr");
    
    row.innerHTML = `
        #${Math.floor(Math.random() * 89999 + 10000)}
        $${amount}
        ${location}
        ${riskScore}
        ${isSuspicious ? '<span class="badge-fraud">BLOCKED (Fraud)</span>' : '<span class="badge-safe">APPROVED</span>'}
    `;
    
    tbody.prepend(row);

    // Keep table clean (max 10 rows)
    if (tbody.rows.length > 10) {
        tbody.deleteRow(10);
    }
}

document.getElementById("start-btn").addEventListener("click", () => {
    if (!intervalId) {
        intervalId = setInterval(generateTransaction, 800); // Generates a new transaction every 0.8 seconds
    }
});

document.getElementById("stop-btn").addEventListener("click", () => {
    clearInterval(intervalId);
    intervalId = null;
});