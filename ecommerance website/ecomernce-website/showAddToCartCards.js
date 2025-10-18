// import products from "./api/products.json"

import products from "./api/products.json" assert { type: "json" };
import { fetchQuantityFormCartLS } from "./fetchQuantityFormCartLS";
import { getCarFormLs } from "./getCarFormLs";
import { removeProdFprmCart } from "./removeProdFprmCart";
// import { updateCartProductTotal } from "../ecomernce-website/";
// import { incrementDecrement } from "./incrementDecrement";

let cartProducts = getCarFormLs();
// chat gpt
console.log("Cart from LS:", cartProducts);

let filterProducts = products.filter((currPro) => {
    return cartProducts.some((currElem) => 
         currElem.id === currPro.id
    )
});

   console.log("Cart products before filtering:", filterProducts);


//    ******************************upadte card page ********************************************

const cartElement = document.querySelector("#productCartContainer");
const templateContainer = document.querySelector("#productCartTemplate");


const showCartProduct = () => {
//              chat gpt

//   const filterProducts = products;

     filterProducts.forEach((currPro) => {
        const  {catagery,id, img, name, stock, price } = currPro;

        // let productClone = document.importNode (productTemplate.content, true);
        let productClone = document.importNode(templateContainer.content, true);

        const lsActualData = fetchQuantityFormCartLS(id, price);

        productClone.querySelector("#cardValue").setAttribute("id",`card${id}`);
        productClone.querySelector(".catagery").textContent = catagery;
        productClone.querySelector(".productName").textContent = name;
        productClone.querySelector(".productImage").src = img;


        // productClone.querySelector(".productPrice").textContent = price;

        productClone.querySelector(".productQuantity").textContent = lsActualData.quantity;
        productClone.quantity(".productPrice").textContent = lsActualData.price;

            // handle increment and decrement button
    productClone
      .querySelector(".stockElement")
      .addEventListener("click", (event) => {
        incrementDecrement(event, id, stock, price);
      });
       productClone.querySelector(".remove-to-cart-button").addEventListener("click", () => removeProdFprmCart(id));

        cartElement.appendChild(productClone);
    });

};

// let cartProducts = showCartProduct();

showCartProduct();
//chat gpt
updateCartProductTotal();
// document.addEventListener("DOMContentLoaded", showCartProduct);




