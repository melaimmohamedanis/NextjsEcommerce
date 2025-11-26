import React, { useState } from "react";
import type { GetStaticPropsContext, GetStaticPropsResult } from "next";
import Layout from "@/components/Navbar/Layout";

type PageParams = {
    id: string;
  };
  type ContentPageProps = {
    product: Product;
  };  
  type Product = {
    _id: string;
    name: string;
    description: string;
    price:number;
  }
  type ResponseFromServer = {
    _id: string;
    name: string;
    description: string;
    price:number;
  };  

  export async function getStaticProps({
    params,
  }: GetStaticPropsContext<PageParams>): Promise<
    GetStaticPropsResult<ContentPageProps>
  > {
    try {
      let response = await fetch(
        "http://localhost:3000/api/getproduct?id=" + params?.id
      );
  
      let responseFromServer: ResponseFromServer = await response.json();
   
      return {
        // Passed to the page component as props
      
        props: {
          product: {
            _id: responseFromServer._id,
            name: responseFromServer.name,
            description: responseFromServer.description,
            price: responseFromServer.price,
          },
        },
       
      };
      
    } catch (e) {
      console.log("error ", e);
      return {
        props: {
          product: {
            _id:"  ",
            name:" ",
            description:" ",
            price:0,
          },
        },
       
      };
     
    }
    
  }
 
  export async function getStaticPaths() {
    let products = await fetch("http://localhost:3000/api/products");
  
    let productFromServer: [Product] = await products.json();
    return {
      paths: productFromServer.map((product) => {
        return {
          params: {
            id: product._id,
          },
        };
      }),
      fallback: false, // can also be true or 'blocking'
    };
  }


  ////***///***///***//**////
  export default function EditPost({
  product: { _id, name, description,price },
}: ContentPageProps) {
  const [productName, setProductName] = useState(name);
  const [productDescription, setProductDescription] = useState(description);
  const [productPrice, setProductPrice] = useState(price);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    if (productName && productDescription && productPrice) {
      try {
        let response = await fetch(
          "http://localhost:3000/api/editproduct?id=" + _id,
          {
            method: "POST",
            body: JSON.stringify({
              name:productName,
             description: productDescription,
              price: productPrice,
            }),
            headers: {
              Accept: "application/json, text/plain, */*",
              "Content-Type": "application/json",
            },
          }
        );
        response = await response.json();
        setProductName("");
        setProductDescription("");
        setProductPrice(0);
        setError("");
        setMessage("Product edited successfully");
      } catch (errorMessage: any) {
        setError(errorMessage);
      }
    } else {
      return setError("All fields are required");
    }
  };

  // no such post exists
  if (!name && !description && !price && !_id && process.browser) {
    return (window.location.href = "/");
  }

  return (
    <Layout>
      <form onSubmit={handleSubmit} className="form">
        {error ? <div className="alert-error">{error}</div> : null}
        {message ? <div className="alert-message">{message}</div> : null}
        <div className="form-group">
          <label>Title</label>
          <input
            type= "text"
            placeholder= "Name of the product"
            onChange={(e) => setProductName(e.target.value)}
            value={productName ? productName : ""}
          />
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea
            name= "content"
            placeholder= "Content of the post"
            value={productDescription ? productDescription : ""}
            onChange={(e) => setProductDescription(e.target.value)}
            cols={20}
            rows={8}
          />
        </div>

        <div className="">
          <label>Price</label>
          <input
            type= "number"
            placeholder= "Price of the product"
            onChange={(e) => setProductPrice(e.target.valueAsNumber)}
            value={productPrice ? productPrice : price}
          />
        </div>

        <div className="form-group">
          <button type="submit" className="submit_btn">
            Update
          </button>
        </div>
      </form>
      <style jsx>
        {`
          .form {
            width: 400px;
            margin: 10px auto;
          }
          .form-group {
            width: 100%;
            margin-bottom: 10px;
            display: block;
          }
          .form-group label {
            display: block;
            margin-bottom: 10px;
          }
          .form-group input[type="text"] {
            padding: 10px;
            width: 100%;
          }
          .form-group textarea {
            padding: 10px;
            width: 100%;
          }
          .alert-error {
            width: 100%;
            color: red;
            margin-bottom: 10px;
          }
          .alert-message {
            width: 100%;
            color: green;
            margin-bottom: 10px;
          }
        `}
      </style>
    </Layout>
  );
} 