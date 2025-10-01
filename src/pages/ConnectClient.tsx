import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Login.css";
import NavbarArtisan from "../components/NavbarArtisan";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

const ConnectClient: React.FC = () => {
  const [telephone, setTelephone] = useState("");
  const [motdepasse, setMotdepasse] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("http://localhost/san3a-backend/check_client.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ telephone, motdepasse }),
      });

      const data = await res.json();

      if (data.status === "ok") {
        localStorage.setItem("client", JSON.stringify(data.client));
        navigate("/espace_client", { state: { client: data.client } });
      } else {
        setError(data.error || "Erreur lors de la connexion");
      }
    } catch (err: any) {
      setError("Erreur de connexion au serveur");
    }
  };

  return (
    <div>
      <NavbarArtisan />
      <div className="loginn">
        <div className="login-container">
          <form className="login-form" onSubmit={handleSubmit}>
            <h2>Connexion Client</h2>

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
              inputStyle={{
                width: "100%",
                borderRadius: "10px",
                paddingLeft: "48px",
                height: "45px",
                fontSize: "16px",
              }}
            />

            <input
              type="password"
              placeholder="Mot de passe"
              value={motdepasse}
              onChange={(e) => setMotdepasse(e.target.value)}
              required
            />
            <button type="submit">Se connecter</button>
            {error && <p className="error-message">{error}</p>}
          </form>

          <p className="link-to-login">
            Pas encore de compte ?{" "}
            <span className="link" onClick={() => navigate("/clientregister")}>
              Créer un compte
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ConnectClient;
