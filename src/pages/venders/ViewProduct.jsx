/* eslint-disable react-hooks/set-state-in-effect */

import { useEffect, useState } from "react"
import VendorNavBar from "../../components/VendorNavBar"
import axios from "axios"
import { Col, Row } from "react-bootstrap"
import { toast, ToastContainer } from "react-toastify"
import SideBar from "../../components/SideBar"
const ViewProduct = () => {
  const [products, setProducts] = useState([])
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

  const fetchProducts = async () => {
    try {
      const token = localStorage.getItem("token")
      const response = await axios.get("https://lbce-ecommerce-backend.onrender.com/api/get-products", { headers: { Authorization: `Bearer ${token}` } })
  
      setProducts(response.data.allProducts)
    } catch (error) {
      console.log(error);
    }
  }
  useEffect(() => {
    fetchProducts()
  }, [])

  const deleteProduct = async (id) => {
    try {
      const token = localStorage.getItem("token")
      const response = await axios.delete(`https://lbce-ecommerce-backend.onrender.com/api/delete-product/${id}`, { headers: { Authorization: `Bearer ${token}` } })
      console.log(response);
      fetchProducts()
      toast.success("product deleted")
    } catch (error) {
      console.log(error);
      toast.warning("failed to delete")
    }
  }


  
    const getProduct = async (id) => {
        try {
            const token = localStorage.getItem("token")
            const productDetails = await axios.get(`https://lbce-ecommerce-backend.onrender.com/api/get-product/${id}`, { headers: { Authorization: `Bearer ${token}` } });
            setProduct({ ...product, ...productDetails.foundProduct })
            console.log(productDetails.foundProduct);
        } catch (error) {
            console.log(error);
        }
    }

  return (
    <div>
      <VendorNavBar />

      <h1 className="text-center p-2 italic" id="products-title">All Products</h1>

      <Row md={4}>
        {
          products.map((items) => {
            return items.ProductsDetails.map((pdt) => {
             
              return (<Col>
                <div className="card flex flex-col items-center">
                  <div className="card-header">
                    <img src={pdt.image} style={{ height: "250px", width: "200px" }} alt="" />
                  </div>
                  <div className="card-body">
                    <h4>Name :{pdt.name}</h4>
                    <h5>Brand : {pdt.brand}</h5>
                    <h5>Price : ₹ {pdt.cost}.00</h5>
                    <p>{pdt.about}</p>
               
                  </div>
                  <div className="card-footer">
                    <button className="btn btn-danger" onClick={() => deleteProduct(pdt._id)}>Delete</button>
                    <button className="btn btn-warning mx-2" onClick={()=>getProduct(pdt._id)}> 
                      <SideBar key={0} product={pdt} fetchProductsFun={fetchProducts} placement={"end"} name={"end"} />
                    </button>
                  </div>
                </div>
              </Col>)
            })

          })
        }
      </Row>
      <ToastContainer />

    </div>
  )
}

export default ViewProduct
