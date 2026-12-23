import React from "react";

function AccountDetails({ account, updateAccount }) {

  return (
    <section className="form-section">

      <h2>💳 3. Account Details</h2>

      <label>Account Type *</label>

      <select
        value={account.accountType}
        onChange={(e) =>
          updateAccount("accountType", e.target.value)
        }
      >
        <option value="">Select Account Type</option>
        <option value="Savings Account">Savings Account</option>
        <option value="Current Account">Current Account</option>
      </select>

      <label>Initial Deposit Amount *</label>

      <input
        type="number"
        placeholder="Enter Deposit Amount"
        min="1"
        value={account.deposit}
        onChange={(e) =>
          updateAccount("deposit", e.target.value)
        }
      />

    </section>
  );
}

export default AccountDetails;