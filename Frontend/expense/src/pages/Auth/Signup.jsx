// src/pages/Auth/Signup.jsx
import React, { useState, useContext } from "react";
import AuthLayout from "../../components/layout/Authlayout";
import Input from "../../components/Inputs/Input";
import { Link, useNavigate } from "react-router-dom";

import { validateEmail } from "../../utils/helper";
import Profileselector from "../../components/Inputs/profileselector";

import axiosInstance from "../../utils/axiosinstance";
import { API_PATHS } from "../../utils/apipaths";

import { UserContext } from "../../context/Usercontext";

const Signup = () => {
  const [profile, setprofile] = useState(null);
  const [name, setname] = useState("");
  const [email, setemail] = useState("");
  const [pass, setpass] = useState("");
  const [error, seterror] = useState("");
  const { updateUser } = useContext(UserContext);

  const navigate = useNavigate();

  const handlesignup = async (e) => {
    e.preventDefault();
    seterror("");

    if (!name || !email || !pass) {
      seterror("All fields are required");
      return;
    }

    if (!validateEmail(email)) {
      seterror("Please enter a valid email address");
      return;
    }

    if (pass.length < 6) {
      seterror("Password must be at least 6 characters");
      return;
    }

    try {
      let uploadedImageUrl = null;

      if (profile) {
        const formData = new FormData();
        formData.append("image", profile);

        const uploadRes = await axiosInstance.post(
          API_PATHS.IMAGE.UPLOAD_IMAGE,
          formData,
          {
            headers: { "Content-Type": "multipart/form-data" },
          }
        );

        uploadedImageUrl = uploadRes?.data?.imageUrl || null;
      }

      const response = await axiosInstance.post(API_PATHS.AUTH.REGISTER, {
        fullname: name,
        email,
        password: pass,
        proileimageurl: uploadedImageUrl,
      });

      console.log("signup response ->", response?.data);

      // defensive extraction
      const data = response?.data || {};
      const token = data.token || null;
      const userFromServer = data.user || data.User || null;

      if (token) {
        try {
          if (typeof window !== "undefined" && window.localStorage) {
            window.localStorage.setItem("token", token);
            console.log("token saved to localStorage");
          } else {
            console.warn("localStorage not available");
          }
        } catch (err) {
          console.warn("Unable to set token in localStorage —", err);
        }
      } else {
        console.warn("No token returned from server:", token);
      }

      // safely call updateuser if available
      if (typeof updateUser === "function") {
        try {
          updateUser(userFromServer);
        } catch (err) {
          // fallback if updateuser expects an action object
          try {
            updateUser({ type: "SET_USER", payload: userFromServer });
          } catch (err2) {
            console.warn("updateuser failed with both call styles", err, err2);
          }
        }
      } else {
        console.warn("updateuser is not a function; user not set in context");
      }

      navigate("/dashboard");
    } catch (err) {
      console.error("Signup error ->", err);
      const serverMessage =
        err?.response?.data?.message || err?.response?.data || null;

      if (serverMessage) {
        if (typeof serverMessage === "object" && serverMessage.message) {
          seterror(serverMessage.message);
        } else if (typeof serverMessage === "string") {
          seterror(serverMessage);
        } else {
          seterror("Signup failed. Please try again.");
        }
      } else {
        seterror("Something went wrong. Please try again.");
      }
    }
  };

  return (
    <AuthLayout>
      <div className="lg:w-full h-auto md:h-full mt-10 flex flex-col justify-center">
        <h3 className="text-xl font-semibold text-black">Create an account</h3>
        <p className="text-slate-700 text-xs mt-[5px] mb-6">Join us today</p>

        <form onSubmit={handlesignup}>
          <div className="mb-4">
            <Profileselector image={profile} setImage={setprofile} />
          </div>

          {error && <p className="text-red-500 text-xs mb-3">{error}</p>}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              value={name}
              onChange={({ target }) => setname(target.value)}
              label="Fullname"
              type="text"
            />
            <Input
              value={email}
              onChange={({ target }) => setemail(target.value)}
              label="Email"
              type="text"
            />
            <div className="col-span-2">
              <Input
                value={pass}
                onChange={({ target }) => setpass(target.value)}
                label="Password"
                type="password"
              />
            </div>

            <div className="col-span-2">
              <button
                type="submit"
                className="mt-2 w-full rounded-xl bg-slate-900 py-2 text-sm font-medium text-white hover:bg-black transition"
              >
                Signup
              </button>
            </div>

            <div className="flex items-center gap-4 text-xs text-slate-400">
              <p> Already have an account?</p>

              <Link className="font-medium text-primary" to="/login">
                Login
              </Link>
            </div>
          </div>
        </form>
      </div>
    </AuthLayout>
  );
};

export default Signup;
