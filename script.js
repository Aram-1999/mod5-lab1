const productNameInput = document.getElementById("product-name");
const productPriceInput = document.getElementById("product-price");
const addProductButton = document.getElementById("add-product");
const productQuantityInput = document.getElementById("product-quantity");
const cart = document.getElementById("cart");
const totalPriceSpan = document.getElementById("total-price");
const productForm = document.getElementById("product-form");
const productRow = document.querySelector(".product-row");

let totalPrice = 0;
let id = 0;

// Function to update the total price
function updateTotalPrice(amount) {
  totalPrice += amount;
  totalPriceSpan.textContent = totalPrice.toFixed(2);
}

// Function to remove an item
function removeItem(event) {
  const item = event.target.closest("li");
  const price = parseFloat(item.dataset.price);
  updateTotalPrice(-price);
  item.remove();
}

productForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const newProductRow = productRow.cloneNode(true);
  newProductRow.style.display = "";
  const productRowName = newProductRow.querySelector(".product-row-name");
  const productRowPrice = newProductRow.querySelector(".product-row-price");
  const productRowQuantity = newProductRow.querySelector(
    ".product-row-quantity"
  );
  productRowName.textContent = productNameInput.value;
  productRowPrice.textContent = productPriceInput.value;
  productRowQuantity.textContent = productQuantityInput.value;
  id++;
  newProductRow.dataset.id = id;
  updateTotalPrice(productPriceInput.value * productQuantityInput.value);
  productNameInput.value = "";
  productPriceInput.value = "";
  productQuantityInput.value = "";
  cart.appendChild(newProductRow);
});

let timeoutId;
let lastRowMouseoverId = 0;

cart.addEventListener("mouseover", (e) => {
  if (timeoutId) {
    clearTimeout(timeoutId);
  }
  if (lastRowMouseoverId) {
    const item = cart.querySelector(`tr[data-id="${lastRowMouseoverId}"]`);
    item.lastElementChild.style.display = "none";
  }
  if (e.target.closest("tr")) {
    e.target.closest("tr").lastElementChild.style.display = "";
    e.target.closest("tr").classList.toggle("item-mouseover");
    lastRowMouseoverId = e.target.closest("tr").dataset.id;
  }
});

cart.addEventListener("mouseout", (e) => {
  e.target.closest("tr").classList.toggle("item-mouseover");
  timeoutId = setTimeout(() => {
    if (e.target.closest("tr")) {
      e.target.closest("tr").lastElementChild.style.display = "none";
    }
  }, 5000);
});

cart.addEventListener("click", (e) => {
  if (e.target.closest("td").classList.contains("product-remove")) {
    totalPrice -=
      e.target.closest("tr").children[1].innerText *
      e.target.closest("tr").children[2].innerText;
    totalPrice += 0;
    totalPriceSpan.textContent = totalPrice.toFixed(2);
    e.target.closest("tr").remove();
    lastRowMouseoverId = 0;
  }
});
