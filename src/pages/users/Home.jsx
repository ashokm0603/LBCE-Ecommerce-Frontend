/* eslint-disable no-unused-vars */
import UserNavBar from "../../components/UserNavBar"
import Video from "../../assets/videos/welcome-bg-video.mp4"
import { Col, Row } from 'react-bootstrap';
import Card from "../../components/Card";
import ProductsCarousel from "../../components/ProductsCarousel";
import Footer from "../../components/Footer";
const Home = () => {
    const cards = [
        {
            imgSrc: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=500",
            title: "Clothing",
            description: "Trendy fashion for men, women, and kids."
        },
        {
            imgSrc: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
            title: "Electronics",
            description: "Latest smartphones, laptops, and gadgets."
        },
        {
            imgSrc: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
            title: "Headphones",
            description: "Premium wireless and wired audio devices."
        },
        {
            imgSrc: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
            title: "Footwear",
            description: "Comfortable shoes, sneakers, and sandals."
        },
        {
            imgSrc: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=500",
            title: "Watches",
            description: "Stylish watches for every occasion."
        },
        {
            imgSrc: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSU1meCf1uJXthiGV9PljfSn2qiHXbV6fjjlAXUk2WUKeW1Iv45a7YB2LpV&s=10",
            title: "Beauty",
            description: "Skincare, makeup, and personal care products."
        },
        {
            imgSrc: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500",
            title: "Home Decor",
            description: "Furniture and decorative items for your home."
        },
        {
            imgSrc: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500",
            title: "Fitness",
            description: "Gym equipment and fitness accessories."
        }
    ];

    return (
        <div>
            <UserNavBar />
            <main>
                <section>
                    <h1 id="title">Welcome to Think Mart</h1>
                    <video src={Video} autoPlay muted loop controls style={{ width: "100vw" }}></video>
                </section>

                <section id="card-container">
                    <Row md={4} >
                        {
                            cards.map((item) => {
                                return <Card product={item} />
                            })
                        }
                    </Row>
                </section>
                <section id="Carousel-Container">
                    <h2 > Related to items you've viewed</h2>
                    <ProductsCarousel />
                </section>
            </main>
            <footer>
                <Footer/>
            </footer>
        </div>
    )
}

export default Home
