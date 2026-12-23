import React from "react";

function PersonalDetails({ account, updateAccount }) {

  const handleName = (e) => {
    const value = e.target.value;

    updateAccount("name", value);
  };

  const nameError =
    account.name && !/^[a-zA-Z ]+$/.test(account.name);

  return (
    <section className="form-section">

      <h2>👤 1. Personal Details</h2>

      <div className="input-grid">

        <div>
          <label>Account Holder Name *</label>

          <input
            type="text"
            placeholder="Enter your name"
            value={account.name}
            onChange={handleName}
          />

          {nameError && (
            <small className="error">
              Name should contain letters only.
            </small>
          )}
        </div>

        <div>
          <label>Date of Birth *</label>

          <input
            type="date"
            value={account.dob}
            max={new Date().toISOString().split("T")[0]}
            onChange={(e) =>
              updateAccount("dob", e.target.value)
            }
          />
        </div>

        <div>
          <label>Gender *</label>

          <select
            value={account.gender}
            onChange={(e) =>
              updateAccount("gender", e.target.value)
            }
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>

      </div>

    </section>
  );
}

export default PersonalDetails;