import React from "react";

const MainContent: React.FC = () => {
  return (
      <section className="why_section">
        <h2>Pourquoi utiliser San3a.tn ?</h2>
        <div className="cards">
          <div className="card">
            <h3>Visibilité</h3>
            <p>Offre une présence en ligne aux artisans sans moyens financiers.</p>
          </div>
          <div className="card">
            <h3>Connexion</h3>
            <p>Facilite le contact direct entre artisans et clients partout en Tunisie.</p>
          </div>
          <div className="card">
            <h3>Facile à utiliser</h3>
            <p>En quelques clics, tu peux créer un profil et le publier gratuitement.</p>
          </div>
        </div>
      </section>
  );
};

export default MainContent;
