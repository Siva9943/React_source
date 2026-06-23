// import {useReduce} from "react"


// export default function CustomeFilter(){


//     const Products=[
//     {id:1,name:"Iphone",price:100000,rating:4.5,category:"mobile"},
//     {id:2,name:"Samsung Galaxy",price:80000,rating:4.0,category:"mobile"},
//     {id:3,name:"Dell Inspiron",price:60000,rating:4.2,category:"laptop"},
//     {id:4,name:"OnePlus",price:50000,rating:4.3,category:"mobile"},
//     {id:5,name:"HP Pavilion",price:70000,rating:4.1,category:"laptop"},
//     {id:6,name:"Sony Xperia",price:90000,rating:4.4,category:"mobile"},
//     {id:7,name:"Asus VivoBook",price:55000,rating:4.0,category:"laptop"},
//     {id:8,name:"LG Wing",price:75000,rating:4.2,category:"mobile"},
//     {id:9,name:"Lenovo ThinkPad",price:65000,rating:4.3,category:"laptop"},
//     {id:10,name:"Xiaomi Redmi",price:40000,rating:4.1,category:"mobile"},
//     {id:11,name:"Realme Narzo",price:25000,rating:4.0,category:"mobile"},
//     {id:12,name:"MacBook Air",price:120000,rating:4.8,category:"laptop"},
//     {id:13,name:"Acer Aspire",price:50000,rating:4.0,category:"laptop"},
//     {id:14,name:"Vivo V30",price:35000,rating:4.1,category:"mobile"},
//     {id:15,name:"Oppo Reno",price:45000,rating:4.2,category:"mobile"},
//     {id:16,name:"MSI Modern",price:85000,rating:4.4,category:"laptop"},
//     {id:17,name:"Google Pixel",price:95000,rating:4.6,category:"mobile"},
//     {id:18,name:"Huawei MateBook",price:78000,rating:4.1,category:"laptop"},
//     {id:19,name:"Nothing Phone",price:42000,rating:4.3,category:"mobile"},
//     {id:20,name:"Alienware",price:150000,rating:4.9,category:"laptop"},
//     {id:21,name:"Motorola Edge",price:30000,rating:4.0,category:"mobile"},
//     {id:22,name:"Razer Blade",price:180000,rating:4.7,category:"laptop"},
//     {id:23,name:"Infinix Zero",price:20000,rating:3.9,category:"mobile"},
//     {id:24,name:"Tecno Camon",price:18000,rating:3.8,category:"mobile"},
//     {id:25,name:"Surface Laptop",price:110000,rating:4.5,category:"laptop"},
//     {id:26,name:"iQOO Neo",price:38000,rating:4.2,category:"mobile"},
//     {id:27,name:"Honor Magic",price:55000,rating:4.1,category:"mobile"},
//     {id:28,name:"Gigabyte G5",price:95000,rating:4.3,category:"laptop"},
//     {id:29,name:"Nokia XR",price:27000,rating:3.9,category:"mobile"},
//     {id:30,name:"Toshiba Dynabook",price:67000,rating:4.0,category:"laptop"},
//     {id:31,name:"Poco X6",price:32000,rating:4.2,category:"mobile"},
//     {id:32,name:"Framework Laptop",price:130000,rating:4.6,category:"laptop"},
//     {id:33,name:"ZTE Axon",price:29000,rating:4.0,category:"mobile"},
//     {id:34,name:"Chuwi HeroBook",price:35000,rating:3.8,category:"laptop"},
//     {id:35,name:"BlackBerry Key2",price:45000,rating:3.9,category:"mobile"},
//     {id:36,name:"Avita Liber",price:40000,rating:3.7,category:"laptop"},
//     {id:37,name:"Micromax IN",price:15000,rating:3.6,category:"mobile"},
//     {id:38,name:"Vaio E15",price:72000,rating:4.1,category:"laptop"},
//     {id:39,name:"Lava Blaze",price:17000,rating:3.8,category:"mobile"},
//     {id:40,name:"Fujitsu UH-X",price:98000,rating:4.4,category:"laptop"},
//     {id:41,name:"RedMagic",price:65000,rating:4.5,category:"mobile"},
//     {id:42,name:"Predator Helios",price:140000,rating:4.7,category:"laptop"},
//     {id:43,name:"ROG Phone",price:88000,rating:4.6,category:"mobile"},
//     {id:44,name:"HP Victus",price:92000,rating:4.3,category:"laptop"},
//     {id:45,name:"Zenfone",price:54000,rating:4.2,category:"mobile"},
//     {id:46,name:"IdeaPad Slim",price:58000,rating:4.1,category:"laptop"},
//     {id:47,name:"Moto G Stylus",price:26000,rating:4.0,category:"mobile"},
//     {id:48,name:"Chromebook Plus",price:45000,rating:4.0,category:"laptop"},
//     {id:49,name:"Fairphone",price:50000,rating:4.3,category:"mobile"},
//     {id:50,name:"Acer Nitro",price:87000,rating:4.4,category:"laptop"}
//      ]


//     const FilterReducer=(state,action)=>{
//         switch(action.type){
//             case "SET_PRICE":
//                 return {...state,price:action.payload}
//             case "SET_RATING":
//                 return {...state,rating:action.payload} 
//             case "SET_CATEGORY":
//                 return {...state,category:action.payload}
//             default: return state
//         }
//      }
//     const initialState={
//         price:0,
//         rating:0,
//         category:""
//      }
//     const [state,dispatch]=useReduce(FilterReducer,initialState)



//     return(
//         <>
//             <h1>Custom Filter</h1>
//                 <div>
//                     <label>Price:</label>
//                     <input type="number" value={state.price} onChange={(e)=>dispatch({type:"SET_PRICE",payload:e.target.value})}/>
//                 </div>
//                 <div>
//                     <label>Rating:</label>
//                     <input type="number" value={state.rating} onChange={(e)=>dispatch({type:"SET_RATING",payload:e.target.value})}/>
//                 </div>
//                 <div>
//                     <label>Category:</label>
//                     <select value={state.category} onChange={(e)=>dispatch({type:"SET_CATEGORY",payload:e.target.value})}>
//                         <option value="">All</option>
//                         <option value="mobile">Mobile</option>
//                         <option value="laptop">Laptop</option>
//                     </select>
//                 </div>

//             <h1>Filtered Products</h1>
//             <ul>
//                 {Products.filter(product=>{
//                     return (state.price ? product.price <= state.price : true) &&
//                            (state.rating ? product.rating >= state.rating : true) &&
//                            (state.category ? product.category === state.category : true)
//                 }).map(product=>(
//                     <li key={product.id}>{product.name} - ${product.price} - Rating: {product.rating}</li>
//                 ))}
//             </ul>



//         </>
//     )
// }