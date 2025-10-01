import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../EspaceArtisan.css";

interface Artisan {
  nom: string;
  prenom: string;
  telephone: string;
  localisation: string;
  specialite: string;
  image?: string;
}

interface Message {
  id: number;
  telephone_artisan: string;
  message: string;
  date_envoi: string;
  nom_client: string;
  contact_client: string;
  lu: number;
}

const EspaceArtisan: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [artisan, setArtisan] = useState<Artisan | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [filteredMessages, setFilteredMessages] = useState<Message[]>([]);
  const [filter, setFilter] = useState<"all" | "lu" | "nonlu">("all");
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);

  useEffect(() => {
    const tel = location.state?.artisan?.telephone;
    if (!tel) {
      navigate("/connect");
      return;
    }

    fetch(`http://localhost/san3a-backend/get_artisans.php`)
      .then((res) => res.json())
      .then((data: Artisan[]) => {
        const found = data.find((a) => a.telephone === tel);
        if (!found) {
          navigate("/connect");
        } else {
          setArtisan(found);
          fetchMessages(tel);
        }
      })
      .catch(() => navigate("/connect"));
  },[]);

  useEffect(() => {
    if (filter === "all") setFilteredMessages(messages);
    else if (filter === "lu") setFilteredMessages(messages.filter(m => m.lu === 1));
    else setFilteredMessages(messages.filter(m => m.lu !== 1));
  }, [messages, filter]);

  const fetchMessages = (telephone: string) => {
    fetch(`http://localhost/san3a-backend/get_messages.php?telephone=${telephone}`)
      .then((res) => res.json())
      .then((data) => setMessages(data))
      .catch(() => {});
  };

  const markAsRead = (id: number) => {
    fetch("http://localhost/san3a-backend/update_lu.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    }).then(() => {
      setMessages((prev) =>
        prev.map((msg) => (msg.id === id ? { ...msg, lu: 1 } : msg))
      );
    });
  };

  const handleClickMessage = (msg: Message) => {
    setSelectedMessage(msg);
    if (msg.lu !== 1) markAsRead(msg.id);
  };

  const handleLogout = () => {
    navigate("/connect");
  };

  return (
    <div className="espace_artisan">
      <div className="espace-container">
        {artisan && (
          <>
            <h2>
              Bienvenue {artisan.prenom} {artisan.nom}
            </h2>
            {artisan.image && (
              <div className="artisan-image-container">
                <img
                  src={artisan.image}
                  alt="artisan"
                  className="artisan-image"
                />
              </div>
            )}
            <p>
              Spécialité : {artisan.specialite} | Localisation : {artisan.localisation}
            </p>
          </>
        )}

        <div className="message-box">
          <div className="message-box-header">
            <h3>Boîte de messages</h3>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value as any)}
              className="filter-select"
            >
              <option value="all">Tous</option>
              <option value="nonlu">Non lus</option>
              <option value="lu">Lus</option>
            </select>
          </div>

          <ul className="message-list">
            {filteredMessages.map((msg) => (
              <li
                key={msg.id}
                className={`message-item ${msg.lu !== 1 ? "nonlu" : ""}`}
                onClick={() => handleClickMessage(msg)}
              >
                <strong>{msg.nom_client}</strong> - <small>{msg.contact_client}</small>
                <br />
                <small>{new Date(msg.date_envoi).toLocaleString()}</small>
              </li>
            ))}
          </ul>
        </div>

        <button onClick={handleLogout} className="logout-btn">
          Déconnexion
        </button>
      </div>

      {selectedMessage && (
        <div className="overlay" onClick={() => setSelectedMessage(null)}>
          <div className="overlay-content" onClick={(e) => e.stopPropagation()}>
            <h3>Message de {selectedMessage.nom_client}</h3>
            <p>
              <strong>Contact :</strong> {selectedMessage.contact_client}
            </p>
            <p>{selectedMessage.message}</p>
            <button onClick={() => setSelectedMessage(null)}>Fermer</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default EspaceArtisan;
