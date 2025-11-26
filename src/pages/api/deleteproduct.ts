import type { NextApiRequest, NextApiResponse } from 'next'
import { ObjectId } from "mongodb";
// @ts-ignore
import clientPromise from '../../../lib/db';

export default async (req:NextApiRequest, res:NextApiResponse) =>{
  try {
    const client = await clientPromise;
    const db = client.db("product-create");
    const {id} = req.query as {id:string};
    console.log("id==deleteproduct",{id})
  //   const query = { _id: new ObjectId(id)};

    const product = await db.collection("products").deleteOne({
     _id: new ObjectId(id),
    });

    res.json(product);
  } catch (e) {
    console.error(e);
    throw new Error("error");
  }
};