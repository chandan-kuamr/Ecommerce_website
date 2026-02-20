// // import React from 'react'
// import './App.css'
// import { Formik, Form, Field, ErrorMessage } from "formik";
// import { Link, useNavigate } from "react-router-dom";
// import { loginUser } from "./services/user.api";
// import "./App.css";
// import * as Yup from "yup";

// export const loginSchema = Yup.object({
//   identifier: Yup.string()
//     .required("Email or mobile number is required")
//     .test(
//       "email-or-mobile",
//       "Enter valid email or 10-digit mobile number",
//       (value) => {
//         if (!value) return false;

//         const isEmail = Yup.string().email().isValidSync(value);
//         const isMobile = /^[0-9]{10}$/.test(value);

//         return isEmail || isMobile;
//       }
//     ),

//   password: Yup.string()
//     .min(6, "Password must be at least 6 characters")
//     .required("Password is required")
// });





// interface LoginFormValues {
//   identifier: string; // email OR mobile
//   password: string;
// }

// const initialValues: LoginFormValues = {
//   identifier: "",
//   password: ""
// };

// const Login = () => {
//   const navigate = useNavigate();

//   const handleSubmit = async (values: LoginFormValues) => {
//     try {
//       const  res = await loginUser(values);
//       const userRole = res.data.user.role;

//       // Later we will store JWT token here
//       alert("Login successful");

//      localStorage.setItem("role", userRole);

//        if (res.data.user.role === "admin") {
//   navigate("/admin/dashboard");
// } else {
//   navigate("/user/dashboard");
// } // redirect to home/dashboard
//     } catch (error: any) {
//       alert(error.response?.data?.message || "Login failed");
//     }
//   };

 

//   return (
//     <Formik
//       initialValues={initialValues}
//       validationSchema={loginSchema}
//       onSubmit={handleSubmit}
//     >
//       <Form className="body">
//         <h2 style={{ textAlign: "center" }}>Login</h2>

//         <Field
//           name="identifier"
//           placeholder="Email or Mobile Number"
//         />
//         <ErrorMessage name="identifier" component="div" className="error" />

//         <Field
//           name="password"
//           type="password"
//           placeholder="Password"
//         />
//         <ErrorMessage name="password" component="div" className="error" />

//         <button type="submit">Login</button>

//         <p style={{ textAlign: "center" }}>
//           Don't have an account? <Link to="/signup">Signup</Link>
//         </p>
//       </Form>
//     </Formik>
//   );
// };

// export default Login;


import { Formik, Form, Field, ErrorMessage } from "formik";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "./services/user.api";
import * as Yup from "yup";
import "./App.css"

// ---------------- VALIDATION ----------------
export const loginSchema = Yup.object({
  identifier: Yup.string()
    .required("Email or mobile number is required")
    .test(
      "email-or-mobile",
      "Enter valid email or 10-digit mobile number",
      (value) => {
        if (!value) return false;
        const isEmail = Yup.string().email().isValidSync(value);
        const isMobile = /^[0-9]{10}$/.test(value);
        return isEmail || isMobile;
      }
    ),

  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required")
});

// ---------------- TYPES ----------------
interface LoginFormValues {
  identifier: string;
  password: string;
}

const initialValues: LoginFormValues = {
  identifier: "",
  password: ""
};

const Login = () => {
  const navigate = useNavigate();

  const handleSubmit = async (values: LoginFormValues) => {
    try {
      const res = await loginUser(values);
      const role = res.data.user.role;

      localStorage.setItem("role", role);

      if (role === "admin") {
        navigate("/admin/dashboard");
      } else {
        navigate("/user/dashboard");
      }
    } catch (error: any) {
      alert(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="login-wrapper" style={{ background:" #1e1e2f"}}>
      <div className="login-card">
        <h2>Welcome Back </h2>
        <p className="subtitle">Login to your account</p>

        <Formik
          initialValues={initialValues}
          validationSchema={loginSchema}
          onSubmit={handleSubmit}
        >
          <Form className="login-form" style={{ marginLeft:'10px'}}>
            <div className="form-group">
              <Field
                name="identifier"
                placeholder="Email or Mobile Number"
              />
              <ErrorMessage name="identifier" component="div" className="error" />
            </div>

            <div className="form-group">
              <Field
                name="password"
                type="password"
                placeholder="Password"
              />
              <ErrorMessage name="password" component="div" className="error" />
            </div>

            <button type="submit" className="login-btn">
              Login
            </button>

            <p className="signup-text">
              Don’t have an account? <Link to="/signup">Signup</Link>
            </p>
          </Form>
        </Formik>
      </div>
    </div>
  );
};

export default Login;
