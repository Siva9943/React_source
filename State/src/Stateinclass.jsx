import {Component} from "react"
// import './style.css'

export default class StateInClass extends Component{
    constructor(){
        super();
        this.state={count:0, txt:"Hello",status:true};
        this.count=this.common.bind(this)

        // this.change=this.change.bind(this)
    }
    // change(txt1){
    //     if(txt1){
    //         this.setState({txt:this.state.txt=`${"hello"}`})
    //     }
    //     else{

    //     }
    //     this.setState({txt:this.state.txt=`${"hello"}`})
    // }
    common(data){
        switch(data){
            case 'add':
                this.setState({count:this.state.count+1})
                break;
            case 'sub':
                if (this.state.count > 0) {
                            this.setState({ count: this.state.count - 1 });
                }
                break;
            case 'Hello':

                if(this.state.status){
                    this.setState({txt:"Bye"});
                }
                else{
                    this.setState({txt:"Hello"});
                }
                this.setState({status:!this.state.status})
                break;
            default:
                this.setState({count:0})
                break;

        }
    }
    // incr(){
    //     this.setState({count:this.state.count+1})
    // }
    // decr() {
    //     if (this.state.count > 0) {
    //         this.setState({ count: this.state.count - 1 });
    //     }
    // }
    // reset(){
    //     // this.setState({count:this.state.count=0})
    //     this.setState({count:0})
    // }
    render() {
        console.log(this)
        return(
            <>
            <h1 className={`com ${this.state.status? "active" : "deactive"} `}>{this.state.txt}</h1>
            <button onClick={()=>this.common('Hello')}>Change TxT</button>
                <h1>{this.state.count}</h1>
                <button onClick={()=>this.common('add')}>Plus</button>
                <button onClick={()=>this.common('sub')}>Minus</button>
                <button onClick={()=>this.common('reset')}>Reset</button>
            </>
        )
    }
}