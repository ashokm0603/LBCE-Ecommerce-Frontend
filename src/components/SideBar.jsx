
import axios from 'axios';
import { useState } from 'react';
import { Col, Form, Row } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Offcanvas from 'react-bootstrap/Offcanvas';
import { toast, ToastContainer } from 'react-toastify';

export default function SideBar({ ...props }) {
    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);
    const [product, setProduct] = useState(props.product)
    console.log(props.product);


    const handleChange = (e) => {
        setProduct({ ...product, [e.target.name]: e.target.value })
    }

    const handleUpdate = async (e) => {
        try {
            e.preventDefault();
            const token = localStorage.getItem("token")
            const response = await axios.put(`https://lbce-ecommerce-backend.onrender.com/api/update-product/${product._id}`, product, { headers: { Authorization: `Bearer ${token}` } })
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
            toast.success("product updated")
           await props.fetchProductsFun()
        } catch (error) {
            console.log(error);
            toast.error("failed to add product")
        }
    }

    return (
        <>
            <Button variant="warning" onClick={handleShow} className="me-2">
                Update
            </Button>
            <Offcanvas show={show} onHide={handleClose} {...props}>
                <Offcanvas.Header closeButton>
                    <Offcanvas.Title>Update Product</Offcanvas.Title>
                </Offcanvas.Header>
                <Offcanvas.Body>
                    <Form onSubmit={handleUpdate}>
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
                                    <Form.Control  onChange={handleChange} value={product.discount} name="discount" placeholder="discount-%" />
                                </Form.Group>
                            </Col>
                            <Col>
                                <Form.Group>
                                    <Form.Label>Ratings</Form.Label>
                                    <Form.Control  onChange={handleChange} value={product.reviews} name="reviews" placeholder="8/10" />
                                </Form.Group>
                            </Col>
                        </Row>
                        <Row>
                            <Button variant="secondary" className="my-3" type="submit">Update Product</Button>
                            <Button variant="info" type="reset">Reset</Button>
                        </Row>
                    </Form>
                </Offcanvas.Body>
                <ToastContainer />
            </Offcanvas>
        </>
    );
}

