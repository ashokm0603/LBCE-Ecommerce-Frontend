/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react"
import UserNavBar from "../../components/UserNavBar"
import axios from "axios"
import { Col, Row, ToggleButton, ToggleButtonGroup } from 'react-bootstrap';
import QuantityBtn from "../../components/QuantityBtn";
import { toast, ToastContainer } from 'react-toastify';
const Cart = () => {
    const [cartProducts, setCartProducts] = useState([])
    const fetchCartProducts = async () => {
        try {
            const token = localStorage.getItem("token")
            const id = localStorage.getItem('id')
            const response = await axios.get(`https://lbce-ecommerce-backend.onrender.com/api/cart/products?userId=${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            setCartProducts(response.data.allCartProducts)
        } catch (error) {
            console.log(error);
        }
    }
    useEffect(() => {
        fetchCartProducts()
    }, [])

    const removeCartItem = async (id) => {
        try {
            const Uid = localStorage.getItem('id')
            const token = localStorage.getItem("token");
            const response = await axios.delete(`https://lbce-ecommerce-backend.onrender.com/api/cart/remove?userId=${Uid}&&productId=${id}`, { headers: { Authorization: `Bearer ${token}` } });
            fetchCartProducts()
            toast.success("product Removed");
            console.log(response);

        } catch (error) {
            console.log(error);
        }
    }
    return (
        <div>
            <UserNavBar />
            <div>
                {
                    cartProducts.map((item) => (
                        <Row className="mx-2">
                            <Col>
                                <div className=" border-l-5 border-pink-800 m-2 rounded-3xl p-2 bg-amber-50 flex justify-evenly items-center">
                                    <div className="card-header">
                                        <img style={{ height: "250px", width: "250px" }} src={item.details.image} alt="" />
                                    </div>
                                    <div className="card-body">
                                        <h4>Product Name :{item.details.name}</h4>
                                        <h5>Price :₹ {item.details.cost}</h5>
                                        <h5>Brand :{item.details.brand}</h5>
                                        <h5>Reviews :{item.details.reviews}</h5>
                                        <h6>About :{item.details.about}</h6>
                                    </div>
                                    <div className="flex flex-col items-center justify-evenly h-30 mr-30">
                                        <div>
                                            <QuantityBtn productId={item.details._id} defaultCount={item.productQuantity.map((qty) => qty.productId === item.productIds ? Number(qty.count) : Number("1"))} />
                                        </div>
                                        <div>
                                            <button className="btn btn-danger" onClick={() => removeCartItem(item.details._id)}>Remove Item</button>
                                        </div>
                                    </div>
                                </div>
                            </Col>
                        </Row>
                    ))
                }
            </div>

            <ToastContainer />
        </div>
    )
}

export default Cart
