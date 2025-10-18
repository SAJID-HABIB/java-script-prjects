export const removeProdFprmCart = (id) => {
         let cartProducts = getCcarFormLs();
       cartProducts = cartProducts.filter((curProd) => curProd.id !== id); 

          localStorage.setItem("cardProducts", JSON.stringify(cartProducts));
};