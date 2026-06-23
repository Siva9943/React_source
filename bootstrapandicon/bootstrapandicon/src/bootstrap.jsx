import React from "react";
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { FaFacebook } from "react-icons/fa6";

export default class Bootstrap extends React.Component{
    render(){
        let{color,title,bg,icon}=this.props.data
        return(
            <div>
                <Card>
                    {/* <h1 className="bg-dark text-white p-5 text-center">{no}</h1> */}
                    <h1 className="bg-dark text-white p-5 text-center">{icon}</h1>
                    <Card.Body>
                    <Card.Title className={color}>{title}</Card.Title>
                    <Card.Text>
                        Some quick example text to build on the card title and make up the
                        bulk of the card's content.
                    </Card.Text>
                    <Button variant={bg}>Go somewhere <FaFacebook /></Button>
                    </Card.Body>
                </Card>
            </div>

        )
    }
}