import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Login.css";
import NavbarArtisan from "../components/NavbarArtisan";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

const Connect: React.FC = () => {
  const [telephone, setTelephone] = useState("");
  const [motdepasse, setMotdepasse] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("http://localhost/san3a-backend/check_artisan.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ telephone, motdepasse }),
      });

      const data = await res.json();

      if (!res.ok || data.status !== "ok") {
        throw new Error(data.error || "Mot de passe incorrect");
      }

      navigate("/espace_artisan", { state: { artisan: data.artisan } });
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div>
      <NavbarArtisan />
      <div className="loginn">
        <div className="login-container">
          <form className="login-form" onSubmit={handleSubmit}>
            <h2>Connexion Artisan</h2>

            <PhoneInput
              country="tn"
              onlyCountries={["tn"]}
              countryCodeEditable={false}
              value={`216${telephone}`}
              onChange={(val) => {
                const clean = val.startsWith("216") ? val.slice(3) : val;
                setTelephone(clean);
              }}
              inputProps={{ required: true, name: "telephone" }}
              inputStyle={{ width: "100%", borderRadius: "10px", paddingLeft: "48px", height: "45px", fontSize: "16px" }}
            />

            <input type="password" placeholder="Mot de passe" value={motdepasse} onChange={(e) => setMotdepasse(e.target.value)} required />
            <button type="submit">Se connecter</button>
            {error && <p className="error-message">{error}</p>}
          </form>

          <p className="link-to-login">
            Pas encore de compte ?{" "}
            <span className="link" onClick={() => navigate("/login")}>Créer un compte</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Connect;
