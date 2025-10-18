const cartValue = document.querySelector("#cartValue");

export const updateCardValue = (cardProducts) => {
    return cartValue.innerHTML =  `<span class="cart-count">${cardProducts.length}</span>`;
}