import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import logo from "../../assets/logo.svg";
import { Input, Checkbox, Button } from "antd";
import facebook from "../../assets/facebook.svg";
import google from "../../assets/google.svg";
import apple from "../../assets/apple.svg";
import login_img from "../../assets/login.png";

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });

  useEffect(() => {
    const isLogged = localStorage.getItem("isLogged");
    if (isLogged) {
      navigate("/");
    }
  }, [navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.get(
        "https://692823b8b35b4ffc50146682.mockapi.io/login_register_antd"
      );
      const users = res.data;

      const user = users.find(
        (u) => u.email === formData.email && u.password === formData.password
      );

      if (user) {
        localStorage.setItem("isLogged", "true");
        localStorage.setItem("user", JSON.stringify(user));
        alert("Successfully logged in!");
        navigate("/");
      } else {
        alert("Something went wrong!");
      }
    } catch (error) {
      console.error(error);
      alert("Error");
    }
  };

  return (
    <div className="max-w-[1100px] mx-auto px-[16px] xl:px-0 py-[8px]">
      <div>
        <img src={logo} alt="logo" width={180} />
        <div className="flex items-center justify-between gap-[40px]">
          <div className="flex flex-col gap-[20px] w-[512px]">
            <div>
              <h2 className="text-[40px] font-semibold mb-[6px]">Login</h2>
              <p className="text-[#313131] mb-[6px]">
                Login to access your travelwise account
              </p>
            </div>
            <form onSubmit={handleSubmit} className="flex flex-col gap-[15px]">
              <div className="input-custom">
                <Input
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  style={{ padding: "8px 10px", borderRadius: "4px" }}
                />
              </div>
              <div className="input-custom">
                <Input.Password
                  name="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleChange}
                  style={{ padding: "8px 10px", borderRadius: "4px" }}
                />
              </div>
              <Checkbox>Remember me</Checkbox>
              <Button type="primary" htmlType="submit" className="btn-custom">
                Login
              </Button>
              <p className="text-center text-[14px] my-[6px]">
                Don’t have an account?{" "}
                <Link to="/register" style={{ color: "#FF8682" }}>
                  Sign up
                </Link>
              </p>
              <p className="text-center opacity-60 text-[14px]">
                Or login with
              </p>
              <div className="w-full flex justify-center gap-2 mt-4">
                <Button
                  type="default"
                  style={{ height: "46px" }}
                  className="flex items-center justify-center w-full p-0 rounded-full border hover:shadow-md transition"
                >
                  <img src={facebook} alt="facebook" className="" />
                </Button>

                <Button
                  type="default"
                  style={{ height: "46px" }}
                  className="flex items-center justify-center w-full p-0 rounded-full border hover:shadow-md transition"
                >
                  <img src={google} alt="google" className="" />
                </Button>

                <Button
                  type="default"
                  style={{ height: "46px" }}
                  className="flex items-center justify-center w-full p-0 rounded-full border hover:shadow-md transition"
                >
                  <img src={apple} alt="apple" className="" />
                </Button>
              </div>
            </form>
          </div>
          <div className="w-[516px]">
            <img src={login_img} alt="login" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
