// import React from "react";
// import "./style.css";

// function Card({ details, setCard }) {
//   console.log(details, "Card Details");

//   return (
//     <div className="Card">
//       <img src={details.pic} alt={details.name} />
//       <div>
//         <h1>{details.name}</h1><br />
//         <h3>${details.price}</h3>
//       </div>
      
//       <button onClick={() => setCard(details)}>
//         Add To Cart
//       </button>
//     </div>
//   );
// }

// export default Card;

import React from "react";
import "./style.css";

function Card({ details, setCard, cart }) {  
  console.log(details, "Card Details");

  const addToCart = () => {
    const A_Product = cart.find((item) => item.name === details.name);

    if (A_Product) {
      alert(`${details.name} Already added to the cart!!!!!!`);
    } else {
      setCard((prevCart) => [...prevCart, details]);
    }
  };

  return (
    <div className="Card">
      <img src={details.pic} alt={details.name} />
      <div>
        <h1>{details.name}</h1><br />
        <h3>${details.price}</h3>
      </div>
      
      <button onClick={addToCart}>
        Add To Cart
      </button>
    </div>
  );
}

export default Card;
