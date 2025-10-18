export const homeQuentityToggle = (event, id,stock ) => {
    console.log("function called with id:", id);
    const currentCardElement = document.querySelector(`#card${id}`);
    // console.log(currentCardElement);
    //chat gpt 
    if (!currentCardElement){
        return;
    }

    const productQuantity = currentCardElement.querySelector(".productQuantity")
    console.log(productQuantity);
    
    let qty = parseInt(productQuantity.textContent);
    //check which button wass clicked

    if (event.target.classList.contains("cartIncrement")) {

        if (qty < stock) {
            qty++;
            productQuantity.textContent = qty;
        }
}

if (event.target.classList.contains("cartDecrement")) {
    if (qty > 1) {
        // console.log(qty);
        
        qty--;
        productQuantity.textContent = qty;
    }
}

};
