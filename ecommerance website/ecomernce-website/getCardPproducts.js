import { updateCardValue } from "./updateCardValue";

export const getCarFormLs = () => {
    let cardProducts = localStorage.getItem("cardProducts");//ls
    if (!cardProducts) {
        return [];
    }
    cardProducts = JSON.parse(cardProducts);
    updateCardValue(cardProducts)

    return cardProducts;
}