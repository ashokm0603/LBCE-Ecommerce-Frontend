import { Button, Card } from "react-bootstrap"
import VendorNavBar from "../../components/VendorNavBar"

const VendorDashboard = () => {
  return (
    <div>
     <VendorNavBar/>
  
     
     
     <Card className="text-center">
      <Card.Header>Featured</Card.Header>
      <Card.Body>
        <Card.Title>Welcome to Think Mark</Card.Title>
        <Card.Text>
          With supporting text below as a natural lead-in to additional content.
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt doloremque expedita facilis quo! Neque nihil dolorem sed fuga cupiditate velit ex itaque, deserunt debitis, recusandae repellat saepe vitae esse eligendi!
        </Card.Text>
        <Button variant="primary">Go somewhere</Button>
      </Card.Body>
      <Card.Footer className="text-muted">  2 days ago</Card.Footer>
    </Card>
    </div>
  )
}

export default VendorDashboard
