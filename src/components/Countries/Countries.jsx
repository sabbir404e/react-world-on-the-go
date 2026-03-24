import React, { use } from "react";
import Country from "../Country/Country";
import './Countries.css';

const Countries = ({countriesPromise}) => {

    const countriesData = use(countriesPromise);
    const countries = countriesData.countries;
    console.log(countries);

    return(

        <div>
            <h1>I am the countries: {countries.length}</h1>
            <div className="Countries">
                {
                countries.map(country => <Country country={country}></Country>)
            }
            </div>
        </div>
    )
}

export default Countries;