import { Link } from "react-router";
import Header from "../shared/header";

export default function Home() {
    return(
        <div className="flex flex-col items-center">
            <Header/>
            <div className="text-black flex flex-row py-10 px-6 w-10/12 items-center">
                <div className="w-6/12 flex- flex-col items-center">
                    <h1 className="text-5xl font-extrabold">Explore Countries <br /> with<span className="text-blue-600">Real-Time Data</span></h1>
                    <p className="mt-6 text-xl">Discover details about every country around the <br /> world – from capitals to regions!</p>
                    <div className="flex flex-row gap-4 mt-6">
                        <Link to={"/countries"}>
                            <button className="bg-blue-600 px-4 py-4 text-white rounded-lg hover:bg-blue-800">Explore Now →</button>
                        </Link> 
                        <Link to={"/about"}>
                            <button className="bg-gray-300 px-4 py-4 text-gray-500 rounded-lg hover:bg-gray-400 hover:text-gray-500">Learn More</button>
                        </Link>
                    </div>
                </div>
                <div className="w-6/12"><img className="rounded-lg" src="/poster-pic.webp" alt="poster-pic" /></div>
            </div>
        </div>
    )
}