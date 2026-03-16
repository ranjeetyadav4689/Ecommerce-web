import React, { useEffect, useState } from "react";
import { Item } from "./Item";
import { useParams } from "react-router-dom";

function ProductDetails() {
  const { id } = useParams();
  const [productdetails, setProductDetails] = useState([]);
  const [relatedProduct, setRelatedProduct] = useState([]);

  useEffect(() => {
    const productDetailsitem = Item.filter((data) => data.Id == id);
    console.log(productDetailsitem);
    setProductDetails(productDetailsitem[0]);
    const relatedProducts = Item.filter(
      (item) => item.Category === productdetails.Category
    );
    console.log(relatedProducts);
    setRelatedProduct(relatedProducts);
  }, [id, productdetails.Category]);

  return (
    <>
      <div>
        <h1 className="text-center text-danger" style={{ marginTop: "50px" }}>
          Product Details
        </h1>
      </div>
      <div
        className="card text-center "
        style={{ width: "18rem", marginLeft: "600px", marginTop: "150px" }}
      >
        <img src={productdetails.ImgSrc} className="card-img-top" alt="..." />
        <div className="card-body">
          <h5 className="card-title">{productdetails.Title}</h5>
          <p className="card-text">{productdetails.Category}</p>
          <p className="card-text">{productdetails.Price}</p>
          <a href="#" className="btn btn-primary text-center">
            Buy Now
          </a>
        </div>
      </div>
      <hr />
      <h2 className="text-center">Releated Product</h2>
      <div className="container mt-5">
         <div className="row">
       
             {relatedProduct.map((item) => {
            return (
              <div className="col-lg-4 col-md-6 text-center" >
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
                    <a href="#" className="btn btn-primary text-center">
                      Buy Now
                    </a>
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

export default ProductDetails;
