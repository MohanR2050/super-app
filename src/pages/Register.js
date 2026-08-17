import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    terms: false,
  });

  const [errors, setErrors] = useState({});

  function handleChange(event) {
    const { name, value, type, checked } = event.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    const newErrors = {};

    // Name validation
    if (formData.name.trim() === "") {
      newErrors.name = "Name is required";
    }

    // Username validation
    if (formData.username.trim() === "") {
      newErrors.username = "Username is required";
    }

    // Email validation
    if (formData.email.trim() === "") {
      newErrors.email = "Email is required";
    } else if (!formData.email.includes("@")) {
      newErrors.email = "Enter a valid email";
    }

    // Password validation
    if (formData.password === "") {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password =
        "Password must contain at least 6 characters";
    }

    // Confirm password validation
    if (formData.confirmPassword === "") {
      newErrors.confirmPassword =
        "Please confirm your password";
    } else if (
      formData.password !== formData.confirmPassword
    ) {
      newErrors.confirmPassword =
        "Passwords do not match";
    }

    // Terms validation
    if (!formData.terms) {
      newErrors.terms =
        "Please accept the Terms and Conditions";
    }

    setErrors(newErrors);

    // Stop if there are errors
    if (Object.keys(newErrors).length > 0) {
      return;
    }

    // Save registration data in Local Storage
    const userData = {
      name: formData.name,
      username: formData.username,
      email: formData.email,
    };

    localStorage.setItem(
      "user",
      JSON.stringify(userData)
    );

    // Registration success message
    alert("Registration successful!");

    // Go to Category page
    navigate("/category");
  }

  return (
    <div className="register-page">

      <div className="register-left">
        <div className="left-content">
          <h1>Discover new things on Superapp</h1>

          <p>
            Entertainment, news, weather and much more.
          </p>
        </div>
      </div>

      <div className="register-right">

        <h1 className="logo">Super app</h1>

        <h2>Create your account</h2>

        <p className="subtitle">
          Register to continue
        </p>

        <form onSubmit={handleSubmit}>

          {/* NAME */}
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
          />

          {errors.name && (
            <span className="error">
              {errors.name}
            </span>
          )}

          {/* USERNAME */}
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={formData.username}
            onChange={handleChange}
          />

          {errors.username && (
            <span className="error">
              {errors.username}
            </span>
          )}

          {/* EMAIL */}
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
          />

          {errors.email && (
            <span className="error">
              {errors.email}
            </span>
          )}

          {/* PASSWORD */}
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
          />

          {errors.password && (
            <span className="error">
              {errors.password}
            </span>
          )}

          {/* CONFIRM PASSWORD */}
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
          />

          {errors.confirmPassword && (
            <span className="error">
              {errors.confirmPassword}
            </span>
          )}

          {/* TERMS AND CONDITIONS */}
          <label className="terms">

            <input
              type="checkbox"
              name="terms"
              checked={formData.terms}
              onChange={handleChange}
            />

            <span>
              I agree to the Terms and Conditions
            </span>

          </label>

          {errors.terms && (
            <span className="error">
              {errors.terms}
            </span>
          )}

          {/* REGISTER BUTTON */}
          <button type="submit">
            Register
          </button>

        </form>

      </div>

    </div>
  );
}

export default Register;