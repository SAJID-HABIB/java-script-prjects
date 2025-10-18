import { addToCard } from "./addToCard";
import { homeQuentityToggle } from "./homeQuentityToggle";

const productContainer = document.querySelector("#productContainer");
const productTemplate = document.querySelector("#productTemplate");


export const showProductsContainer = (products) =>{
    if (!products) {
        return false;
    }
    products.forEach(currProd => {
        const {id, name, cartegory, brand, price, stock, description, img} = currProd;


        let productClone = document.importNode (productTemplate.content, true);
        productClone.querySelector("#cardValue").setAttribute("id",`card${id}`);


        productClone.querySelector(".productImage").src = img;
        productClone.querySelector(".productImage").alt = name;
        productClone.querySelector (".productName").textContent = name;


        productClone.querySelector(".productStock").textContent = stock;
        productClone.querySelector(".productDescription").textContent = description;
        productClone.querySelector(".category").textContent = cartegory;
        productClone.querySelector(".productPrice").textContent = `₨ ${price}`;
        productClone.querySelector(".productActualPrice").textContent = `₨${price * 2} `;
        productClone.querySelector(".productProperty").textContent = brand;


        productClone.querySelector(".stockElement").addEventListener("click",(event) => {
            homeQuentityToggle(event, id, stock)
        });

        productClone.querySelector(".add-to-cart-button").addEventListener("click",(event) => {
        addToCard(event, id, stock);
    });

        productContainer.append(productClone);
    });

    
}

