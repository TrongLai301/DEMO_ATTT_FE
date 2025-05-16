import axios from "axios";
import { useFormik } from "formik";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSnackbar } from "notistack";

export default function ForgotPass() {
  const api = import.meta.env.VITE_API_LOCAL_BACKEND_LOG;
  const navigate = useNavigate();
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  const { enqueueSnackbar } = useSnackbar();

  const formData = useFormik({
    initialValues: {
      name: "",
      emailOrNumberPhone: "",
      password: "",
      confirmPassword: "",
    },
    onSubmit: async (values) => {
      try {
        await axios.post(`${api}forgotPassword`, values).then((res) => {
          console.log(res);
          if (res.status === 200) {
            navigate("/");
          }
        });
      } catch (err) {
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
          <h1 className="text-2xl mb-15">Lấy Lại Mật Khẩu</h1>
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
              placeholder="Tên Truy Cập"
              name="name"
              className="input"
            />
          </div>
          <div className="mb-15-edit">
            <input
              type="text"
              onChange={(e) => {
                formData.handleChange(e);
              }}
              name="emailOrNumberPhone"
              placeholder="Email hoặc số điện thoại"
              className="input"
            />
          </div>
          <div className="mb-15-edit">
            <input
              type="text"
              onChange={(e) => {
                formData.handleChange(e);
              }}
              name="password"
              placeholder="Nhập mật khẩu mới"
              className="input"
            />
          </div>
          <div className="">
            <input
              type="text"
              onChange={(e) => {
                formData.handleChange(e);
                setError(false);
                setErrorMsg("");
              }}
              name="confirmPassword"
              placeholder="Nhập lại mật khẩu"
              className="input"
            />
          </div>
          <button type="submit" className="button mt-15">
            <div className="">Đăng Ký Ngay</div>
          </button>
        </form>
        <div></div>
      </div>
    </div>
  );
}
