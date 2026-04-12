let allProducts = [];

async function getData() {
    const loader = document.getElementById("loading");
    try {
        const res = await fetch("https://dummyjson.com/products");
        const data = await res.json();
        allProducts = data.products;
        
        fillCategories();
        render(allProducts);
    } catch (e) {
        console.log("Error!", e);
    } finally {
        loader.style.display = "none";
    }
}

function render(data) {
    const container = document.getElementById("productContainer");
    container.innerHTML = data.map(p => `
        <div class="card">
            <img src="${p.thumbnail}">
            <h3 style="font-size: 1.1rem; height: 3rem; overflow: hidden;">${p.title}</h3>
            <p class="price-tag">₹${(p.price * 82).toLocaleString()}</p>
            <button class="view-btn" onclick="show(${p.id})">View Details</button>
        </div>
    `).join("");
}

function fillCategories() {
    const select = document.getElementById("categoryFilter");
    const cats = [...new Set(allProducts.map(p => p.category))];
    cats.forEach(c => {
        const opt = document.createElement("option");
        opt.value = c;
        opt.textContent = c.toUpperCase();
        select.appendChild(opt);
    });
}

function filter() {
    const s = document.getElementById("searchInput").value.toLowerCase();
    const c = document.getElementById("categoryFilter").value;
    const sort = document.getElementById("sortPrice").value;

    let res = allProducts
        .filter(p => p.title.toLowerCase().includes(s))
        .filter(p => c === "all" || p.category === c);

    if (sort === "low") res.sort((a,b) => a.price - b.price);
    if (sort === "high") res.sort((a,b) => b.price - a.price);

    render(res);
}

function show(id) {
    const p = allProducts.find(x => x.id === id);
    const modal = document.getElementById("modal");
    document.getElementById("modalContent").innerHTML = `
        <img src="${p.thumbnail}" style="width:100%; max-height: 250px; object-fit: contain;">
        <h2>${p.title}</h2>
        <p style="color: #64748b;">${p.description}</p>
        <p class="price-tag">Price: ₹${(p.price * 82).toLocaleString()}</p>
        <button onclick="closeModal()" class="view-btn" style="background: #ef4444;">Close</button>
    `;
    modal.classList.remove("hidden");
}

function closeModal() { document.getElementById("modal").classList.add("hidden"); }

document.getElementById("toggleTheme").onclick = () => {
    document.body.classList.toggle("dark");
    const i = document.querySelector("#toggleTheme i");
    i.classList.toggle("fa-sun");
};

document.getElementById("searchInput").oninput = filter;
document.getElementById("categoryFilter").onchange = filter;
document.getElementById("sortPrice").onchange = filter;

getData();