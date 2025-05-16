import { useFormik } from "formik";
import Layout from "../../layout/Layout";
import "./Home.css";
import { useEffect, useState } from "react";
import axios from "axios";
import { useOutletContext } from "react-router-dom";
export default function Home({}) {
  const api = import.meta.env.VITE_API_LOCAL_BACKEND_PRODUCT;
  const apiImg = import.meta.env.VITE_API_LOCAL_BACKEND_IMAGE;
  const [products, setProducts] = useState([]);
  const { searchResults, isSearching } = useOutletContext();
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(`${api}show`);
        console.log(response);
        setProducts(response.data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="flex items-center justify-center flex-col">
      <div className="img-div flex items-center justify-center w-3/4">
        <img
          src="src/assets/Image/gozic1.png"
          alt="gozic1"
          className="img w-full"
        />
      </div>
      <div className="w-3/4">
        <div className="title mr-4 ml-4 mt-4">
          <div>
            <span className="text-4xl">Danh mục sản phẩm</span>
          </div>
        </div>
      </div>
      {isSearching ? (
        <div className="w-3/4 flex flex-row flex-wrap gap-14 mt-4 ">
          {searchResults.length > 0 ? (
            searchResults.map((searchResults) => (
              <div
                key={searchResults.productId}
                className="flex w-1/6 flex-col justify-center"
              >
                <div>
                  <img
                    className="img-fix"
                    src={`${apiImg}` + searchResults.image}
                  />
                </div>
                <div className="flex flex-col justify-center items-center">
                  <span>{searchResults.name}</span>
                  <span>
                    Giá: {searchResults.priceDiscount.toLocaleString()}
                  </span>
                </div>
              </div>
            ))
          ) : (
            <div>
              <span>Không có sản phẩm được tìm thấy</span>
            </div>
          )}
        </div>
      ) : (
        <div className="w-3/4">
          <div className="flex flex-col mt-6">
            <div className="mt-4">
              <span className="text-2xl ml-8">Đồ Nam</span>
            </div>
            <div className="flex flex-row gap-4 mt-4">
              {products
                .filter((product) =>
                  product.types.some((type) => type.id === 1)
                )
                .slice(0, 6)
                .map((product) => (
                  <div
                    key={product.productId}
                    className="flex flex-col justify-center"
                  >
                    <div>
                      <img
                        className="img-fix"
                        src={`${apiImg}` + product.image}
                      />
                    </div>
                    <div className="flex flex-col justify-center items-center">
                      <span>{product.name}</span>
                      <span>Giá: {product.priceDiscount.toLocaleString()}</span>
                    </div>
                  </div>
                ))}
            </div>
          </div>
          <div className="flex flex-col mt-6">
            <div className="mt-4">
              <span className="text-2xl ml-8">Đồ Nữ</span>
            </div>
            <div className="flex flex-row gap-4 mt-4">
              {products
                .filter((product) =>
                  product.types.some((type) => type.id === 2)
                )
                .slice(0, 6)
                .map((product) => (
                  <div
                    key={product.productId}
                    className="flex flex-col justify-center"
                  >
                    <div>
                      <img
                        className="img-fix"
                        src={`${apiImg}` + product.image}
                      />
                    </div>
                    <div className="flex flex-col justify-center items-center">
                      <span>{product.name}</span>
                      <span>Giá: {product.priceDiscount.toLocaleString()}</span>
                    </div>
                  </div>
                ))}
            </div>
          </div>
          <div className="flex flex-col mt-6">
            <div className="mt-4">
              <span className="text-2xl ml-8">Đồ Trẻ em</span>
            </div>
            <div className="flex flex-row gap-4 mt-4">
              {products
                .filter((product) =>
                  product.types.some((type) => type.id === 3 || type.id === 4)
                )
                .slice(0, 6)
                .map((product) => (
                  <div
                    key={product.productId}
                    className="flex flex-col justify-center"
                  >
                    <div>
                      <img
                        className="img-fix"
                        src={`${apiImg}` + product.image}
                      />
                    </div>
                    <div className="flex flex-col justify-center items-center">
                      <span>{product.name}</span>
                      <span>Giá: {product.priceDiscount.toLocaleString()}</span>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
