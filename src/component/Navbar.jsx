import React, { useState } from "react";
import { Item } from "./Item";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate=useNavigate();
  const [mobile, setMobile] = useState([]);
  const [price,setPrice]=useState([]);
  const [searchTerm, setSearchTerm]=useState("")
  function filterCat(Category) {
    const element = Item.filter((cat) => cat.Category === Category);
    console.log(element);
    setMobile(element);
  }
  function filterprice(Price){
    const element=Item.filter((pr)=>pr.Price>=Price);
    console.log(element);
    setPrice(element)
    
  }
  function handleSubmit(e){
    e.preventDefault()
    navigate(`/search/${searchTerm}`)
  }
  return (
    <>
      <header>
        <div className="navbar">
          <div className="logo">E-commerce</div>
          <form onSubmit={handleSubmit} className="searchBar">
            <input type="text" value={searchTerm} onChange={(e)=>setSearchTerm(e.target.value)} placeholder="Search Here" />
          </form>
          <div className="cart">Cart</div>
        </div>

        <div className="subnavbar">
          <div className="item">No-Filter</div>
          <div className="item" onClick={() => filterCat("Mobile")}>
            Mobile
          </div>
          <div className="item" onClick={() => filterCat("LAPTOP")}>
            Laptop
          </div>
          <div className="item" onClick={() => filterCat("TABLET")}>
            Tablet
          </div>
          <div className="item" onClick={()=>filterprice('19000')}>{">=19000"}</div>
          <div className="item" onClick={()=>filterprice('29000')}>{">=29000"}</div>
          <div className="item" onClick={()=>filterprice('39000')}>{">=39000"}</div>
          <div className="item" onClick={()=>filterprice('49000')}>{">=49000"}</div>
        </div>
      </header>
      <div className="filterPro">
        <div className="row">
        {mobile.map((fp) => {
          return (
            <div className="col-lg-4 col-md-6 text-center">
              <div class="card" style={{ width: "18rem" }}>
                <img
                  src={fp.ImgSrc}
                  style={{ height: "300px" }}
                  className="card-img-top"
                  alt="..."
                />
                <div className="card-body">
                  <h5 className="card-title">{fp.Title}</h5>
                  <h5 className="card-title">{fp.Price} ₹</h5>
                  <p className="card-text">{fp.Category}.</p>
                </div>
              </div>
            </div>
          );
        })}
        </div>
      </div>
      
        <div className="row">
        {
          
          price.map((item)=>{
            return(
              <div className="col-lg-4 col-md-6 text-center">
                <div class="card" style={{ width: "18rem" }}>
                <img
                  src={item.ImgSrc}
                  style={{ height: "300px" }}
                  className="card-img-top"
                  alt="..."
                />
                <div className="card-body">
                  <h5 className="card-title">{item.Title}</h5>
                  <h5 className="card-title">{item.Price} ₹</h5>
                  <p className="card-text">{item.Category}.</p>
                </div>
              </div>
              </div>
            )
          })
        }
        </div>
   
    </>
  );
}

export default Navbar;
