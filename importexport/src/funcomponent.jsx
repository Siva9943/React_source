import React from "react"
function Sample(test){
    console.log(test)
    let {data:{name},data:{location}}=test
    return(
        <div>
            <h1>Hello developers {name} </h1>
            <h1>from {location } </h1>
        </div>
       
    )
};
export default Sample;