import './style.css'
import { showProductsContainer } from '../homeProductsCard';
 

// Fetch products.json from public/api/
fetch("/api/products.json")
  .then(res => res.json())
  .then(products => {
  showProductsContainer(products);

  })
  .catch(err => console.error("failed products :" , err))


