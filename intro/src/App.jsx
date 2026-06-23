import React, { Component } from 'react';
import axios from 'axios';

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      details: [], 
    };
  }

  componentDidMount() {
    axios.get('http://127.0.0.1:3200/get_emp')
      .then(res => {
        console.log("API Response:", res.data); 
        this.setState({ details: res.data.data || res.data }); 
      })
      .catch(err => {
        console.error("Error fetching data:", err);
      });
  }

  render() {
    return (
      <div>
        <h1>User Details</h1>
        <ul>
          {this.state.details.map((user, index) => (
            <li key={index}>{user.Firstname} {user.Lastname} - {user.email}</li>
          ))}
        </ul>
      </div>
    );
  }
}

export default App;
