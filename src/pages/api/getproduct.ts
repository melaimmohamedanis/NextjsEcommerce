import type { NextApiRequest, NextApiResponse } from 'next'
// @ts-ignore
import clientPromise from '../../../lib/db';
import { ObjectId } from "bson";


export default async (req:NextApiRequest, res:NextApiResponse) => {
  
  try {
    const client = await clientPromise;
    const db = client.db("product-create");
    const {id} = req.query  ; 
  console.log(id)
     
     
      const query = { _id: new ObjectId(id) };
   
      const product = await db.collection("products").findOne(query);
  console.log("product edited: ",product)
      res.json(product);
    } catch (e) {
      console.error(e);
      throw new Error("error");
    }
  };