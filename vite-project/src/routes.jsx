import { createBrowserRouter } from "react-router";
import { About, Countries, Home } from "./components/pages";
import CountryPage from "./components/pages/countrypage";


export const routes = createBrowserRouter([
  {
    path:"/",
    element:<Home/>
  },
  {
    path:"/countries",
    element:<Countries/>
  },
  {
    path:"/about",
    element:<About/>
  },
  {
    path:"/countries/:countryname",
    element:<CountryPage/>
  }
  
])