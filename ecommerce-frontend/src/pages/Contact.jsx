
import { useState } from "react";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [success, setSuccess] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.message.trim().length < 10) {
      alert("Message must contain at least 10 characters.");
      return;
    }

    // Frontend validation demonstration.
    // Connect this to a backend contact endpoint when available.
    setSuccess("Your message has been validated successfully!");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="container py-5">
      <div className="card shadow p-4 mx-auto" style={{ maxWidth: "600px" }}>
        <h2 className="mb-4 text-center">Contact Us</h2>

        {success && <div className="alert alert-success">{success}</div>}

        <form onSubmit={handleSubmit}>
          <input
            className="form-control mb-3"
            placeholder="Your Name"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <input
            type="email"
            className="form-control mb-3"
            placeholder="Your Email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <textarea
            className="form-control mb-3"
            placeholder="Your Message"
            rows="5"
            required
            minLength="10"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
          />

          <button className="btn btn-primary w-100">
            Submit Message
          </button>
        </form>
      </div>
    </div>
  );
}

export default Contact;
