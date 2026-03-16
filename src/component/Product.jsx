import React from "react";
import { Item } from "./Item";
import { Link } from "react-router-dom";
function Product() {
  return (
    <>
      <div className="container my-5">
        <h1 className="text-center ">PRODUCTS</h1>
        <div className="row">
          {Item.map((data) => {
            return (
              <div  className="col-lg-4 col-md-6 text-center">
                <div class="card" style={{ width: "18rem" }}>
                  <Link
                    to={`product/${data.Id}`}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <img
                      src={data.ImgSrc}
                      style={{ height: "300px" }}
                      className="card-img-top"
                      alt="..."
                    />
                  </Link>
                  <div className="card-body">
                    <h5 className="card-title">{data.Title}</h5>
                    <h5 className="card-title">{data.Price} ₹</h5>
                    <p className="card-text">{data.Category}.</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

export default Product;
