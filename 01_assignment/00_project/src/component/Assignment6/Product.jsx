import React from 'react'
import { useState, useEffect } from 'react'
import { data } from 'react-router-dom';
import './Product.css'
export default function Product() {
    var [arr2, SetInput] = useState([]);
    var [storeFilter, SetStoreFilter] = useState("");
    useEffect(() => {
        fetch("https://fakestoreapi.com/products")
            .then((res) => res.json())
            .then((data) => {
                console.log(data);
                SetInput(data)
            })
    }, []);

    const callFitler = arr2.filter((data) =>
        data.title.toLowerCase().includes(storeFilter.toLowerCase()))
    return (
        <div className='mainProductContainer'>
            <div className="storeInputCard">
            <input type="text"
                value={storeFilter}
                onChange={(e) => SetStoreFilter(e.target.value)}
                id='inputProduct'
                placeholder='Enter the Product name'
            />
            </div>
            <div className="containAllProduct1">
                {callFitler.map((value) => (
                    <div className="containProduct">
                        <img src={value.image} alt=" " style={{ height: "190px",  width : "150px"}} />
                        <p>{value.title}</p>
                        <p>${value.price}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}