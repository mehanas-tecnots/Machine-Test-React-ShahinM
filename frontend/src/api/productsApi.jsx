import axios from "axios";

export const fetchProducts = async () => {
  try {
    const res = await axios.get("https://dummyjson.com/products");
    return res.data.products;
  } catch (e) {
    console.log("Error fetching products:", e);
  }
};
