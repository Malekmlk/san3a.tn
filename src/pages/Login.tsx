import React, { useState } from "react";
import "../Login.css";
import NavbarFormulaire from "../components/NavbarFormulaire";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

const Login: React.FC = () => {
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    specialite: "",
    localisation: "",
    telephone: "",
    motdepasse: "",
    image: "",
  });

  const [confirmPassword, setConfirmPassword] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [successData, setSuccessData] = useState<null | typeof formData>(null);
  const [showMsg, setShowMsg] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const resetForm = () => {
    setFormData({
      nom: "",
      prenom: "",
      specialite: "",
      localisation: "",
      telephone: "",
      motdepasse: "",
      image: "",
    });
    setSelectedFile(null);
    setConfirmPassword("");
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePhoneChange = (value: string) => {
    const cleaned = value.startsWith("216") ? value.slice(3) : value;
    setFormData((prev) => ({ ...prev, telephone: cleaned }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const uploadImage = async (): Promise<string> => {
    if (!selectedFile) return "";
    const data = new FormData();
    data.append("file", selectedFile);
    data.append("upload_preset", "san3a_unsigned");
    setUploading(true);

    const res = await fetch(
      "https://api.cloudinary.com/v1_1/duaqtihee/image/upload",
      { method: "POST", body: data }
    );

    const result = await res.json();
    setUploading(false);
    if (result.secure_url) return result.secure_url;
    else throw new Error("Erreur de téléversement de l'image");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!formData.telephone || formData.telephone.length !== 8) {
      setErrorMsg("Le numéro de téléphone est obligatoire et doit être valide");
      return;
    }

    if (formData.motdepasse !== confirmPassword) {
      setErrorMsg("Les mots de passe ne correspondent pas !");
      return;
    }

    try {
      let imageUrl = "";
      if (selectedFile) {
        imageUrl = await uploadImage();
      }

      const finalData = { ...formData, image: imageUrl };

      const res = await fetch("http://localhost/san3a-backend/save_artisan.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(finalData),
      });

      const result = await res.json();

      if (!res.ok || result.error) {
        if (result.error.includes("existe déjà")) {
          resetForm();
        }
        throw new Error(result.error || "Erreur lors de l'envoi");
      }

      setSuccessData(finalData);
      setShowMsg(true);
      resetForm();
      setTimeout(() => setShowMsg(false), 5000);
      setTimeout(() => setSuccessData(null), 5500);
    } catch (err: any) {
      setErrorMsg(err.message || "Erreur réseau");
    }
  };

  return (
    <div>
      <NavbarFormulaire />
      <div className="loginn">
        <div className="login-container">
          <form className="login-form" onSubmit={handleSubmit} noValidate>
            <h2>Artisans</h2>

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
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              required
            />
            <input
              type="text"
              name="specialite"
              placeholder="Spécialité"
              value={formData.specialite}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="localisation"
              placeholder="Localisation"
              value={formData.localisation}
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
                autoFocus: false,
                autoComplete: "tel",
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

            <button type="submit" disabled={uploading}>
              {uploading ? "Chargement..." : "Envoyer"}
            </button>

            {errorMsg && <p className="error-message">{errorMsg}</p>}
          </form>

          {successData && showMsg && (
            <div className="success-overlay">
              <div className="success-card">
                <h3>Artisan ajouté avec succès !</h3>
                <p>
                  <strong>Nom:</strong> {successData.nom}
                </p>
                <p>
                  <strong>Prénom:</strong> {successData.prenom}
                </p>
                <p>
                  <strong>Spécialité:</strong> {successData.specialite}
                </p>
                <p>
                  <strong>Localisation:</strong> {successData.localisation}
                </p>
                <p>
                  <strong>Téléphone:</strong> {successData.telephone}
                </p>
                {successData.image && (
                  <div className="artisan-image-container">
                    <img
                      src={successData.image}
                      alt="Photo-artisan"
                      className="artisan-image"
                    />
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
