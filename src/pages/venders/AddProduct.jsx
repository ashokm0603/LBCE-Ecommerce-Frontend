
import { Button, Col, Form, Row } from "react-bootstrap"
import VendorNavBar from "../../components/VendorNavBar"
import { useState } from "react"
import { toast, ToastContainer } from 'react-toastify';
import axios from 'axios';
export const AddProduct = () => {

  const [product, setProduct] = useState({
    name: "",
    brand: "",
    cost: "",
    image: "",
    about: "",
    reviews: "",
    quantity: "",
    discount: "",
  })

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    try {
      e.preventDefault();
      const token = localStorage.getItem("token")
      const response = await axios.post("https://lbce-ecommerce-backend.onrender.com/api/add-product", product, { headers: { Authorization: `Bearer ${token}` } })
      console.log(response.data);
      setProduct({
        name: "",
        brand: "",
        cost: "",
        image: "",
        about: "",
        reviews: "",
        quantity: "",
        discount: "",
      })
      toast.success("product added")
    } catch (error) {
      console.log(error);
      toast.error("failed to add product")
    }
  }

  return (
    <div>
      <VendorNavBar />
      <div className="form-container">
        <Form onSubmit={handleSubmit}>
          <h1 className="text-center">Add New Product</h1>
          <Row>
            <Col>
              <Form.Group>
                <Form.Label>Product Name </Form.Label>
                <Form.Control onChange={handleChange} value={product.name} name="name" required placeholder="Enter Product Name" />
              </Form.Group>
            </Col>
            <Col>
              <Form.Group>
                <Form.Label>Product Brand </Form.Label>
                <Form.Control onChange={handleChange} value={product.brand} name="brand" required placeholder="Enter Product Brand" />
              </Form.Group>
            </Col>
          </Row>
          <Row>
            <Col>
              <Form.Group>
                <Form.Label>Product Price </Form.Label>
                <Form.Control type="number" onChange={handleChange} value={product.cost} name="cost" required placeholder="Enter Price" />
              </Form.Group>
            </Col>
            <Col>
              <Form.Group>
                <Form.Label>Product Image </Form.Label>
                <Form.Control type="url" onChange={handleChange} value={product.image} name="image" required placeholder="https://" />
              </Form.Group>
            </Col>
          </Row>
          <Row>
            <Col>
              <Form.Group>
                <Form.Label>About</Form.Label>
                <Form.Control onChange={handleChange} value={product.about} name="about" placeholder="Add Description" />
              </Form.Group>
            </Col>
          </Row>
          <Row>
            <Col>
              <Form.Group>
                <Form.Label>Quantity</Form.Label>
                <Form.Control type="number" onChange={handleChange} value={product.quantity} name="quantity" placeholder="Enter Quantity" />
              </Form.Group>
            </Col>
            <Col>
              <Form.Group>
                <Form.Label>Discount</Form.Label>
                <Form.Control type="number" onChange={handleChange} value={product.discount} name="discount" placeholder="discount-%" />
              </Form.Group>
            </Col>
            <Col>
              <Form.Group>
                <Form.Label>Ratings</Form.Label>
                <Form.Control type="number" onChange={handleChange} value={product.reviews} name="reviews" placeholder="8/10" />
              </Form.Group>
            </Col>
          </Row>
          <Row>
            <Button variant="secondary" className="my-3" type="submit">Add Product</Button>
            <Button variant="info" type="reset">Reset</Button>
          </Row>
        </Form>
      </div>
      <ToastContainer/>
    </div>
  )
}


