import Header from "../shared/header";

export default function About() {
    return(
        <div className="flex flex-col items-center gap-10">
            <Header/>
            <div className="text-black w-8/12 flex flex-col items-center">
                <h1 className="text-4xl font-extrabold mb-6">About This Website</h1>
                <p className="text-xl">This website uses the <span className="text-blue-600 font-semibold">REST Countries API</span>  to display comprehensive information about countries from around the world. <br />
                    <br />
                    Explore our data to learn about country names, capitals, regions, populations, flags, and much more. Whether youre curious about a particular country or looking for insights about global regions, our interactive explorer makes it easy. <br />
                    <br />
                    Our goal is to build a fully responsive and modern web application using the latest technologies, including React Router v7 for seamless routing and Tailwind CSS for a beautiful, responsive user interface.
                </p>
            </div>
        </div>
    )
}