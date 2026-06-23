import {useState} from 'react'
import AddCarts from './AddCart';
export default function BrandSearch(){
    const shoes=[
        {id:0,name:"Nike", price:100,count:0}, 
        {id:1,name:"Adidas", price:120,count:0},
        {id:2,name:"Puma", price:90,count:0},
        {id:3,name:"Reebok", price:110,count:0},
        {id:4,name:"Under Armour", price:130,count:0}, 
        {id:5,name:"New Balance", price:95,count:0},
        {id:6,name:"Asics", price:105,count:0}, 
        {id:7,name:"Skechers", price:85,count:0},
        {id:8,name:"Converse", price:80,count:0}, 
        {id:9,name:"Vans", price:75,count:0}
        ];
    
        const [brands,setBrands]=useState(shoes);
        const [search,setSearch]=useState("");

        const SearchProduct=(event)=>{
            if(event.target.value===""){
                setBrands(shoes);
                return;
            }
            const searchTerm=event.target.value.toLowerCase();
            const filteredShoes=brands.filter(shoe=>shoe.name.toLowerCase().includes(searchTerm));
            setBrands(filteredShoes);
        
        }
    return(
        <>
        <h1>Brand Search</h1>
        <input type="text"  onChange={SearchProduct} placeholder='Search the product ' />
          <table>
            <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Price</th>
            </tr>
            </thead>
            <tbody>
            { brands.length==0 ? <tr><td colSpan={3}>No Product Found</td></tr> : brands.map(shoes=>(
                <tr key={shoes.id}>
                    <td>{shoes.id}</td>
                    <td>{shoes.name}</td>
                    <td>${shoes.price}</td>
                </tr>
                ))}
            </tbody>
          </table>
          
        {/* <AddCarts shoes={shoes} /> */}
        </>
    )
}