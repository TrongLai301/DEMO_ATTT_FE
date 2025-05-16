import axios from "axios";
import { useFormik } from "formik";
import { useEffect, useState } from "react";
import React, { Fragment } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSnackbar } from "notistack";

export default function Signup() {
  const { enqueueSnackbar } = useSnackbar();

  const api = import.meta.env.VITE_API_LOCAL_BACKEND_LOG;
  const navigate = useNavigate();
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  const formData = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: ""
    },
    onSubmit: async (values) => {
      try {
        await axios.post(`${api}register`, values).then((res) => {
          if (res.status === 200) {
            navigate("/");
          }
        });
      } catch (err) {
        console.log(err);
        if (Array.isArray(err.response.data)) {
          err.response.data.forEach((element) => {
            enqueueSnackbar(element, {
              variant: "error",
              autoHideDuration: 2000,
            });
          });
        } else {
          enqueueSnackbar(err.response.data, {
            variant: "error",
            autoHideDuration: 2000,
          });
        }
      }
    },
  });

  return (
    <div className="w-full">
      <hr className="my-4 mx-24 hr w-full ml-0 mr-0" />
      <div className="flex justify-center items-center flex-col">
        <div>
          <h1 className="text-2xl mb-15">Đăng Ký</h1>
        </div>
        <form
          onSubmit={formData.handleSubmit}
          className="flex justify-center items-center flex-col"
        >
          <div className="mb-15-edit">
            <input
              name="name"
              type="text"
              placeholder="Nhập tên tài khoản"
              className="input"
              onChange={formData.handleChange}
            />
          </div>
          <div className="mb-15-edit">
            <input
              name="email"
              type="text"
              onChange={formData.handleChange}
              placeholder="Nhập Email"
              className="input"
            />
          </div>
          <div className="mb-15-edit">
            <input
              name="password"
              type="text"
              onChange={formData.handleChange}
              placeholder="Nhập mật khẩu"
              className="input"
            />
          </div>
          <div className="mb-30-edit">
            <input
              name="confirmPassword"
              type="text"
              onChange={formData.handleChange}
              placeholder="Nhập lại mật khẩu"
              className="input"
            />
          </div>
          <button type="submit" className="button">
            <div className="">Đăng Ký Ngay</div>
          </button>
        </form>
        <div></div>
      </div>
    </div>
  );
}
