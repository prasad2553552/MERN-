import React from "react";

function ContactDetails({ account, updateAccount }) {

  const countries = [
    { name: "India", code: "+91", flag: "🇮🇳", length: 10 },
    { name: "USA", code: "+1", flag: "🇺🇸", length: 10 },
    { name: "UK", code: "+44", flag: "🇬🇧", length: 10 },
    { name: "Canada", code: "+1", flag: "🇨🇦", length: 10 },
    { name: "Australia", code: "+61", flag: "🇦🇺", length: 9 }
  ];

  const selectedCountry = countries.find(
    (country) => country.code === account.country &&
    country.name === account.countryName
  );

  const country = selectedCountry || countries[0];

  const emailError =
    account.email &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(account.email);

  const mobileError =
    account.mobile &&
    account.mobile.length !== country.length;

  return (
    <section className="form-section">

      <h2>📞 2. Contact Details</h2>

      <div className="input-grid">

        <div>
          <label>Email Address *</label>

          <input
            type="email"
            placeholder="example@gmail.com"
            value={account.email}
            onChange={(e) =>
              updateAccount("email", e.target.value)
            }
          />

          {emailError && (
            <small className="error">
              Enter a valid email address.
            </small>
          )}
        </div>

        <div>
          <label>Mobile Number *</label>

          <div className="phone-input">

            <select
              value={account.countryName || "India"}
              onChange={(e) => {
                const selected = countries.find(
                  (c) => c.name === e.target.value
                );

                updateAccount("country", selected.code);
                updateAccount("countryName", selected.name);
                updateAccount("mobile", "");
              }}
            >
              {countries.map((c) => (
                <option key={c.name} value={c.name}>
                  {c.flag} {c.name} {c.code}
                </option>
              ))}
            </select>

            <span>{account.country || "+91"}</span>

            <input
              type="tel"
              placeholder="Mobile Number"
              value={account.mobile}
              maxLength={country.length}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, "");
                updateAccount("mobile", value);
              }}
            />

          </div>

          {mobileError && (
            <small className="error">
              Enter {country.length} digits.
            </small>
          )}

        </div>

      </div>

    </section>
  );
}

export default ContactDetails;