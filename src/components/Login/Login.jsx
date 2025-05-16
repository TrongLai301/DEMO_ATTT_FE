import axios from "axios";
import { useFormik } from "formik";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSnackbar } from "notistack";

export default function Login() {
  const api = import.meta.env.VITE_API_LOCAL_BACKEND_LOG;
  const navigate = useNavigate();
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  const { enqueueSnackbar } = useSnackbar();

  const formData = useFormik({
    initialValues: {
      name: "",
      password: "",
    },
    onSubmit: async (values) => {
      try {
        await axios.post(`${api}login`, values).then((res) => {
          if (res.data.code === "200") {
            localStorage.setItem("currentUser", JSON.stringify(res.data.data));
            navigate("/home");
          }
          if (res.data.code === "401") {
            enqueueSnackbar(res.data.msg, {
              variant: "error",
              autoHideDuration: 2000,
            });
          }
        });
      } catch (err) {
        console.log(err);
      }
    },
  });
  return (
    <div className="w-full">
      <hr className="my-4 mx-24 hr w-full ml-0 mr-0" />
      <div className="flex justify-center items-center flex-col">
        <div>
          <h1 className="text-2xl mb-15">Đăng Nhập</h1>
        </div>
        <form
          onSubmit={formData.handleSubmit}
          className="flex justify-center items-center flex-col"
        >
          <div className="mb-15-edit">
            <input
              type="text"
              onChange={(e) => {
                formData.handleChange(e);
              }}
              placeholder="Tên tài khoản"
              name="name"
              className="input"
            />
          </div>
          <div className="mb-30-edit">
            <input
              type="text"
              onChange={(e) => {
                formData.handleChange(e);
              }}
              placeholder="Mật khẩu"
              name="password"
              className="input"
            />
          </div>
          <button type="submit" className="button">
            <div className="">Đăng nhập ngay</div>
          </button>
        </form>
        <div>
          <div className="flex flex-col justify-center items-center mt-10">
            <Link
              to={"/forgotPass"}
              className="text-xl underline underline-offset-1 text-blue-400"
            >
              Quên mật khẩu?
            </Link>
            <Link
              to={"/signup"}
              className="text-2xl underline underline-offset-1 text-blue-400"
            >
              Tạo Tài Khoản Ngay
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
