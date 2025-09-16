import { Link } from "react-router";

export default function Header() {
    return(
        <div className="flex flex-row items-center mb-10 self-start">
            <Link to={"/"}>    
                    <h2 className="text-black text-3xl font-extrabold border-r pr-6 border-gray-400">REST<span className="text-blue-600">Explorer</span></h2>
            </Link>
            <div className="flex flex-row gap-6 text-gray-600 pl-6 text-xl">
                <Link to={"/"} className="hover:text-gray-950">Home</Link>
                <Link to={"/countries"} className="hover:text-gray-950">Countries</Link>
                <Link to={"/about"} className="hover:text-gray-950">About</Link>
            </div>
        </div>
    )
}