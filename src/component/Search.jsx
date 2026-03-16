import React, { useEffect, useState } from 'react'

import { useParams } from 'react-router-dom'
import { Item } from './Item';
function Search() {
    const {term}=useParams();
    const [searchItem,setSearchItem]=useState([])

    useEffect(()=>{
        const searchData=()=>{
            const data=Item.filter((p)=>p.Title.toLowerCase().includes(term.toLowerCase()))
            console.log(data);
            setSearchItem(data)
            
        }
        searchData()
    },[term])
    
    
  return (
    <>
    <div className="container">
        <div className="row">
            {
                searchItem.map((p)=>{
                    return(
                        <>
                        <div class="card" style={{width:'18rem'}}>
  <img src={p.ImgSrc} className="card-img-top" style={{height:'300px',width:'300px',display:'flex', gap:'10px'}} alt="..."/>
  <div className="card-body">
    <h5 className="card-title">{p.Title}</h5>
    <p className="card-text">{p.Category}</p>
    <a href="#" className="btn btn-primary">{p.Price}</a>
  </div>
</div>
                        </>
                    )
                })
            }
        </div>
    </div>
    </>
  )
}

export default Search