// Highlight the current page in the navbar
(function () {
    var page = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    if (page === "dashboard.html") page = "admin-login.html";
    document.querySelectorAll(".navbar .nav-link").forEach(function (link) {
        if (link.getAttribute("href").toLowerCase() === page) {
            link.classList.add("active");
        }
    });
})();

function goToMenu() {
    window.location.href = "menu.html";
}


function showCategory(category) {
    let items = document.querySelectorAll("#menuItems > div");

    items.forEach(function(item) {
        if (category === "all" || item.dataset.category === category) {
            item.style.display = "";
        } else {
            item.style.display = "none";
        }
    });

    // Mark the selected category button
    document.querySelectorAll(".featured > button").forEach(function(btn) {
        btn.classList.toggle("active",
            btn.getAttribute("onclick") === "showCategory('" + category + "')");
    });
}

if (document.getElementById("menuItems")) {
    showCategory("all");
}



let totalBill = 0;

function addOrder() {

    let food = document.getElementById("foodItem").value;
    let quantity = Number(document.getElementById("quantity").value);

    let prices = {
        "Chicken Burger": 450,
        "Chicken Biryani": 350,
        "Beef Biryani": 900,
        "Pizza": 1200,
        "Chicken Wings": 500,
        "Chocolate Cake": 300,
        "Fresh Juice": 200,
        "Coffee": 250,
        "Loaded Fries": 500,
        "Chocolate ice cream": 200,
        "Strawberry ice cream": 200,


    }

    

    if (quantity < 1 || !Number.isInteger(quantity)) {
        alert("Please enter a valid quantity!");
        return;
    }

    let price = prices[food];
    let total = price * quantity;

    totalBill = totalBill + total;

    let table = document.getElementById("orderTable");

    let row = table.insertRow();

    row.insertCell(0).innerHTML = food;
    row.insertCell(1).innerHTML = quantity;
    row.insertCell(2).innerHTML = "Rs. " + price;
    row.insertCell(3).innerHTML = "Rs. " + total;

    document.getElementById("grandTotal").innerHTML =
        "Grand Total: Rs. " + totalBill;

}


function placeOrder() {

    let name = document.getElementById("customerName").value;
    let phone = document.getElementById("phone").value;

    let table = document.getElementById("orderTable");

    if (name.trim() === "" || phone.trim() === "") {
        alert("Please enter your name and phone number!");
        return;
    }

    if (table.rows.length === 0) {
        alert("Please add at least one food item!");
        return;
    }

    // Get existing orders
    let orders = JSON.parse(localStorage.getItem("restaurantOrders")) || [];

    // Create new order
    let newOrder = {
        id: Date.now(),
        customer: name,
        phone: phone,
        items: [],
        total: totalBill,
        status: "Pending",
        date: new Date().toLocaleString()
    };

    // Collect food items
    for (let i = 0; i < table.rows.length; i++) {

        let row = table.rows[i];

        newOrder.items.push({
            food: row.cells[0].innerText,
            quantity: row.cells[1].innerText,
            price: row.cells[2].innerText,
            total: row.cells[3].innerText
        });

    }

    // Save order in browser
    orders.push(newOrder);

    localStorage.setItem("restaurantOrders", JSON.stringify(orders));

    document.getElementById("message").innerHTML =
        "Thank you " + name + "! Your order has been saved successfully.";

}

function bookTable(event) {

    event.preventDefault();

    let name = document.getElementById("reserveName").value;
    let phone = document.getElementById("reservePhone").value;
    let date = document.getElementById("reserveDate").value;
    let time = document.getElementById("reserveTime").value;
    let guests = document.getElementById("guests").value;

    if (date < new Date().toLocaleDateString("en-CA")) {
        alert("Please select a future date!");
        return;
    }

    // Get existing reservations
    let reservations = JSON.parse(
        localStorage.getItem("restaurantReservations")
    ) || [];

    // Create new reservation
    let newReservation = {
        id: Date.now(),
        name: name,
        phone: phone,
        date: date,
        time: time,
        guests: guests
    };

    // Save reservation
    reservations.push(newReservation);

    localStorage.setItem(
        "restaurantReservations",
        JSON.stringify(reservations)
    );

    document.getElementById("reservationMessage").innerHTML =
        "Thank you " + name +
        "! Your table for " + guests +
        " guests has been reserved successfully.";

    document.getElementById("reservationForm").reset();

}

function adminLogin(event) {
    event.preventDefault();

    let username = document.getElementById("adminUsername").value;
    let password = document.getElementById("adminPassword").value;

    if (username === "admin" && password === "Foodies123") {
        sessionStorage.setItem("adminLoggedIn", "true");
        window.location.href = "dashboard.html";
    } 
    else {
        document.getElementById("loginMessage").innerText =
            "Incorrect username or password!";
    }
}


function adminLogout() {

    sessionStorage.removeItem("adminLoggedIn");

    window.location.href = "admin-login.html";

}
function loadDashboard() {

    let orders = JSON.parse(
        localStorage.getItem("restaurantOrders")
    ) || [];

    let reservations = JSON.parse(
        localStorage.getItem("restaurantReservations")
    ) || [];

    // Update dashboard statistics
    document.getElementById("totalOrders").innerText = orders.length;

    document.getElementById("totalReservations").innerText =
        reservations.length;

    let revenue = 0;

    orders.forEach(function(order) {
        revenue += Number(order.total) || 0;
    });

    document.getElementById("totalRevenue").innerText =
        "Rs. " + revenue;

    // Display customer orders
    let ordersTable = document.getElementById("ordersTable");
    ordersTable.innerHTML = "";

    orders.forEach(function(order) {

        let row = ordersTable.insertRow();

        let foodNames = (order.items || [])
            .map(function(item) {
                return item.food;
            }).join(", ");

        row.insertCell(0).innerText = order.id;
        row.insertCell(1).innerText = order.customer;
        row.insertCell(2).innerText = foodNames;
        row.insertCell(3).innerText = "Rs. " + order.total;
        row.insertCell(4).innerText = order.status;
    });

    // Display table reservations
    let reservationsTable =
        document.getElementById("reservationsTable");

    reservationsTable.innerHTML = "";

    reservations.forEach(function(reservation) {

        let row = reservationsTable.insertRow();

        row.insertCell(0).innerText = reservation.name;
        row.insertCell(1).innerText = reservation.date;
        row.insertCell(2).innerText = reservation.time;
        row.insertCell(3).innerText = reservation.guests;
    });
}

// Run only on dashboard page
if (document.getElementById("totalOrders")) {
    loadDashboard();
    // Display menu items
let menuItems = [
    { name: "Chicken Burger", price: 450 },
    { name: "Chicken Biryani", price: 350 },
    { name: "Pizza", price: 1200 },
    { name: "Chicken Wings", price: 500 },
    { name: "Chocolate Cake", price: 300 },
    { name: "Fresh Juice", price: 200 },
    { name: "Loaded Fries", price: 500 },
    { name: "Strawberry ice cream", price: 200 },
    { name: "Beef Biryani", price: 900 },
    { name: "Coffee", price: 250 }
];

let menuTable = document.getElementById("menuItemsTable");
menuTable.innerHTML = "";

menuItems.forEach(function(item) {
    let row = menuTable.insertRow();

    row.insertCell(0).innerText = item.name;
    row.insertCell(1).innerText = "Rs. " + item.price;
});

// Update menu item count
document.getElementById("totalMenuItems").innerText =
    menuItems.length;
}
function sendMessage(event) {
    event.preventDefault();

    let name = document.getElementById("contactName").value;

    document.getElementById("contactResponse").innerText =
        "Thank you, " + name + "! Your message has been received.";

    document.querySelector(".contact-card form").reset();
}
function clearOrders() {
    if (confirm("Are you sure you want to clear all orders?")) {
        localStorage.removeItem("restaurantOrders");
        loadDashboard();
        alert("All orders cleared!");
    }
}

function clearReservations() {
    if (confirm("Are you sure you want to clear all reservations?")) {
        localStorage.removeItem("restaurantReservations");
        loadDashboard();
        alert("All reservations cleared!");
    }
}

function clearAllRecords() {
    if (confirm("Are you sure you want to clear ALL orders and reservations?")) {
        localStorage.removeItem("restaurantOrders");
        localStorage.removeItem("restaurantReservations");
        loadDashboard();
        alert("All records cleared!");
    }
}