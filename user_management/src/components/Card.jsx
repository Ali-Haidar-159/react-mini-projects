import { Card , Button } from "react-bootstrap";
import { Link } from "react-router-dom";

function Card1 (props)
{
    return (<>
    
        <Card className="myCard"> 

            <Card.Body>

                <Card.Title>{props.name}</Card.Title>

                <Card.Text>

                    <strong>Email :</strong> {props.email}  <strong>Website :</strong> {props.website}

                </Card.Text>

                <Link to={`/user/${props.id}`}>
                    <Button id={props.id} className="btn btn-info" >View Details</Button>
                </Link>

            </Card.Body>

        </Card>
    
    
    </>)
}

export {Card1}

