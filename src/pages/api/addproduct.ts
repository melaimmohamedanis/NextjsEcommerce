import type { NextApiRequest, NextApiResponse } from 'next'
// @ts-ignore
import clientPromise from '../../../lib/db';

export default async (req:NextApiRequest, res:NextApiResponse) => {
   try {
       const client = await clientPromise;
       const db = client.db("product-create");

       const { name, description,price } = req.body;
    
       const product = await db.collection("products").insertOne({
        name,
        description,
        price
      });

       res.json(product);
       console.log(product);
   } catch (e) {
       console.error(e);
   }
};