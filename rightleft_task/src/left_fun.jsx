// import React from "react";
// import Card from "./Card";
// import f1 from "./assets/images/f1.jpg";
// import f2 from "./assets/images/f2.jpg";
// import f3 from "./assets/images/f3.jpg";
// import f4 from "./assets/images/f4.jpg";

// function LeftSide({ setProduct }) {
//   console.log(setProduct, "click data00iiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiii");

//   let data = [
//     { pic: f1, name: "Fruit1", price: "200" },
//     { pic: f2, name: "Fruit2", price: "300" },
//     { pic: f3, name: "Fruit3", price: "400" },
//     { pic: f4, name: "Fruit4", price: "500" }
//   ];

//   return (
//     <div className="productsContainer left-box">
//       {data.map((item, i) => (
//         <Card key={i} details={item} setCard={setProduct} />
//       ))}
//     </div>
//   );
// }

// export default LeftSide;


import React from "react";
import Card from "./Card";
import f1 from "./assets/images/f1.jpg";
import f2 from "./assets/images/f2.jpg";
import f3 from "./assets/images/f3.jpg";
import f4 from "./assets/images/f4.jpg";

function LeftSide({ setProduct, cart }) { 
  console.log(setProduct,'siva');

  let data = [
    { pic: f1, name: "Fruit1", price: "200" },
    { pic: f2, name: "Fruit2", price: "300" },
    { pic: f3, name: "Fruit3", price: "400" },
    { pic: f4, name: "Fruit4", price: "500" }
  ];

  return (
    <div className="productsContainer left-box">
      {data.map((item, index) => (
        <Card key={index} details={item} setCard={setProduct} cart={cart} /> 
      ))}
    </div>
  );
}

export default LeftSide;




