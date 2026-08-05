/* eslint-disable no-useless-assignment */
/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable no-unused-vars */
import { useEffect, useMemo, useState } from "react"
import UserNavBar from "../../components/UserNavBar"
import axios from 'axios';
import "../../assets/css/productStylings.css"
import { Col, Row } from 'react-bootstrap';
const Products = () => {
  const [products, setProducts] = useState([]);
  const [FilterProducts, setFilterProducts] = useState([]);

  const fetchProducts = async () => {
    try {
      const response = await axios.get(`http://localhost:3000/api/products-pagination?page=${1}&&limit=${6}`);
      console.log(response.data.data);
      setProducts(response.data.data)
      setFilterProducts(response.data.data)
    } catch (error) {
      console.log(error);
    }
  }
  useEffect(() => {
    fetchProducts();
  }, [])


  const handleFilter = (e) => {
    let inputValue = e.target.value;
    inputValue = inputValue.toLowerCase()
    const updatedProducts = products.filter((item) => { return item.name.toLowerCase().includes(inputValue) })
    console.log(updatedProducts);
    setFilterProducts(updatedProducts);
  }

  return (
    <div>
      <UserNavBar />
      <main id="main-container">
        <section>
          <h4>Product filters </h4>
          <input type="search" onChange={handleFilter} className="form-control" placeholder="Search Product" />
          <Row>
            <Col>
              <h5>Price</h5>
            </Col>
            <Col>
              <input type="number" placeholder="min" className="form-control" />
            </Col>
            <Col>
              <input type="number" placeholder="max" className="form-control" />
            </Col>
          </Row>
        </section>
        <section>
          <Row md={4}>
            {
              FilterProducts.map((item) => (
                <Col>
                  <div className="card">
                    <img style={{ height: "220px", width: "220px" }} src={item.image} alt="" />
                    <div className="card-body">
                      <h4 className="card-title">Name : {item.name}</h4>
                      <h4 className="card-title">Reviews: {item.reviews}</h4>
                      <p className="card-text">{item.about}</p>
                    </div>
                    <div className="card-footer flex justify-center items-center">
                      <button className="btn btn-success mx-2">Buy</button>
                      <button className="btn btn-warning ">Add Cart</button>
                    </div>
                  </div>
                </Col>
              ))
            }
          </Row>
        </section>
      </main>
    </div>
  )
}

export default Products
