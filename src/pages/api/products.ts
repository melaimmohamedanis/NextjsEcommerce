import type { NextApiRequest, NextApiResponse } from 'next'
// @ts-ignore
import clientPromise from '../../../lib/db';

export default async (req:NextApiRequest, res:NextApiResponse) => {
   try {
       const client = await clientPromise;
       const db = client.db("product-create");

       const products = await db
           .collection("products")
           .find({})
           .sort({ metacritic: -1 })
           .limit(10)
           .toArray();

       res.json(products);
     //  console.error(products);
   } catch (e) {
       console.error(e);
   }
};