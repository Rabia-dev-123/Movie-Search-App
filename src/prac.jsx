function Practice(){
const products = [
  { id: 1, name: "Laptop", price: 85000, inStock: true },
  { id: 2, name: "Phone", price: 45000, inStock: false },
  { id: 3, name: "Tablet", price: 32000, inStock: true },
  { id: 4, name: "Headphones", price: 8000, inStock: false },
]
const inStockProduct = products.filter(p =>p.inStock)
    return(
        <div>
           
{  inStockProduct.map((product, index) => <li key = {index}>

<h1>{index+1}.{product.name}</h1> 
<p>Price: ${product.price}</p>
</li> ) }

        </div>
    )
}
export default Practice;