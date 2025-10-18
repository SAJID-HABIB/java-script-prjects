import { updateCardValue } from "./updateCardValue";//caht gpt

export const getCcarFormLs = () => {
    let cartProducts = localStorage.getItem("cardProducts");
    if (!cartProducts) {
       return []; 
    }
    cartProducts = JSON.parse(cartProducts);
    //chat gpt 

    updateCardValue(cartProducts);

    return cartProducts;

     
}