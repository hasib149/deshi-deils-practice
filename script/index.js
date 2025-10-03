function getElement(id) {
  const element = document.getElementById(id);
  return element;
}

const cartbtns = document.getElementsByClassName("cart-btn");
// console.log(cartbtns);

for (let cartbutton of cartbtns) {
  cartbutton.addEventListener("click", function () {
    // img
    const productImg =
      cartbutton.parentNode.parentNode.childNodes[1].childNodes[1].src;

    // title//
    const productTitle =
      cartbutton.parentNode.parentNode.children[1].children[0].innerText;
    // PRODUCTPRICE//

    const productPrice =
      cartbutton.parentNode.parentNode.children[1].children[2].children[0]
        .innerText;

    const totalPrice = getElement("total-price").innerText;
    const currentTotal = Number(productPrice) + Number(totalPrice);
    getElement("total-price").innerText = currentTotal;

    const cardContainer = document.getElementById("Card-container");

    const newCard = document.createElement("div");
    newCard.innerHTML = `
        <div class="bg-gray-200 rounded-xl flex justify-between p-4">
          <img src="${productImg}" alt="" class="w-10">
          <div>
            <h2 class="font-bold">${productTitle}</h2>
            <h2 class="">${productPrice} tk</h2>
          </div>
        </div>
      
    `;

    cardContainer.append(newCard);

    const quantity = getElement("total-quantity").innerText;
    const currentQuantity = Number(quantity) + 1;
    getElement("total-quantity").innerText = currentQuantity;
  });
}

document.getElementById("btn-clear").addEventListener("click", function () {
  const cardContainer = document.getElementById("Card-container");
  cardContainer.innerHTML = "";
  getElement("total-quantity").innerText = 0;
  getElement("total-price").innerText = 0;
});
