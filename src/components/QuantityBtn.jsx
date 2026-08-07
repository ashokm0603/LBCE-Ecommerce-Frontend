/* eslint-disable react-hooks/exhaustive-deps */
import axios from "axios";
import { useMemo, useState } from "react"

const QuantityBtn = (props) => {
    const [quantity, setQuantity] = useState(Number(props.defaultCount));

    const handleIncrement = async () => {
        try {
            setQuantity(quantity + 1)
            const Uid = localStorage.getItem("id")
            const token = localStorage.getItem('token')
            const response = await axios.post("http://localhost:3000/api/cart/add-quantity", {
                "userId": Uid,
                "count": quantity+1,
                "productId": props.productId
            }, { headers: { Authorization: `Bearer ${token}` } })
            console.log(response);

        } catch (error) {
            console.log(error);
        }
    }

    const handleDecrement = async () => {
        try {
            if (quantity > 1) {
                setQuantity(quantity - 1);

                const Uid = localStorage.getItem("id")
                const token = localStorage.getItem('token')
                const response = await axios.post("http://localhost:3000/api/cart/add-quantity", {
                    "userId": Uid,
                    "count": quantity-1,
                    "productId": props.productId
                }, { headers: { Authorization: `Bearer ${token}` } })
                console.log(response)
            }
        } catch (error) {
            console.log(error);
        }
    }


    useMemo(()=>{
        handleIncrement
    },[quantity])
    return (
        <div className='flex items-center'>
            <div className='bg-yellow-300 px-4 hover:cursor-pointer rounded-2 py-2 font-bold' onClick={handleIncrement}>+</div>
            <div className='text-2xl font-bold mx-2'>{quantity}</div>
            <div className='bg-green-400 px-4 hover:cursor-pointer rounded-2  py-2 font-bold' onClick={handleDecrement}>-</div>
        </div>
    )
}

export default QuantityBtn
