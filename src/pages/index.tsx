import {useState} from 'react';
import Layout from '../components/Navbar/Layout';
type Props = {
  products: [Product]
}

type Product = {
  _id: String;
  name: String;
  description: String;
  price:number;
}
export async function getServerSideProps() {
  try {
    let response = await fetch('http://localhost:3000/api/products');
    let products = await response.json();
  //  console.log(products)

    return {
      props: { products: JSON.parse(JSON.stringify(products)) },
    };
  } catch (e) {
    console.error(e);
  }
}
export default function Products(props: Props) {
  const [products, setProducts] = useState<[Product]>(props.products);

  const handleDeletePost = async (productId: string) => {
    try {
      let response = await fetch(
        "http://localhost:3000/api/deleteproduct?id=" + productId,
        {
          method: "POST",
          headers: {
            Accept: "application/json, text/plain, */*",
            "Content-Type": "application/json",
          },
        }
      );
      response = await response.json();
      window.location.reload();
    } catch (error) {
      console.log("An error occurred while deleting ", error);
    }
  };

  return (
    <Layout>
      <div className="posts-body">
        <h1 className="posts-body-heading">Top 20 Added Posts</h1>
        {products.length > 0 ? (
          <ul className="posts-list">
            {products.map((product, index) => {
              return (
                <li key={index} className="post-item">
                  <div className="post-item-details">
                    <h2>{product.name}</h2>
  
                    <p>{product.description}</p>
                    <h2>{product.price}</h2>
                  </div>
                  <div className="post-item-actions">
                    <a href={`/products/${product._id}`}>Edit</a>
                    <button onClick={() => handleDeletePost(product._id as string)}>
                      Delete
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        ) : (
          <h2 className="posts-body-heading">Ooops! No posts added so far</h2>
        )}
      </div>
      <style jsx>
        {`
          .posts-body {
            width: 400px;
            margin: 10px auto;
          }
          .posts-body-heading {
            font-family: sans-serif;
          }
          .posts-list {
            list-style-type: none;
            display: block;
          }
          .post-item {
            width: 100%;
            padding: 10px;
            border: 1px solid #d5d5d5;
          }
          .post-item-actions {
            display: flex;
            justify-content: space-between;
          }
          .post-item-actions a {
            text-decoration: none;
          }
        `}
      </style>
    </Layout>
  );
}
