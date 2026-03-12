import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { Link, useNavigate } from "react-router-dom";
import { signupUser } from "./services/user.api";
import "./App.css";

// ---------------- VALIDATION SCHEMA ----------------
const signupSchema = Yup.object({
  name: Yup.string()
    .min(3, "Name must be at least 3 characters")
    .required("Name is required"),

  number: Yup.string()
    .matches(/^[0-9]{10}$/, "Number must be 10 digits")
    .required("Number is required"),

  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),

  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),

  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords must match")
    .required("Confirm Password is required"),
});

// ---------------- TYPES ----------------
interface SignupFormValues {
  name: string;
  number: string;
  email: string;
  password: string;
  confirmPassword: string;
  role: string;
}

// ---------------- INITIAL VALUES ----------------
const initialValues: SignupFormValues = {
  name: "",
  number: "",
  email: "",
  password: "",
  confirmPassword: "",
  role: "member",
};

const Signup = () => {
  const navigate = useNavigate();

  const handleSubmit = async (values: SignupFormValues) => {
    const isConfirmed = window.confirm(
      "Are you sure you want to create this account?",
    );

    if (!isConfirmed) {
      return;
    }

    try {
      // remove confirmPassword before sending to backend
      const { confirmPassword, ...payload } = values;

      await signupUser(payload);

      alert("Signup successful");
      navigate("/");
    } catch (error: any) {
      alert(error.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div>
      
      <div className="signup-container">
      <Formik
        initialValues={initialValues}
        validationSchema={signupSchema}
        onSubmit={handleSubmit}
      >
        <Form className="signup-form">
          <h2>Signup / Register</h2>

          <Field name="name" placeholder="Name" />
          <ErrorMessage name="name" component="div" className="error" />

          <Field name="number" placeholder="Mobile Number" />
          <ErrorMessage name="number" component="div" className="error" />

          <Field name="email" type="email" placeholder="Email" />
          <ErrorMessage name="email" component="div" className="error" />

          <Field name="password" type="password" placeholder="Password" />
          <ErrorMessage name="password" component="div" className="error" />

          <Field
            name="confirmPassword"
            type="password"
            placeholder="Confirm Password"
          />
          <ErrorMessage
            name="confirmPassword"
            component="div"
            className="error"
          />

          <button type="submit">Signup</button>

          <div className="divider">───────── OR ─────────</div>

          <p style={{textAlign:"center"}}>
            Have an account? <Link to="/">Login</Link>
          </p>
        </Form>
      </Formik>
    </div>
      
    </div>
  );
};

export default Signup;
