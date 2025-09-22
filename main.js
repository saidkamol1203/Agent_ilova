document.addEventListener("DOMContentLoaded", () => {
    const addBtn = document.getElementById("add-product");

    addBtn.addEventListener("click", function(e) {
        e.preventDefault();

        const productContainer = document.querySelector(".product-container");
        const newProductRow = document.createElement("div");
        newProductRow.className = "product-space";
        newProductRow.innerHTML = `
            <select name="product">
                <option value="mahsulot-1">Mahsulot-1</option>
                <option value="mahsulot-2">Mahsulot-2</option>
            </select>
            <input type="number" placeholder="Mahsulot miqdorini kiriting">
            <input type="number" placeholder="Mahsulot summasi">
            <button class="remove-btn">-</button>
        `;

        productContainer.appendChild(newProductRow);
    });

    // Event delegation for remove buttons
    document.addEventListener("click", function(e) {
        if (e.target.classList.contains("remove-btn")) {
            e.target.parentElement.remove();
        }
    });
});
