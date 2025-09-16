import { useEffect, useState } from "react";
import { client } from "../lib";
import Header from "../shared/header";
import { Link } from "react-router";

export default function Countries() {
  const [name, setName] = useState("");
  const [region, setRegion] = useState("");
  const [countriesList, setCountriesList] = useState([]);
  const [visibleCount, setVisibleCount] = useState(20);

  async function getCountries() {
    try {
      const response = await client.get(`/all?fields=name,region,population,cca3`);
      setCountriesList(response.data);
    } catch (error) {
      console.log(error);
    }
  }

    function handleScroll() {
    if (
    window.innerHeight + window.scrollY >=
    document.body.offsetHeight - 100
    ) {
    setVisibleCount((prev) => prev + 20); 
    }
}

  useEffect(() => {
    getCountries();
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);


    const filteredCountries = countriesList.filter((country)=>{
        if ( region === country.region) {
            if (country.name.common.toLowerCase().includes(name.toLocaleLowerCase())) {
                return country
            }
            else if(!name){
                return country
            }  
        }
        else if (!region || region === "region") {
            if (country.name.common.toLowerCase().includes(name.toLocaleLowerCase())) {
                return country
            }
            else if(!name){
                return country
            }  
        }
    })
  
    
  return (
    <div className="text-black">
      <Header />
      <div className="flex flex-col gap-4 w-full">
        <h2 className="text-2xl font-semibold">Countries</h2>

        <div className="flex flex-row gap-2 w-full justify-center mb-4">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border border-gray-300 w-6/12 px-4 py-2 rounded-lg"
            type="text"
            placeholder="Search by name ..."
          />
          <select
            value={region}
            onChange={(e) => setRegion(e.target.value)}
            className="border border-gray-300 w-6/12 px-4 py-2 rounded-lg"
          >
            <option value="region">All Region</option>
            <option value="Africa">Africa</option>
            <option value="Asia">Asia</option>
            <option value="Americas">Americas</option>
            <option value="Europe">Europe</option>
            <option value="Oceania">Oceania</option>
          </select>
        </div>

        <ul className="grid grid-cols-3 gap-6">
          {filteredCountries.slice(0, visibleCount).map((country) => (
            <Link to={`/countries/${country.name.common}`} key={country.cca3}>
                <li
                    className="text-sm border border-gray-300 rounded-lg p-4 shadow-lg"
                    >
                    <h3 className="text-blue-600 text-lg font-semibold">
                        {country.name.common}
                    </h3>
                    <p>Region: {country.region}</p>
                    <p>Population: {country.population.toLocaleString()}</p>
                </li>
            </Link>
            
          ))}
        </ul>
      </div>
        {visibleCount < countriesList.length && <p>Loading more...</p>}
    </div>
  );
}
