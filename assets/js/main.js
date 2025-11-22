
let price = 400;
let quantity = 1;


const quantitySpan = document.querySelector("#quantity");
const totalSpan = document.querySelector("#total");

const btnSumar = document.querySelector("#btn-sumar");
const btnRestar = document.querySelector("#btn-restar");


function actualizarTotal() {
  totalSpan.innerHTML = price * quantity;
}


btnSumar.onclick = function () {
  quantity++;
  quantitySpan.innerHTML = quantity;
  actualizarTotal();
};


btnRestar.onclick = function () {
  if (quantity > 1) {
    quantity--;
    quantitySpan.innerHTML = quantity;
    actualizarTotal();
  }
};

