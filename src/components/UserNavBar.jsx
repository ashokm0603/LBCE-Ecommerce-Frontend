import { Link } from "react-router-dom";
import "../assets/css/navStylings.css"
const UserNavBar = () => {
    return (
        <nav className="bg-linear-to-bl from-violet-500 to-fuchsia-500 h-20">
            <ol className="flex items-center justify-evenly h-20">
                <li className="bg-amber-700 px-4 py-2 rounded-2xl shadow-2xs shadow-white"> <Link className="text-amber-50 no-underline font-bold" to="/home"> Home </Link></li>
                <li className="bg-amber-700 px-4 py-2 rounded-2xl shadow-2xs shadow-white"> <Link className="text-amber-50 no-underline font-bold" to="/products"> Products </Link></li>
                <li className="bg-amber-700 px-4 py-2 rounded-2xl shadow-2xs shadow-white"> <Link className="text-amber-50 no-underline font-bold" to="/cart"> Cart </Link></li>
                <li className="bg-amber-700 px-4 py-2 rounded-2xl shadow-2xs shadow-white"> <Link className="text-amber-50 no-underline font-bold" to="/user-profile"> Profile </Link></li>
                <li className="bg-amber-700 px-4 py-2 rounded-2xl shadow-2xs shadow-white"> <Link className="text-amber-50 no-underline font-bold" to="/about"> About</Link></li>
                <li className="bg-amber-700 px-4 py-2 rounded-2xl shadow-2xs shadow-white"> <Link className="text-amber-50 no-underline font-bold" to="/"> Logout</Link></li>
            </ol>
        </nav>
    )
}

export default UserNavBar
