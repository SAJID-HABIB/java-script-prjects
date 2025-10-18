import { getCcarFormLs } from "./getCarFormLs";

export const fetchQuantityFormCartLS = (id, price) => {
     let cartProducts = getCcarFormLs();
     let existingProduct = cartProducts.find((curProd) => curProd.id) === id;

     let quantity = 1;
     if (existingProduct) {
          quantity = existingProduct.quantity;
          price = existingProduct.price;  
     }
     return {quantity, price}
}