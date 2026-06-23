// import React from "react";
// import "./style.css";

// export default function RightSide({ details }) {
//   console.log(details, "hiiiii");

//   return (
//     <div>
//       {details.length === 0 ? (
//         <h1>Empty Cart</h1>
//       ) : (
//         details.map((item, index) => (
//           <div key={index} className="singleProduct box">
//             <img src={item.pic} alt={item.name} />
//             <div>
//               <h1>{item.name}</h1>
//               <h3>Count: {item.count}</h3>
//               <h3>Total Price: ${item.totalPrice}</h3>
//             </div>
//           </div>
//         ))
//       )}
//     </div>
//   );
// }


import React from "react";
import "./style.css";

export default function RightSide({details} ) {
  console.log(details, " array");

  return (
    <div>
    
      {details.length === 0 ? (
        <h1>Empty Cart</h1>
      ) : (
        details.map((item, index) => (
          <div  className="singleProduct box">
            <img src={item.pic} alt={item.name} />
            <div>
              <h1>{item.name}</h1>
              <h3>${item.price}</h3>
            </div>
          </div>
        ))
      )}
    </div>
  );
}



