import type { NextApiRequest, NextApiResponse } from 'next'
// @ts-ignore
import clientPromise from '../../../lib/db';
import { ObjectId } from "bson";

export default async (req:NextApiRequest, res:NextApiResponse) => {
  try {
    const client = await clientPromise;
    const db = client.db("product-create");
   const {id} = req.query ;
   console.log("edited_id after",id)
    const query = { _id: new ObjectId(id)};
    const { name, description,price } = req.body;
    console.log("body",req.body)
    const product = await db.collection("products").updateOne(query,{
        $set: {
          name: name,
          description: description,
          price:price
        },
      }
    );
    console.log("editedproduct after",product)
    res.json(product);
  } catch (e) {
    console.error(e);
    throw new Error("oh no error");
  }
};