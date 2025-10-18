// import { getCarFormLs } from "./getCarFormLs";
import { getCarFormLs } from "./getCardPproducts.js";
import { updateCardValue } from "./updateCardValue.js";

getCarFormLs();

export const addToCard = (event, id, stock) => {

   let arrLocalStorageProduct = getCarFormLs(); 

   const currentProductElem = document.querySelector(`#card${id}`);
   let quantity = currentProductElem.querySelector(".productQuantity").innerText;
   let price = currentProductElem.querySelector(".productPrice").innerText;

   // console.log(quantity, price);

   price = price.replace("₨","").trim();

   let existingProd = arrLocalStorageProduct.find((currentProd) =>
      //chat gtp 
   currentProd.id === id);

   // console.log(existingProd)


      if (existingProd && quantity > 1) {

         quantity = existingProd.quantity + quantity;

         price = Number(price) * Number(quantity);
         let updatedCard = {id, quantity, price};
         updatedCard = arrLocalStorageProduct.map(() => {id, quantity, price
            return currentProd.id === id ? updatedCard : currentProd;
            
         });
         // console.log(updateCard);
         
         localStorage.setItem("cardProducts", JSON.stringify(updatedCard));
      //   arrLocalStorageProduct.push({id, quantity, price});
                  
      }

      if (existingProd) {
         alert("this product already selected")
         return false;
      }
   // });

   price = Number(price) * Number(quantity);
   quantity = Number(quantity);

   let updateCard = {id, quantity, price}; 

   arrLocalStorageProduct.push({updateCard}); // chat gpt id, quantity, price
   // chat gtp
//   let cardProducts =
   localStorage.setItem("cardProducts", JSON.stringify(arrLocalStorageProduct));


   updateCardValue(arrLocalStorageProduct);

}

