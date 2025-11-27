import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import logo from "../../assets/logo.svg";
import { Input, Checkbox, Button } from "antd";
import facebook from "../../assets/facebook.svg";
import google from "../../assets/google.svg";
import apple from "../../assets/apple.svg";
import register_img from "../../assets/register.png";

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone_number: "",
    password: "",
    confirm_password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  const { first_name, last_name, email, phone_number, password, confirm_password } = formData;

  if (!first_name || !last_name || !email || !phone_number || !password || !confirm_password) {
    alert("Please fill in all the fields!");
    return;
  }

  if (password !== confirm_password) {
    alert("Passwords do not match!");
    return;
  }

  try {
    const res = await axios.get(
      "https://692823b8b35b4ffc50146682.mockapi.io/login_register_antd"
    );
    const users = res.data;

    const emailExist = users.find((u) => u.email === email);
    if (emailExist) {
      alert("Email already exists!");
      return;
    }

    await axios.post(
      "https://692823b8b35b4ffc50146682.mockapi.io/login_register_antd",
      formData
    );

    alert("Successfully registered!");
    navigate("/login");
  } catch (error) {
    console.error(error);
    alert("Error");
  }
};

  return (
    <div className="max-w-[1100px] mx-auto px-[16px] xl:px-0 py-[8px]">
      <div>
        <div className="flex justify-end">
          <img src={logo} alt="logo" width={180} />
        </div>
        <div className="flex flex-row-reverse items-center justify-between gap-[40px]">
          <div className="flex flex-col gap-[20px] w-[512px]">
            <div>
              <h2 className="text-[40px] font-semibold mb-[6px]">Sign Up</h2>
              <p className="text-[#313131] mb-[6px]">
                Let's get you all set up so you can access your personal
                account.
              </p>
            </div>
            <form onSubmit={handleSubmit} className="flex flex-col gap-[15px]">
              <div className="flex gap-2">
                <div className="input-custom w-1/2">
                  <Input
                    name="first_name"
                    placeholder="First Name"
                    value={formData.first_name}
                    onChange={handleChange}
                    style={{ padding: "8px 10px", borderRadius: "4px" }}
                  />
                </div>
                <div className="input-custom w-1/2">
                  <Input
                    name="last_name"
                    placeholder="Last Name"
                    value={formData.last_name}
                    onChange={handleChange}
                    style={{ padding: "8px 10px", borderRadius: "4px" }}
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <div className="input-custom w-1/2">
                  <Input
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    style={{ padding: "8px 10px", borderRadius: "4px" }}
                  />
                </div>
                <div className="input-custom w-1/2">
                  <Input
                    name="phone_number"
                    placeholder="Phone Number"
                    value={formData.phone_number}
                    onChange={handleChange}
                    style={{ padding: "8px 10px", borderRadius: "4px" }}
                  />
                </div>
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
              <div className="input-custom">
                <Input.Password
                  name="confirm_password"
                  placeholder="Confirm Password"
                  value={formData.confirm_password}
                  onChange={handleChange}
                  style={{ padding: "8px 10px", borderRadius: "4px" }}
                />
              </div>
              <Checkbox>
                I agree to all the{" "}
                <span style={{ color: "#FF8682" }}>
                  Terms and Privacy Policies
                </span>
              </Checkbox>
              <Button
                type="primary"
                htmlType="submit"
                style={{
                  padding: "20px 0",
                  fontSize: "16px",
                  borderRadius: "4px",
                }}
              >
                Create account
              </Button>
              <p className="text-center text-[14px] my-[6px]">
                Already have an account?{" "}
                <Link to="/login" style={{ color: "#FF8682" }}>
                  Login
                </Link>
              </p>
              <p className="text-center opacity-60 text-[14px]">
                Or Sign up with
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
            <img src={register_img} alt="register" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
