
import { Col, Form, Row } from "react-bootstrap"

import { useState } from "react"
import axios from "axios"
import { toast, ToastContainer } from "react-toastify"
import { Link,useNavigate } from "react-router-dom"

const Register = () => {
    const [details, setDetails] = useState({
        firstName: "",
        lastName: "",
        email: "",
        role: "",
        password: "",
        phoneNo: "",
        gender: "",
        address: "",
        state: "",
        otp: 0
    })

    const navigate=useNavigate();

    const handleChange = (e) => {
        setDetails({ ...details, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        try {
            e.preventDefault()
            const response=await axios.post("http://localhost:3000/api/register", details)
            console.log(response);
            toast.success("Register Successful");
            setTimeout(()=>{
                    navigate("/")
            },3000)

        } catch (error) {
            console.log(error);
            toast.error("failed to create new account")
        }
    }

    const handleOtp = async () => {
        try {
            if (details.email != "" && details.email.includes("@gmail.com")) {
                await axios.post("http://localhost:3000/api/send-mail", { email: details.email });
                toast.success("OTP sent to Ur Mail")
            } else {
                console.log("Email is required ..!");
                toast.warning("enter valid mail")
            }
        } catch (error) {
            console.log(error);
            toast.error("failed to send opt")
        }
    }


    return (
        <div className="form-container">
            <Form onSubmit={handleSubmit}>
                <h1 className="text-center">Register</h1>
                <Row className="my-2">
                    <Col>
                        <Form.Group>
                            <Form.Label htmlFor="fName">First Name</Form.Label>
                            <Form.Control onChange={handleChange} name="firstName" id="fName" required maxLength={10} minLength={3} placeholder="Enter First Name" />
                        </Form.Group>
                    </Col>
                    <Col>
                        <Form.Group>
                            <Form.Label htmlFor="lName">Last Name</Form.Label>
                            <Form.Control onChange={handleChange} name="lastName" id="lName" required minLength={3} placeholder="Enter Last Name" />
                        </Form.Group>
                    </Col>
                </Row>
                <Row className="my-2">
                    <Col>
                        <Form.Group>
                            <Form.Label htmlFor="email">Email</Form.Label>
                            <Form.Control onChange={handleChange} name="email" type="email" id="email" required placeholder="Enter Email" />
                        </Form.Group>
                    </Col>
                    <Col>
                        <Form.Group>
                            <Form.Label htmlFor="phn">Phone No</Form.Label>
                            <Form.Control onChange={handleChange} name="phoneNo" type="tel" id="phn" required pattern="[6-9]{1}[0-9]{9}" placeholder="+91" />
                        </Form.Group>
                    </Col>
                </Row>
                <Row className="my-2">
                    <Col>
                        <Form.Group>
                            <Form.Label htmlFor="password">Create Password</Form.Label>
                            <Form.Control onChange={handleChange} name="password" type="password" id="password" required placeholder="create password" />
                        </Form.Group>
                    </Col>
                    <Col>
                        <Form.Group>
                            <Form.Label htmlFor="role">Role</Form.Label>
                            <Form.Select id="role" onChange={handleChange} name="role">
                                <option value="">Choose role</option>
                                <option value="user">user</option>
                                <option value="vendor">vendor</option>
                            </Form.Select>
                        </Form.Group>
                    </Col>
                </Row>
                <Row className="my-2">
                    <Col>
                        <Form.Group>
                            <Form.Label>Gender</Form.Label> <br />
                            Male <Form.Check type="radio" onChange={handleChange} value="Male" name="gender" inline />
                            Female<Form.Check type="radio" onChange={handleChange} value="Female" name="gender" inline />
                            Others<Form.Check type="radio" onChange={handleChange} value="Others" name="gender" inline />
                        </Form.Group>
                    </Col>
                    <Col>
                        <Form.Group>
                            <Form.Label>State</Form.Label>
                            <Form.Select name="state" onChange={handleChange} name="state">
                                <option value="">Select State</option>
                                <option value="Andhra Pradesh">Andhra Pradesh</option>
                                <option value="Arunachal Pradesh">Arunachal Pradesh</option>
                                <option value="Assam">Assam</option>
                                <option value="Bihar">Bihar</option>
                                <option value="Chhattisgarh">Chhattisgarh</option>
                                <option value="Goa">Goa</option>
                                <option value="Gujarat">Gujarat</option>
                                <option value="Haryana">Haryana</option>
                                <option value="Himachal Pradesh">Himachal Pradesh</option>
                                <option value="Jharkhand">Jharkhand</option>
                                <option value="Karnataka">Karnataka</option>
                                <option value="Kerala">Kerala</option>
                                <option value="Madhya Pradesh">Madhya Pradesh</option>
                                <option value="Maharashtra">Maharashtra</option>
                                <option value="Manipur">Manipur</option>
                                <option value="Meghalaya">Meghalaya</option>
                                <option value="Mizoram">Mizoram</option>
                                <option value="Nagaland">Nagaland</option>
                                <option value="Odisha">Odisha</option>
                                <option value="Punjab">Punjab</option>
                                <option value="Rajasthan">Rajasthan</option>
                                <option value="Sikkim">Sikkim</option>
                                <option value="Tamil Nadu">Tamil Nadu</option>
                                <option value="Telangana">Telangana</option>
                                <option value="Tripura">Tripura</option>
                                <option value="Uttar Pradesh">Uttar Pradesh</option>
                                <option value="Uttarakhand">Uttarakhand</option>
                                <option value="West Bengal">West Bengal</option>
                            </Form.Select>
                        </Form.Group>
                    </Col>
                </Row>
                <Row className="my-2">
                    <Form.Group>
                        <Form.Label>Address </Form.Label>
                        <Form.Control onChange={handleChange} name="address" required placeholder="Enter Full Address" />
                    </Form.Group>
                </Row>
                <Row className="my-2">
                    <Col>
                        <button onClick={handleOtp} type="button" className="btn btn-info">Generate Otp</button>
                    </Col>
                    <Col>
                        <Form.Control type="number" maxLength={6} onChange={handleChange} name="otp" placeholder="Enter mail Otp" />
                    </Col>
                </Row>
                <Row className="mx-5">
                    <button className="btn btn-success my-2" type="submit">Sign Up</button>
                    <button className="btn btn-warning" type="reset">Cancel</button>
                </Row>
                 <Row>
                    <p id="link">
                        Click here to <Link to="/">login</Link>
                    </p>
                </Row>
            </Form>
            <ToastContainer />
        </div>
    )
}

export default Register
