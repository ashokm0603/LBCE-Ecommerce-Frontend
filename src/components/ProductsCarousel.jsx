/* eslint-disable no-unused-vars */
import { Carousel } from "react-bootstrap"
import CarouselImages from "./CarouselImages"
const ProductsCarousel = () => {
    // Clothing Images
    const images1 = [
        "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=500",
        "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=500",
        "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=500",
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500",
        "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=500",
        "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=500"
    ];

    // Electronics Images
    const images2 = [
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
        "https://images.unsplash.com/photo-1517336714739-489689fd1ca8?w=500",
        "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=500",
        "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=500",
        "https://images.unsplash.com/photo-1511385348-a52b4a160dc2?w=500",
        "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500"
    ];

    // Footwear Images
    const images3 = [
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
        "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=500",
        "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=500",
        "https://images.unsplash.com/photo-1543508282-6319a3e2621f?w=500",
        "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=500",
        "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=500"
    ];

    // Home Decor Images
    const images4 = [
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500",
        "https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=500",
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500",
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500",
        "https://images.unsplash.com/photo-1493666438817-866a91353ca9?w=500",
        "https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=500"
    ];
    return (
        <Carousel>
            <Carousel.Item>
                <CarouselImages data={images1} />
            </Carousel.Item>
            <Carousel.Item>
                <CarouselImages data={images2}/>
            </Carousel.Item>
            <Carousel.Item>
                <CarouselImages data={images3} />
            </Carousel.Item>
            <Carousel.Item>
                <CarouselImages data={images4}/>
            </Carousel.Item>
        </Carousel>
    )
}
export default ProductsCarousel
