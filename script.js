let products = [];
let totalAmount = 0;

function addProduct() {
    let name = document.getElementById("pName").value;
    let qty = Number(document.getElementById("pQty").value);
    let price = Number(document.getElementById("pPrice").value);

    if (!name || !qty || !price) return;

    let total = qty * price;
    products.push({ name, qty, price, total });

    updateList();
}

function updateList() {
    let table = document.getElementById("productList");
    table.innerHTML = "";
    totalAmount = 0;

    products.forEach(p => {
        totalAmount += p.total;
        table.innerHTML += `
            <tr>
                <td>${p.name}</td>
                <td>${p.qty}</td>
                <td>₹${p.price}</td>
                <td>₹${p.total}</td>
            </tr>`;
    });

    document.getElementById("total").innerText = totalAmount;
}
function updateTable() {
    let table = document.getElementById("productList");
    table.innerHTML = `
        <tr>
            <th>பெயர்</th>
            <th>எண்ணிக்கை</th>
            <th>விலை</th>
            <th>மொத்தம்</th>
            <th>நீக்கு</th>
        </tr>
    `;

    products.forEach((p, index) => {
        table.innerHTML += `
            <tr>
                <td>${p.name}</td>
                <td>${p.qty}</td>
                <td>₹${p.price}</td>
                <td>₹${p.total}</td>
                <td>
                    <button onclick="deleteProduct(${index})" 
                        style="background:red;color:white;border:none;padding:5px 10px;border-radius:5px;">
                        X
                    </button>
                </td>
            </tr>
        `;
    });
}
function updateBalance() {
    let paid = Number(document.getElementById("paidAmount").value);
    document.getElementById("balance").innerText = totalAmount - paid;
}

function saveBill() {
    let customer = document.getElementById("custName").value;
    let paid = Number(document.getElementById("paidAmount").value);
    let balance = totalAmount - paid;

    let bill = { customer, total: totalAmount, paid, balance };

    let saved = JSON.parse(localStorage.getItem("savedBills")) || [];
    saved.push(bill);

    localStorage.setItem("savedBills", JSON.stringify(saved));

    alert("பில் சேமிக்கப்பட்டது!");
}

function clearAll() {
    products = [];
    updateList();
    document.getElementById("balance").innerText = 0;
}