// src/pages/Auth/Login.jsx
import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../../components/layout/Authlayout";
import Input from "../../components/Inputs/Input";
import { validateEmail } from "../../utils/helper";
import axiosInstance from "../../utils/axiosinstance";
import { API_PATHS } from "../../utils/apipaths"; // use named import if you export named. If you default-export, use: import API_PATHS from "../../utils/apipaths";
import { UserContext } from "../../context/Usercontext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const {updateUser}=useContext(UserContext)

  const navigate = useNavigate();

  const handlelogin = async (e) => {
    e.preventDefault();
    setError(null);

    if (!validateEmail(email)) {
      setError("Please enter a valid email");
      return;
    }
    if (!pass) {
      setError("Enter a password");
      return;
    }

    setLoading(true);
    try {
      // await the API call
      const response = await axiosInstance.post(API_PATHS.AUTH.LOGIN, {
        email,
        password:pass, // ensure backend expects "pass" and not "password" — adjust if backend expects "password"
      });

      // backend response example: { id, User, token }
      const { token, User, id } = response.data || {};

      if (token) {
        // save token
        try {
          localStorage.setItem("token", token);
          updateUser(User)
        } catch (err) {
          console.warn("Unable to access localStorage:", err);
        }

        // optional: store user (choose what you need)
        if (User) {
          try {
            localStorage.setItem("user", JSON.stringify(User));
          } catch (err) {}

          // or you might prefer to set global state (Redux / Context)
        }

        // navigate to dashboard (use navigate function from hook)
        navigate("/dashboard");
      } else {
        // token missing in response
        setError("Login failed: token not returned by server");
      }
    } catch (err) {
      // handle known error shapes
      if (err.response && err.response.data && err.response.data.message) {
        setError(err.response.data.message);
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <div className="flex h-full items-center">
        <div className="w-full max-w-md">
          <h3 className="text-2xl font-semibold text-slate-900">
            Welcome Back
          </h3>
          <p className="text-xs text-slate-600 mt-2 mb-6">
            Please enter your details to log in
          </p>

          <form onSubmit={handlelogin} className="space-y-3">
            <Input
              value={email}
              onChange={({ target }) => setEmail(target.value)}
              label="Email address"
              type="text"
            />

            <Input
              value={pass}
              onChange={({ target }) => setPass(target.value)}
              label="Password"
              type="password"
            />

            {error && <p className="text-[11px] text-red-500">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className={`mt-2 w-full rounded-xl py-2 text-sm font-medium text-white transition ${
                loading ? "bg-gray-400" : "bg-slate-900 hover:bg-black"
              }`}
            >
              {loading ? "Logging in..." : "Login"}
            </button>

            <div className="flex items-center gap-4 text-xs text-slate-400">
              <p> Don't have an account?</p>

              <Link className="font-medium text-primary" to="/signup">
                Sign up
              </Link>
            </div>
          </form>
        </div>
      </div>
    </AuthLayout>
  );
};

export default Login;
