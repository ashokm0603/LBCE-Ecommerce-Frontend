import { Component } from "react";
export default class Test extends Component {
    constructor() {
        super()
        this.state = {
            count: 0,
            text:""
        }
    }
    render() {
        return (
            <>

                <h2>Count :{this.state.count}</h2>
                <button onClick={() => {
                    this.setState((pre) => {
                        return { count: pre.count + 1 }
                    })
                }} className="btn btn-outline-warning"> Increment</button>
                <button onClick={() => {
                    this.setState((pre) => {
                        return { count: pre.count - 1 }
                    })
                }} className="btn btn-outline-danger mx-2"> Decrement</button>


                <input type="text" onChange={(e)=>{
                    this.setState(()=>{
                        return {text:e.target.value}
                    })
                }} />
                <p>
                    {this.state.text}
                </p>
            </>
        )
    }
}

