import React, { useState, useRef } from "react";

function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    username: "",
    email: "",
    phone: "",
    dob: "",
  });
  const modalRef = useRef(null);

  // Close on click outside
  React.useEffect(() => {
    function handleClickOutside(event) {
      if (modalOpen && modalRef.current && !modalRef.current.contains(event.target)) {
        setModalOpen(false);
        setForm({ username: "", email: "", phone: "", dob: "" });
      }
    }
    if (modalOpen)
      document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [modalOpen]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Custom validation for phone and dob
  const handleSubmit = (e) => {
    e.preventDefault();

    // Use browser validation for required and email
    // Phone number validation
    if (!/^\d{10}$/.test(form.phone)) {
      alert("Invalid phone number. Please enter a 10-digit phone number.");
      return;
    }

    // Date of Birth validation
    const today = new Date();
    const dobDate = new Date(form.dob);
    dobDate.setHours(0,0,0,0);
    today.setHours(0,0,0,0);
    if (dobDate > today) {
      alert("Invalid date of birth. Date of birth cannot be in the future.");
      return;
    }

    // Success: close modal and reset
    setModalOpen(false);
    setForm({ username: "", email: "", phone: "", dob: "" });
  };

  return (
    <div className="app" style={{ minHeight: "100vh", background: modalOpen ? "#8888" : "#fff" }}>
      <h1 style={{ textAlign: "center", fontSize: "2.5rem", fontWeight: "bold" }}>
        User Details Modal
      </h1>
      {!modalOpen && (
        <div style={{ display: "flex", justifyContent: "center" }}>
          <button
            onClick={() => setModalOpen(true)}
            style={{
              padding: "16px 40px",
              fontSize: "1.2rem",
              background: "#178afc",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Open Form
          </button>
        </div>
      )}

      {modalOpen && (
        <div className="modal" style={{
          position: "fixed",
          top: 0, left: 0, width: "100vw", height: "100vh",
          background: "rgba(57,57,57,0.46)",
          display: "flex", alignItems: "center", justifyContent: "center",
          zIndex: 1000
        }}>
          <div className="modal-content" ref={modalRef} style={{
            background: "#fff",
            borderRadius: "12px",
            padding: "38px 32px 32px",
            boxShadow: "0 0 8px rgb(0 0 0 / 18%)",
            minWidth: "350px", maxWidth: "370px"
          }}>
            <h2 style={{ textAlign: "center", marginBottom: "28px" }}>Fill Details</h2>
            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: "18px" }}>
                <label htmlFor="username">Username:</label>
                <input
                  type="text"
                  id="username"
                  name="username"
                  value={form.username}
                  onChange={handleChange}
                  required
                  style={{
                    width: "100%", padding: "8px",
                    marginTop: "8px", fontSize: "1rem"
                  }}
                />
              </div>
              <div style={{ marginBottom: "18px" }}>
                <label htmlFor="email">Email Address:</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  style={{
                    width: "100%", padding: "8px",
                    marginTop: "8px", fontSize: "1rem"
                  }}
                />
              </div>
              <div style={{ marginBottom: "18px" }}>
                <label htmlFor="phone">Phone Number:</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  required
                  style={{
                    width: "100%", padding: "8px",
                    marginTop: "8px", fontSize: "1rem"
                  }}
                />
              </div>
              <div style={{ marginBottom: "22px" }}>
                <label htmlFor="dob">Date of Birth:</label>
                <input
                  type="date"
                  id="dob"
                  name="dob"
                  value={form.dob}
                  onChange={handleChange}
                  required
                  style={{
                    width: "100%", padding: "8px",
                    marginTop: "8px", fontSize: "1rem"
                  }}
                  placeholder="dd-mm-yyyy"
                />
              </div>
              <button
                type="submit"
                className="submit-button"
                style={{
                  width: "100%", padding: "12px 0",
                  fontSize: "1.15rem", background: "#178afc",
                  color: "#fff", border: "none", borderRadius: "6px",
                  marginTop: "12px", cursor: "pointer"
                }}
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
