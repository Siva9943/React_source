import React, { Component } from "react";

export default class Counter1 extends Component {
    constructor(props) {
        super(props);
        this.state = { count: 0 };
    }
    incrementCount = () => {
        console.log(this);
        this.setState({ count: this.state.count + 1 });
    };

    render() {
        return (
            <>
                <button onClick={this.incrementCount}>
                    Click this {this.state.count}
                </button>
            </>
        );
    }
}
