import './App.css'
export default function Product(test){
    console.log(test)
    return(
        <>
        <div className="product">
            {/* <Link to ='/'>Show</Link> */}
            <img src="" alt="fruits" />
            <h1>Name:</h1>
            <h3>kg</h3>
            <h2>Price:</h2>
           
            <button><span className='span1'>+</span>Add to Cart<span className='span2'>-</span></button>
        </div>
        </>
    )
}