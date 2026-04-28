// Data Store (LocalStorage se purana data uthayega ya khali array)
let inventory = JSON.parse(localStorage.getItem('clinicInventory')) || [];

// Function: Days Left Calculate karne ke liye
function calculateDaysLeft(expiryDate) {
    const today = new Date();
    const expiry = new Date(expiryDate);
    const diffTime = expiry - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
}

// Function: Dashboard ko Update karne ke liye
function updateDashboard() {
    const mainTable = document.querySelector("#mainInventoryBody");
    const expiryTable = document.querySelector("#expiryAlertBody");
    const lowStockTable = document.querySelector("#lowStockBody");
    
    // Stats Counters
    let total = inventory.length;
    let expired = 0;
    let expiringSoon = 0;
    let lowStock = 0;

    // Tables Clear karein
    mainTable.innerHTML = "";
    expiryTable.innerHTML = "";
    lowStockTable.innerHTML = "";

    inventory.forEach((item, index) => {
        const daysLeft = calculateDaysLeft(item.expiryDate);
        let status = "Safe";
        let statusClass = "text-green-500";

        // Expiry Logic
        if (daysLeft <= 0) {
            status = "Expired";
            statusClass = "text-red-600 font-bold";
            expired++;
        } else if (daysLeft <= 30) {
            status = "Expiring Soon";
            statusClass = "text-yellow-600 font-bold";
            expiringSoon++;
        }

        // Low Stock Logic
        if (parseInt(item.quantity) <= 10) {
            lowStock++;
        }

        // 1. Master Inventory Table Fill karein
        mainTable.innerHTML += `
            <tr class="hover:bg-slate-50 transition">
                <td class="px-6 py-4">${index + 1}</td>
                <td class="px-6 py-4 font-semibold">${item.name}</td>
                <td class="px-6 py-4 font-mono">${item.batch}</td>
                <td class="px-6 py-4">${item.quantity}</td>
                <td class="px-6 py-4">${item.purchaseDate}</td>
                <td class="px-6 py-4">${item.expiryDate}</td>
                <td class="px-6 py-4 ${statusClass}">${daysLeft <= 0 ? 'EXPIRED' : daysLeft + ' Days'}</td>
                <td class="px-6 py-4 text-center">
                    <i class="fas ${daysLeft <= 0 ? 'fa-times-circle text-red-500' : 'fa-check-circle text-green-500'}"></i>
                </td>
            </tr>
        `;

        // 2. Expiry Alert Table Fill karein (Sirf agar 30 din se kam ho)
        if (daysLeft <= 30) {
            expiryTable.innerHTML += `
                <tr class="${daysLeft <= 0 ? 'bg-red-50' : ''}">
                    <td class="px-6 py-4 font-medium">${item.name}</td>
                    <td class="px-6 py-4 ${daysLeft <= 0 ? 'text-red-600 font-bold' : ''}">${daysLeft} Days</td>
                    <td class="px-6 py-4"><span class="px-2 py-1 ${daysLeft <= 0 ? 'bg-red-600 text-white' : 'bg-yellow-100 text-yellow-700'} rounded-full text-xs font-bold">${status}</span></td>
                    <td class="px-6 py-4 text-blue-600 cursor-pointer" onclick="deleteItem(${index})">Remove</td>
                </tr>
            `;
        }

        // 3. Low Stock Alert Table Fill karein
        if (parseInt(item.quantity) <= 10) {
            lowStockTable.innerHTML += `
                <tr>
                    <td class="px-6 py-4 font-medium">${item.name}</td>
                    <td class="px-6 py-4 font-bold text-orange-600">${item.quantity} units</td>
                    <td class="px-6 py-4"><span class="text-orange-500 font-bold text-[10px]">LOW STOCK</span></td>
                </tr>
            `;
        }
    });

    // Update Stats Cards
    document.getElementById("totalMedicines").innerText = total;
    document.getElementById("expiredCount").innerText = expired;
    document.getElementById("soonCount").innerText = expiringSoon;
    document.getElementById("lowStockCount").innerText = lowStock;
}

// Function: Naya Data Add karne ke liye (Dummy data test karne ke liye)
function addSampleData() {
    const sample = {
        name: "Azithromycin 500mg",
        batch: "AZ-991",
        quantity: "5",
        purchaseDate: "2026-04-01",
        expiryDate: "2026-05-10" // Example date
    };
    inventory.push(sample);
    localStorage.setItem('clinicInventory', JSON.stringify(inventory));
    updateDashboard();
}

// Initialize on Load
window.onload = updateDashboard;