import React, { useState } from "react";
import "../styles/form.css";

function UserForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    address: "",
    city: "",
    state: "",
    country: "",
    zipCode: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const validateForm = () => {
    let newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (formData.phone.length !== 10) {
      newErrors.phone = "Phone number must be 10 digits";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Minimum 6 characters";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Confirm password required";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    if (!formData.address.trim()) {
      newErrors.address = "Address is required";
    }

    if (!formData.city.trim()) {
      newErrors.city = "City is required";
    }

    if (!formData.state.trim()) {
      newErrors.state = "State is required";
    }

    if (!formData.country.trim()) {
      newErrors.country = "Country is required";
    }

    if (!formData.zipCode.trim()) {
      newErrors.zipCode = "Zip code is required";
    } else if (formData.zipCode.length < 5) {
      newErrors.zipCode = "Minimum 5 digits";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length === 0) {
      alert("Form submitted successfully");
      setErrors({});
    } else {
      setErrors(validationErrors);
    }
  };

  return (
    <div className="form-container">
      <h2>User Registration Form</h2>

      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" onChange={handleChange} />
        <span>{errors.name}</span>

        <input name="email" placeholder="Email" onChange={handleChange} />
        <span>{errors.email}</span>

        <input name="phone" placeholder="Phone Number" onChange={handleChange} />
        <span>{errors.phone}</span>

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
        />
        <span>{errors.password}</span>

        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          onChange={handleChange}
        />
        <span>{errors.confirmPassword}</span>

        <input name="address" placeholder="Address" onChange={handleChange} />
        <span>{errors.address}</span>

        <input name="city" placeholder="City" onChange={handleChange} />
        <span>{errors.city}</span>

        <input name="state" placeholder="State" onChange={handleChange} />
        <span>{errors.state}</span>

        <input name="country" placeholder="Country" onChange={handleChange} />
        <span>{errors.country}</span>

        <input name="zipCode" placeholder="Zip Code" onChange={handleChange} />
        <span>{errors.zipCode}</span>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default UserForm;