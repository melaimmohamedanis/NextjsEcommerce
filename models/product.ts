import mongoose ,{Document, model, Model, Schema} from "mongoose"
export interface IProduct extends Document {
  name: string
  description: string
  price: number
}
const ProductSchema = new mongoose.Schema({
    name:{ type: String},
    description:{ type: String},
    price:{ type: Number},
  })
  export const Post = (mongoose.models.Post ||
    model('Post', ProductSchema)) as Model<IProduct>
//return { conn, Product }