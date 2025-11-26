export interface ResponseFuncs {
    GET?: Function
    POST?: Function
    PUT?: Function
    DELETE?: Function
  }
  
  // Interface to define our Product model on the frontend
  export interface Product {
    _id?: number
    name: String,
    description: String,
    price:Number,
  }