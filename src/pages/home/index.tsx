import React, { useEffect, useState } from "react";

type TProduct = {
  id: number;
  productName: string;
  categoryId: string;
  categoryName: number;
  price: number;
  productImage: string;
};

const Home = () => {
  const [data, setData] = useState<TProduct[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("accessToken")?.replace(/"/g, "");
        console.log(token);

        if (!token) {
          throw new Error("No token found. Please sign in again.");
        }

        const response = await fetch(
          `${process.env.REACT_APP_API_BASE_URL}/products/current-user/all-product`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h1>Home</h1>
      <ul>
        {data.map((item) => (
          <li key={item.id}>
            <img
              src={`${process.env.REACT_APP_S3_BASE_URL}/${item.productImage}`}
              alt={item.productName}
              width={100}
              height={100}
              style={{ objectFit: "cover" }}
            />
            <p>Name: {item.productName}</p>
            <p>Price: ${item.price}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Home;
