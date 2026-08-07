/* eslint-disable react-hooks/set-state-in-effect */

import { useEffect, useState } from "react"
import VendorNavBar from "../../components/VendorNavBar"
import axios from "axios"
import { Col, Row } from "react-bootstrap"
import { toast, ToastContainer } from "react-toastify"
const ViewProduct = () => {
  const [products, setProducts] = useState([])
  const fetchProducts = async () => {
    try {
      const token = localStorage.getItem("token")
      const response = await axios.get("http://localhost:3000/api/get-products", { headers: { Authorization: `Bearer ${token}` } })
      console.log(response.data.allProducts);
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
      const response = await axios.delete(`http://localhost:3000/api/delete-product/${id}`, { headers: { Authorization: `Bearer ${token}` } })
      console.log(response);
      fetchProducts()
      toast.success("product deleted")
    } catch (error) {
      console.log(error);
      toast.warning("failed to delete")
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
              console.log(pdt);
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
                    <span>{pdt._id}</span>
                  </div>
                  <div className="card-footer">
                    <button className="btn btn-danger" onClick={() => deleteProduct(pdt._id)}>Delete</button>
                    <button className="btn btn-warning mx-2">Update </button>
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
