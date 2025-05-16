import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar/Sidebar";
import { Outlet } from "react-router-dom";
import axios from "axios";
import Footer from "../components/Sidebar/Footer";

const Layout = () => {
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const api = import.meta.env.VITE_API_LOCAL_BACKEND_PRODUCT;
  const handleSearch = async (query) => {
    try {
      if (query === "") {
        setIsSearching(false);
      } else {
        const response = await axios.get(`${api}search?query=${query}`);
        setSearchResults(response.data);
        setIsSearching(true)
      }
    } catch (error) {
      console.error("Error fetching search results:", error);
      setIsSearching(false);
    }
  };
  return (
    <div className="">
      <Sidebar onSearch={handleSearch} />
      <Outlet context={{ searchResults, isSearching }} />
      <Footer />
    </div>
  );
};

export default Layout;
