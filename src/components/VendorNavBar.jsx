import { Container, Nav, Navbar, NavDropdown } from "react-bootstrap"
import { Link } from 'react-router-dom';
const VendorNavBar = () => {
    return (
        <Navbar className="p-3 bg-radial-[at_50%_75%] from-sky-200 via-blue-400 to-indigo-900 to-90%">
            <Container id="vendor-nav-container">
                <Navbar.Brand id="brand-name" href="/dashboard">Think Mart</Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto">
                        <Nav.Link href="/dashboard">Dashboard</Nav.Link>
                        <Nav.Link href="/about">About</Nav.Link>
                        <NavDropdown title="Features" id="basic-nav-dropdown">
                            <NavDropdown.Item href="/add-product">Add Product</NavDropdown.Item>
                            <NavDropdown.Item href="/view-products">
                                Products
                            </NavDropdown.Item>
                            <NavDropdown.Item href="/orders">Orders</NavDropdown.Item>
                            <NavDropdown.Divider />
                            <NavDropdown.Item href="/contact">
                                Contact
                            </NavDropdown.Item>
                        </NavDropdown>
                    </Nav>
                </Navbar.Collapse>
                <Link to="/">
                    <div className="hover:scale-110 cursor-pointer  p-2 rounded-4xl bg-slate-400 w-30 flex flex-row items-center justify-evenly" >
                        <span className="text-amber-50 font-bold italic ">Logout</span>
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" class="bi text-amber-50 bi-box-arrow-right" viewBox="0 0 16 16">
                            <path fill-rule="evenodd" d="M10 12.5a.5.5 0 0 1-.5.5h-8a.5.5 0 0 1-.5-.5v-9a.5.5 0 0 1 .5-.5h8a.5.5 0 0 1 .5.5v2a.5.5 0 0 0 1 0v-2A1.5 1.5 0 0 0 9.5 2h-8A1.5 1.5 0 0 0 0 3.5v9A1.5 1.5 0 0 0 1.5 14h8a1.5 1.5 0 0 0 1.5-1.5v-2a.5.5 0 0 0-1 0z" />
                            <path fill-rule="evenodd" d="M15.854 8.354a.5.5 0 0 0 0-.708l-3-3a.5.5 0 0 0-.708.708L14.293 7.5H5.5a.5.5 0 0 0 0 1h8.793l-2.147 2.146a.5.5 0 0 0 .708.708z" />
                        </svg>
                    </div>
                </Link>
            </Container>
        </Navbar>
    )
}

export default VendorNavBar
