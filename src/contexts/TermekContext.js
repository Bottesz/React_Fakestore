
import { useState, useEffect, createContext } from "react";
import axios from "axios";

export const TermekContext = createContext("");

export const TermekProvider = ({ children }) => {
    const [termeklista, setTermekLista] = useState([]);

    function postTermek(adat) {
        axios.post('https://fakestoreapi.com/products',adat) 
            
        
            .then((response) => {
                setTermekLista(prev => [...prev, response.data]);
            })
            .catch(function (error) {
                console.log(error);
            });
    }


    function deleteTermek(adat) {
        console.log(adat);
        axios.delete('https://fakestoreapi.com/products' + "/" + adat.id)
            .then(function (response) {
                console.log(response);
                //setTermekLista{prevLista => prevLista.filter(termek => termek.id !== adat.id)};
            })
    }

    function getTermekek() {
        axios.get('https://fakestoreapi.com/products')
            .then(function (response) {
                // handle success
                console.log(response);
                setTermekLista(response.data);
            })
            .catch(function (error) {
                // handle error
                console.log(error);
            })
            .finally(function () {
                // always executed
            });
    }


    //useeffectet aszinkron műveletekhez használjuk, és beállíthatunk fuggosegeket a masodik paramtereben, etool a parametertol függ hogy futtatja le abenne levo kódot
    useEffect(() => {
        getTermekek();
        postTermek();
    }, []);



    return <TermekContext.Provider value={{ termeklista, getTermekek, deleteTermek }}>
        {children}
    </TermekContext.Provider>
}