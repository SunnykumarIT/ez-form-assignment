import React, { useState } from "react";
import axios from "axios";
import "../App.css";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("");

    if (!formData.name || !formData.email || !formData.phone || !formData.message) {
      setStatus("⚠️ All fields are required.");
      return;
    }

    if (!validateEmail(formData.email)) {
      setStatus("❌ Please enter a valid email address.");
      return;
    }

    try {
      setLoading(true);
      const response = await axios.post(
        "https://vernanbackend.ezlab.in/api/contact-us/",
        formData,
        { headers: { "Content-Type": "application/json" } }
      );

      if (response.status === 200 || response.status === 201) {
        setStatus("✅ Form Submitted");
        setFormData({ name: "", email: "", phone: "", message: "" });
      } else {
        setStatus("❌ Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error(error);
      setStatus("❌ Network or Server Error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-wrapper">
      <form className="contact-form" onSubmit={handleSubmit}>
        <h2>Contact Us</h2>

        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          value={formData.name}
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
        />
        <input
          type="text"
          name="phone"
          placeholder="Enter your phone number"
          value={formData.phone}
          onChange={handleChange}
        />
        <textarea
          name="message"
          placeholder="Enter your message"
          value={formData.message}
          onChange={handleChange}
        />

        <button type="submit" disabled={loading}>
          {loading ? "Submitting..." : "Submit"}
        </button>

        <p className="status-text">{status}</p>
      </form>
    </div>
  );
};

export default ContactForm;
