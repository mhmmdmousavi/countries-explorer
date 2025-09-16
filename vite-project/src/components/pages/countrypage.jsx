import { Link, useParams } from "react-router";
import Header from "../shared/header";
import { client } from "../lib";
import { useEffect, useState } from "react";

export default function CountryPage() {
    const{countryname} = useParams()
    const[datac, setData] = useState(null)
    async function getDetails() {
        try {
            const response = await client.get(`/name/${countryname}`)
            setData(response.data[0])
            
        } catch (error) {
            console.log(error);
            
        }
    }

useEffect(()=>{getDetails()},[])
 
    if (!datac) {
    return (
      <div className="text-black">
        <Header />
        <p>Loading...</p>
      </div>
    );
  }
    return(
        <div className="text-black flex flex-col gap-10">
            <Header/>
            <div className="flex flex-row w-10/12 justify-between gap-6 items-center">
                <div className="flex flex-col gap-2 ml-6">
                    <h2 className=" text-4xl font-bold pb-4">{datac.name.common}</h2>
                    <p className="text-lg font-semibold">Official Name: <span className="font-light">{datac.name.official}</span> </p>
                    <p className="text-lg font-semibold">Capital: <span className="font-light">{datac.capital}</span> </p>
                    <p className="text-lg font-semibold">Region: <span className="font-light">{datac.region}</span> </p>
                    <p className="text-lg font-semibold">Subregion: <span className="font-light">{datac.subregion}</span> </p>
                    <p className="text-lg font-semibold">Population: <span className="font-light">{datac.population.toLocaleString()}</span> </p>
                    <Link to={"/countries"}>
                        <button className="bg-blue-600 w-fit text-white px-4 py-2 rounded-lg mt-4">back to countries</button>
                    </Link>
                </div>
                <div>
                    <img src={datac.flags.png} alt={datac.flags.alt} />
                </div>
            </div>
           
        </div>
    )
}