import React, { useState } from "react";
import "../Login.css";
import NavbarClient from "../components/NavbarClient";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

const ClientRegister: React.FC = () => {
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    telephone: "",
    motdepasse: "",
  });

  const [confirmPassword, setConfirmPassword] = useState("");
  const [showMsg, setShowMsg] = useState(false);
  const [successData, setSuccessData] = useState<typeof formData | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  const resetForm = () => {
    setFormData({
      nom: "",
      prenom: "",
      telephone: "",
      motdepasse: "",
    });
    setConfirmPassword("");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePhoneChange = (value: string) => {
    const cleaned = value.startsWith("216") ? value.slice(3) : value;
    setFormData((prev) => ({ ...prev, telephone: cleaned }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!formData.telephone || formData.telephone.length !== 8) {
      setErrorMsg("Le numéro de téléphone est invalide");
      return;
    }

    if (formData.motdepasse !== confirmPassword) {
      setErrorMsg("Les mots de passe ne correspondent pas !");
      return;
    }

    try {
      const res = await fetch("http://localhost/san3a-backend/save_client.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await res.json();

      if (!res.ok || result.error) {
        throw new Error(result.error || "Erreur lors de l'inscription");
      }

      setSuccessData(formData);
      setShowMsg(true);
      resetForm();

      setTimeout(() => setShowMsg(false), 5000);
      setTimeout(() => setSuccessData(null), 5500);
    } catch (err: any) {
      setErrorMsg(err.message || "Erreur de connexion");
    }
  };

  return (
    <div>
      <NavbarClient />
      <div className="loginn">
        <div className="login-container">
          <form className="login-form" onSubmit={handleSubmit}>
            <h2>Client</h2>

            <input
              type="text"
              name="nom"
              placeholder="Nom"
              value={formData.nom}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="prenom"
              placeholder="Prénom"
              value={formData.prenom}
              onChange={handleChange}
              required
            />

            <PhoneInput
              country="tn"
              onlyCountries={["tn"]}
              countryCodeEditable={false}
              value={`216${formData.telephone}`}
              onChange={handlePhoneChange}
              inputProps={{
                required: true,
                name: "telephone",
              }}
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
              name="motdepasse"
              placeholder="Mot de passe"
              value={formData.motdepasse}
              onChange={handleChange}
              required
            />
            <input
              type="password"
              placeholder="Confirmer le mot de passe"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />

            <button type="submit">S'inscrire</button>
            {errorMsg && <p className="error-message">{errorMsg}</p>}
          </form>

          {successData && showMsg && (
            <div className="success-overlay">
              <div className="success-card">
                <h3>Client inscrit avec succès !</h3>
                <p>
                  <strong>Nom:</strong> {successData.nom}
                </p>
                <p>
                  <strong>Prénom:</strong> {successData.prenom}
                </p>
                <p>
                  <strong>Téléphone:</strong> {successData.telephone}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ClientRegister;