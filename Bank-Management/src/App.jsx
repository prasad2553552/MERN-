import React, { useState } from "react";
import "./App.css";

function App() {

  const [page, setPage] = useState(1);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    mobile: "",
    countryCode: "+91",
    gender: "",
    dob: "",

    country: "India",
    state: "",
    city: "",
    mandal: "",
    village: "",
    houseNumber: "",
    pincode: "",

    aadhaar: "",
    aadhaarImage: null,
    pan: "",
    panImage: null,
    voterId: "",
    voterImage: null,
    personPhoto: null,
    signature: null,

    accountHolder: "",
    accountType: "",
    deposit: "",
    cardType: "Visa"
  });

  const [errors, setErrors] = useState({});

  const countries = [
    { name: "India", code: "+91" },
    { name: "USA", code: "+1" },
    { name: "UK", code: "+44" },
    { name: "Canada", code: "+1" },
    { name: "Australia", code: "+61" }
  ];

  const handleChange = (e) => {

    const { name, value, files } = e.target;

    let newValue = files ? files[0] : value;

    if (name === "firstName" || name === "lastName") {
      newValue = value.replace(/[^a-zA-Z ]/g, "");
    }

    if (name === "mobile" || name === "pincode") {
      newValue = value.replace(/\D/g, "");
    }

    setFormData({
      ...formData,
      [name]: newValue
    });

    setErrors({
      ...errors,
      [name]: ""
    });
  };

  const validatePage = () => {

    let newErrors = {};

    if (page === 1) {

      if (!formData.firstName.trim())
        newErrors.firstName = "First name is required";

      if (!formData.lastName.trim())
        newErrors.lastName = "Last name is required";

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
        newErrors.email = "Enter valid email";

      if (!/^\d{10}$/.test(formData.mobile))
        newErrors.mobile = "Enter 10 digit mobile number";

      if (!formData.gender)
        newErrors.gender = "Select gender";

      if (!formData.dob)
        newErrors.dob = "Select date of birth";
    }

    if (page === 2) {

      ["country", "state", "city", "mandal", "village",
       "houseNumber", "pincode"].forEach((field) => {
        if (!String(formData[field]).trim()) {
          newErrors[field] = "This field is required";
        }
      });

      if (!/^\d{5,6}$/.test(formData.pincode)) {
        newErrors.pincode = "Enter valid PIN code";
      }
    }

    if (page === 3) {

      ["aadhaar", "aadhaarImage", "pan", "panImage",
       "voterId", "voterImage", "personPhoto", "signature"].forEach((field) => {
        if (!formData[field]) {
          newErrors[field] = "This field is required";
        }
      });

      if (formData.aadhaar && !/^\d{12}$/.test(formData.aadhaar)) {
        newErrors.aadhaar = "Enter valid 12 digit demo number";
      }

      if (formData.pan &&
        !/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(formData.pan.toUpperCase())) {
        newErrors.pan = "Enter valid PAN format";
      }
    }

    if (page === 4) {

      if (!formData.accountHolder.trim())
        newErrors.accountHolder = "Account holder name required";

      if (!formData.accountType)
        newErrors.accountType = "Select account type";

      if (!formData.deposit || Number(formData.deposit) <= 0)
        newErrors.deposit = "Enter valid deposit amount";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const nextPage = () => {
    if (validatePage()) {
      setPage(page + 1);
    }
  };

  const previousPage = () => {
    setPage(page - 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validatePage()) return;

    alert("Bank Application Submitted Successfully!");

    console.log("Application Details:", formData);
  };

  const renderError = (field) => {
    return errors[field] &&
      <small className="error">{errors[field]}</small>;
  };

  return (

    <div className="form-wrapper">

      <div className="form-header">

        <h1>🏦 Bank Account Opening</h1>

        <p>Complete your application in 4 simple steps</p>

      </div>

      {/* Progress */}

      <div className="progress-container">

        {[1, 2, 3, 4].map((step) => (

          <div
            key={step}
            className={`progress-step ${page >= step ? "active" : ""}`}
          >
            <span>{step}</span>

            <p>
              {step === 1 ? "Personal" :
               step === 2 ? "Address" :
               step === 3 ? "Documents" : "Bank Details"}
            </p>

          </div>

        ))}

      </div>

      <form onSubmit={handleSubmit}>

        {/* PAGE 1 */}

        {page === 1 && (

          <section>

            <h2>01. Personal Details</h2>

            <div className="form-grid">

              <div>
                <label>First Name *</label>

                <input
                  name="firstName"
                  placeholder="Enter first name"
                  value={formData.firstName}
                  onChange={handleChange}
                />

                {renderError("firstName")}
              </div>

              <div>
                <label>Last Name *</label>

                <input
                  name="lastName"
                  placeholder="Enter last name"
                  value={formData.lastName}
                  onChange={handleChange}
                />

                {renderError("lastName")}
              </div>

              <div>
                <label>Email Address *</label>

                <input
                  type="email"
                  name="email"
                  placeholder="example@gmail.com"
                  value={formData.email}
                  onChange={handleChange}
                />

                {renderError("email")}
              </div>

              <div>
                <label>Mobile Number *</label>

                <div className="phone-field">

                  <select
                    name="countryCode"
                    value={formData.countryCode}
                    onChange={handleChange}
                  >
                    {countries.map((country) => (
                      <option key={country.name} value={country.code}>
                        {country.name} ({country.code})
                      </option>
                    ))}
                  </select>

                  <input
                    name="mobile"
                    placeholder="Mobile number"
                    maxLength="10"
                    value={formData.mobile}
                    onChange={handleChange}
                  />

                </div>

                {renderError("mobile")}
              </div>

              <div>
                <label>Gender *</label>

                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                >
                  <option value="">Select Gender</option>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>

                {renderError("gender")}
              </div>

              <div>
                <label>Date of Birth *</label>

                <input
                  type="date"
                  name="dob"
                  max={new Date().toISOString().split("T")[0]}
                  value={formData.dob}
                  onChange={handleChange}
                />

                {renderError("dob")}
              </div>

            </div>

          </section>

        )}

        {/* PAGE 2 */}

        {page === 2 && (

          <section>

            <h2>02. Address Details</h2>

            <div className="form-grid">

              {[
                ["country", "Country"],
                ["state", "State"],
                ["city", "City"],
                ["mandal", "Mandal"],
                ["village", "Village"],
                ["houseNumber", "House Number"],
                ["pincode", "PIN Code"]
              ].map(([name, label]) => (

                <div key={name}>

                  <label>{label} *</label>

                  {name === "country" ? (

                    <select
                      name="country"
                      value={formData.country}
                      onChange={handleChange}
                    >
                      {countries.map((c) => (
                        <option key={c.name}>{c.name}</option>
                      ))}
                    </select>

                  ) : (

                    <input
                      name={name}
                      placeholder={`Enter ${label}`}
                      value={formData[name]}
                      onChange={handleChange}
                    />

                  )}

                  {renderError(name)}

                </div>

              ))}

            </div>

          </section>

        )}

        {/* PAGE 3 */}

        {page === 3 && (

          <section>

            <h2>03. Document Details</h2>

            <div className="form-grid">

              <div>
                <label>Aadhaar Number (Demo) *</label>

                <input
                  name="aadhaar"
                  maxLength="12"
                  placeholder="12 digit demo number"
                  value={formData.aadhaar}
                  onChange={handleChange}
                />

                {renderError("aadhaar")}
              </div>

              <div>
                <label>Aadhaar Image *</label>

                <input
                  type="file"
                  name="aadhaarImage"
                  accept="image/*,.pdf"
                  onChange={handleChange}
                />

                {renderError("aadhaarImage")}
              </div>

              <div>
                <label>PAN Number (Demo) *</label>

                <input
                  name="pan"
                  maxLength="10"
                  placeholder="ABCDE1234F"
                  value={formData.pan}
                  onChange={handleChange}
                />

                {renderError("pan")}
              </div>

              <div>
                <label>PAN Image *</label>

                <input
                  type="file"
                  name="panImage"
                  accept="image/*,.pdf"
                  onChange={handleChange}
                />

                {renderError("panImage")}
              </div>

              <div>
                <label>Voter ID Number (Demo) *</label>

                <input
                  name="voterId"
                  placeholder="Enter Voter ID"
                  value={formData.voterId}
                  onChange={handleChange}
                />

                {renderError("voterId")}
              </div>

              <div>
                <label>Voter ID Image *</label>

                <input
                  type="file"
                  name="voterImage"
                  accept="image/*,.pdf"
                  onChange={handleChange}
                />

                {renderError("voterImage")}
              </div>

              <div>
                <label>Person Photo *</label>

                <input
                  type="file"
                  name="personPhoto"
                  accept="image/*"
                  onChange={handleChange}
                />

                {renderError("personPhoto")}
              </div>

              <div>
                <label>Signature Image *</label>

                <input
                  type="file"
                  name="signature"
                  accept="image/*"
                  onChange={handleChange}
                />

                {renderError("signature")}
              </div>

            </div>

          </section>

        )}

        {/* PAGE 4 */}

        {page === 4 && (

          <section>

            <h2>04. Bank Details</h2>

            <div className="form-grid">

              <div>
                <label>Account Holder Name *</label>

                <input
                  name="accountHolder"
                  placeholder="Account holder name"
                  value={formData.accountHolder}
                  onChange={handleChange}
                />

                {renderError("accountHolder")}
              </div>

              <div>
                <label>Account Type *</label>

                <select
                  name="accountType"
                  value={formData.accountType}
                  onChange={handleChange}
                >
                  <option value="">Select Account Type</option>
                  <option>Savings Account</option>
                  <option>Current Account</option>
                </select>

                {renderError("accountType")}
              </div>

              <div>
                <label>Initial Deposit Amount *</label>

                <input
                  type="number"
                  min="1"
                  name="deposit"
                  placeholder="Enter amount"
                  value={formData.deposit}
                  onChange={handleChange}
                />

                {renderError("deposit")}
              </div>

              <div>
                <label>Bank Card Type</label>

                <select
                  name="cardType"
                  value={formData.cardType}
                  onChange={handleChange}
                >
                  <option>Visa</option>
                  <option>Mastercard</option>
                </select>
              </div>

            </div>

            <div className="review-box">

              <h3>Application Review</h3>

              <p>Name: {formData.firstName} {formData.lastName}</p>
              <p>Email: {formData.email}</p>
              <p>Mobile: {formData.countryCode} {formData.mobile}</p>
              <p>Country: {formData.country}</p>
              <p>Account: {formData.accountType}</p>
              <p>Deposit: ₹{formData.deposit}</p>

            </div>

          </section>

        )}

        {/* BUTTONS */}

        <div className="button-group">

          {page > 1 && (

            <button
              type="button"
              className="back-btn"
              onClick={previousPage}
            >
              ← Previous
            </button>

          )}

          {page < 4 ? (

            <button
              type="button"
              className="next-btn"
              onClick={nextPage}
            >
              Next →
            </button>

          ) : (

            <button
              type="submit"
              className="submit-btn"
            >
              Submit Application
            </button>

          )}

        </div>

      </form>

    </div>
  );
}

export default App;