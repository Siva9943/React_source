import React from 'react'
import axios from 'axios';
export default class Counter extends React.Component{
    constructor(props) {
        super(props);
        this.state = {
          count: 0,
          details:[],
        };
      }
      componentDidMount(){
        alert("this is mount")
          axios.get('http://127.0.0.1:8000/get_emp')
            .then(res => {
              console.log("API Response:", res.data); 
              this.setState({ details: res.data.data || res.data }); 
            })
            .catch(err => {
              console.error("Error fetching data:", err);
            });
      }
      // componentDidUpdate(){
      //   alert("alert for update")
      // }
      // componentWillUnmount(){
      //   alert("this is unmount")
      // }
    
      increment = () => {
        this.setState({ count: this.state.count + 1 });
      };
    
      decrement = () => {
        this.setState({ count: this.state.count - 1 });
      };
    
      reset = () => {
        this.setState({ count: 0 });
      };
    
      render() {
        return (
          <div style={{ textAlign: "center", marginTop: "50px" }}>

        
              {this.state.details.map((user, index) => (
                <div>
                  <li key={index}>{user.Firstname} {user.Lastname} - {user.email}</li>
                  {/* <h1 key={index}> {user.email}</h1>
                  <h1 key={index}>{user.Firstname}</h1> */}
                </div>
                
                
              
          ))}
    
            {/* <h1>Counter: {this.state.count}</h1>
            <button onClick={this.increment}>Increase</button>
             */}
            {/* <button onClick={this.decrement}>Decrease</button>
            <button onClick={this.reset}>Reset</button> */}
          </div>
        );
      }
}