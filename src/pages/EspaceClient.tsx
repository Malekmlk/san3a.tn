import React, { useEffect, useState } from "react";
import NavbarArtisan from "../components/NavbarArtisan";
import "../EspaceClient.css";

interface Artisan {
  id: number;
  nom: string;
  prenom: string;
  specialite: string;
  localisation: string;
  telephone: string;
  image?: string;
}

interface Message {
  id: number;
  message: string;
  date_envoi: string;
  nom: string;          
  prenom: string;        
  telephone_artisan: string;
}

const EspaceClient: React.FC = () => {
  const [artisans, setArtisans] = useState<Artisan[]>([]);
  const [filteredArtisans, setFilteredArtisans] = useState<Artisan[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSpecialite, setSelectedSpecialite] = useState("");
  const [selectedLocalisation, setSelectedLocalisation] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [selectedArtisan, setSelectedArtisan] = useState<Artisan | null>(null);
  const [message, setMessage] = useState("");
  const [confirmationVisible, setConfirmationVisible] = useState(false);
  const [formError, setFormError] = useState("");
  const [senderName, setSenderName] = useState("");
  const [senderContact, setSenderContact] = useState("");

  const [messages, setMessages] = useState<Message[]>([]);
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);

  useEffect(() => {
    // جلب artisans
    fetch("http://localhost/san3a-backend/get_artisans.php")
      .then((res) => res.json())
      .then((data) => {
        setArtisans(data);
        setFilteredArtisans(data);
      })
      .catch((err) => console.error("Erreur:", err));
  }, []);

  useEffect(() => {

    const storedClient = localStorage.getItem("client");
    if (storedClient) {
      const parsedClient = JSON.parse(storedClient);
      setSenderName(`${parsedClient.nom} ${parsedClient.prenom}`);
      setSenderContact(parsedClient.telephone);


      fetch(`http://localhost/san3a-backend/get_messages_client.php?telephone_client=${parsedClient.telephone}`)
        .then((res) => res.json())
        .then((data) => setMessages(data))
        .catch(() => setMessages([]));
    }
  }, []);

  useEffect(() => {
    let filtered = artisans;
    if (searchTerm) {
      filtered = filtered.filter((artisan) =>
        artisan.nom.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (selectedSpecialite) {
      filtered = filtered.filter((a) => a.specialite === selectedSpecialite);
    }
    if (selectedLocalisation) {
      filtered = filtered.filter((a) => a.localisation === selectedLocalisation);
    }
    setFilteredArtisans(filtered);
  }, [searchTerm, selectedSpecialite, selectedLocalisation, artisans]);

  const specialites = Array.from(new Set(artisans.map((a) => a.specialite)));
  const localisations = Array.from(new Set(artisans.map((a) => a.localisation)));

  const ouvrirModal = (artisan: Artisan) => {
    setSelectedArtisan(artisan);
    setMessage("");
    setFormError("");
    setShowModal(true);
  };

  const fermerModal = () => {
    setShowModal(false);
    setSelectedArtisan(null);
    setMessage("");
    setFormError("");
  };

  const envoyerMessage = () => {
    if (!selectedArtisan || message.trim() === "") {
      setFormError("Veuillez écrire votre message.");
      return;
    }
    if (senderName.trim() === "" || senderContact.trim() === "") {
      setFormError("Informations client manquantes.");
      return;
    }

    fetch("http://localhost/san3a-backend/envoyer_message.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        telephone_artisan: selectedArtisan.telephone,
        nom_client: senderName,
        contact_client: senderContact,
        message: message,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setShowModal(false);
          setConfirmationVisible(true);
          
          if (senderContact) {
            fetch(`http://localhost/san3a-backend/get_messages_client.php?telephone_client=${senderContact}`)
              .then((res) => res.json())
              .then((data) => setMessages(data))
              .catch(() => setMessages([]));
          }
        } else {
          setFormError("Erreur lors de l'envoi !");
        }
      })
      .catch(() => setFormError("Erreur de connexion au serveur."));
  };

  return (
    <div>
      <NavbarArtisan />
      <div className="espace-client" style={{ display: "flex" }}>
        <div style={{ flex: 2, marginRight: 20 }}>
          <h2 className="title">Liste des Artisans</h2>
          <div className="filters">
            <input
              type="text"
              placeholder="Chercher par nom..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <select value={selectedSpecialite} onChange={(e) => setSelectedSpecialite(e.target.value)}>
              <option value="">Toutes les spécialités</option>
              {specialites.map((spec, idx) => (
                <option key={idx} value={spec}>{spec}</option>
              ))}
            </select>
            <select value={selectedLocalisation} onChange={(e) => setSelectedLocalisation(e.target.value)}>
              <option value="">Tous les lieux</option>
              {localisations.map((loc, idx) => (
                <option key={idx} value={loc}>{loc}</option>
              ))}
            </select>
          </div>

          <div className="artisan-list">
            {filteredArtisans.map((artisan) => (
              <div
                key={artisan.id}
                className="artisan-card"
                onClick={() => ouvrirModal(artisan)}
                style={{ cursor: "pointer" }}
              >
                <img src={artisan.image} alt="artisan" className="artisan-photo" />
                <h4>{artisan.nom} {artisan.prenom}</h4>
                <p><strong>Spécialité:</strong> {artisan.specialite}</p>
                <p><strong>Localisation:</strong> {artisan.localisation}</p>
                <p><strong>Téléphone:</strong> {artisan.telephone}</p>
              </div>
            ))}
          </div>
        </div>

<div className="messages-container">
  {messages.length === 0 && <p>Aucun message envoyé.</p>}
  {messages.map((msg) => (
    <div
      key={msg.id}
      className={`message-item ${selectedMessage?.id === msg.id ? "selected" : ""}`}
      onClick={() => setSelectedMessage(msg)}
    >
      <b>{msg.nom} {msg.prenom}</b>
      <p className="message-date">
        {new Date(msg.date_envoi).toLocaleString()}
      </p>
      <p className="message-preview">{msg.message}</p>
    </div>
  ))}
</div>

{selectedMessage && (
  <div className="message-details">
    <h4>Message à {selectedMessage.nom} {selectedMessage.prenom}</h4>
    <p><i>{new Date(selectedMessage.date_envoi).toLocaleString()}</i></p>
    <p>{selectedMessage.message}</p>
    <button onClick={() => setSelectedMessage(null)}>Fermer</button>
  </div>
)}
</div>

      {showModal && selectedArtisan && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>Écrire à {selectedArtisan.nom} {selectedArtisan.prenom}</h3>

            <textarea
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Écrivez votre message ici..."
            ></textarea>

            {formError && <p className="form-error">{formError}</p>}

            <div className="modal-buttons">
              <button onClick={envoyerMessage}>Envoyer</button>
              <button onClick={fermerModal}>Annuler</button>
            </div>
          </div>
        </div>
      )}

      {confirmationVisible && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>Message envoyé avec succès !</h3>
            <button className="confirm-button" onClick={() => setConfirmationVisible(false)}>OK</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default EspaceClient;
