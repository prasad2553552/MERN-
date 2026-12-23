import React from "react";

function BankCardDetails({ account, updateAccount }) {

  return (
    <section className="card-section">

      <h2>Bank Card Details (Demo)</h2>

      <div className="bank-card">

        <h3>🏦 Global Bank</h3>

        <div className="chip">▦</div>

        <h2>**** **** **** 1234</h2>

        <div className="card-bottom">
          <span>
            {account.name || "CARD HOLDER"}
          </span>

          <strong>
            {account.cardType === "Visa" ? "VISA" : "MASTER"}
          </strong>
        </div>

      </div>

      <label>Card Type</label>

      <select
        value={account.cardType}
        onChange={(e) =>
          account.updateAccount?.("cardType", e.target.value)
        }
      >
        <option value="Visa">Visa</option>
        <option value="Mastercard">Mastercard</option>
      </select>

      <p>Card Holder: {account.name || "Not entered"}</p>

    </section>
  );
}

export default BankCardDetails;