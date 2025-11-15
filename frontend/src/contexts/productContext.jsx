import { createContext, useRef, useState } from "react";

export const productContext = createContext();

export const ProductProvider = ({ children }) => {
  const tempProducts = useRef([]);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("low");
  const [products, setProducts] = useState([]);
  const [filterBy, setFilterBy] = useState("all");

  const handleSearch = (e) => {
    setProducts(
      tempProducts.current.filter((p) =>
        p.title.toLowerCase().includes(e.target.value.toLowerCase())
      )
    );

    setSearch(e.target.value);
  };

  const handleSort = (e) => {
    const sortOption = e.target.value;
    let sortedProducts = [...products];
    if (sortOption === "low") {
      sortedProducts.sort((a, b) => a.price - b.price);
    } else if (sortOption === "high") {
      sortedProducts.sort((a, b) => b.price - a.price);
    } else if (sortOption === "rating") {
      sortedProducts.sort((a, b) => b.rating - a.rating);
    }
    setProducts(sortedProducts);
  };

  const handleFilter = (e) => {
    const category = e.target.value;
    if (category === "all") {
      setProducts(tempProducts.current);
    } else {
      setProducts(tempProducts.current.filter((p) => p.category === category));
    }
    setFilterBy(category);
  };

  return (
    <productContext.Provider
      value={{
        search,
        setSearch,
        sortBy,
        setSortBy,
        products,
        setProducts,
        filterBy,
        setFilterBy,
        handleSearch,
        handleSort,
        handleFilter,
        tempProducts,
      }}
    >
      {children}
    </productContext.Provider>
  );
};
