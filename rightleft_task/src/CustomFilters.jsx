import {useContext,useReducer} from 'react'
import FilterReducer from './useReduer/FilterReducers';
import {Summa} from './App';
export default function CustomeFilter() {
    const {c,setCount}=useContext(Summa)
    console.log(c);
    
    const initialState = {
        price: 0,
        discount: 0,
        rating: 0,
    };
    const [state,dispatch] = useReducer(FilterReducer,initialState)

    const Products=[
    {id:1,name:"Product 1",price:100,discount:10,rating:4},
    {id:2,name:"Product 2",price:200,discount:20,rating:3},
    {id:3,name:"Product 3",price:150,discount:15,rating:5},
    {id:4,name:"Product 4",price:300,discount:25,rating:2},
    ]
    const handlePriceChange=(e)=>{
        dispatch(
            {type:'SET_PRICE',
            payload:Number(e.target.value)
            }
        )
    }
    const handleDiscountChange=(e)=>{
        dispatch({type:'SET_DISCOUNT',payload:Number(e.target.value)})
    }
    const handleRatingChange=(e)=>{
        dispatch({type:'SET_RATING',payload:Number(e.target.value)})
    }
    const FilteredProducts=state.price || state.discount || state.rating ? Products.filter(product=>{
        return(
            (state.price ? product.price <= state.price : true) &&  
            (state.discount ? product.discount >= state.discount : true) &&
            (state.rating ? product.rating >= state.rating : true)
        )
    }    ) : Products;


    


return(
    <>
    <h1>Filters : </h1>
    <h1>{c}</h1>
    <input type="text" onChange={handlePriceChange}/>
    <input type="text" onChange={handleDiscountChange}/>
    <input type="text" onChange={handleRatingChange}/>
    
    {FilteredProducts && FilteredProducts.map(product=>(
        <div key={product.id}>
            <h2>{product.name}</h2>
            <p>Price: {product.price}</p>
            <p>Discount: {product.discount}%</p>
            <p>Rating: {product.rating} stars</p>
        </div>
    ))  
    }
    </>
)

}