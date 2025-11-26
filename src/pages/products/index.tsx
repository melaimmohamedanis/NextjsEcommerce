import React, { useState } from "react";
import Layout from "@/components/Navbar/Layout";
export default function AddPost() {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState(0);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const handleSubmit = async (e: any) =>{
        if (name && description && price){
            try{
                let response = await fetch("http://localhost:3000/api/addproduct", {
                    method: "POST",
                    body: JSON.stringify({
                      name,
                      description,
                      price,
                    }),
                    headers: {
                      Accept: "application/json, text/plain, */*",
                      "Content-Type": "application/json",
                    },
                });
                response = await response.json();
                console.log(response)
                setName("");
                setDescription("");
                setPrice(0),
                setError("");
                setMessage("Product added successfully");
            }catch (errorMessage: any) {
        setError(errorMessage);
      }

        }else{
            return setError("All fields are required");
        }
    }

    return (
        <Layout>
          <form onSubmit={handleSubmit} className="form">
            {error ? <div className="alert-error">{error}</div> : null}
            {message ? <div className="alert-message">{message}</div> : null}
            <div className="form-group">
              <label>Name</label>
              <input
                type= "text"
                placeholder= "Name of the product"
                onChange={(e) => setName(e.target.value)}
                value={name}
              />
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea
                name= "content"
                placeholder= "Content of the post"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                cols={20}
                rows={8}
              />
            </div>
            <div >
              <label>Price</label>
              <input
                type= "number"
                placeholder= "Name of the product"
                onChange={(e) => setPrice(e.target.valueAsNumber)}
                value={price}
              />
            </div>
            <div className="form-group">
              <button type="submit" className="submit_btn">
                Add Post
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