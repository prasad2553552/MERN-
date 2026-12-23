import React from "react";

function AddressProof({ account, updateAccount }) {

  const handleFile = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const allowedTypes = [
      "application/pdf",
      "image/jpeg",
      "image/png"
    ];

    if (!allowedTypes.includes(file.type)) {
      alert("Only PDF, JPG and PNG files are allowed.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("File size must be below 5MB.");
      e.target.value = "";
      return;
    }

    updateAccount("addressProof", file.name);
  };

  return (
    <section className="form-section">

      <h2>📄 4. Address Proof</h2>

      <label>Upload Address Proof *</label>

      <input
        type="file"
        accept=".pdf,.jpg,.jpeg,.png"
        onChange={handleFile}
      />

      {account.addressProof && (
        <p className="success-message">
          ✓ {account.addressProof}
        </p>
      )}

    </section>
  );
}

export default AddressProof;