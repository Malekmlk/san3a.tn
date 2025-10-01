import React from "react";
import "../About.css";

const About: React.FC = () => {
  return (
    <div className="aboutt">
      <div>
        <div className="about-container">
          <h1>À propos de SAN3A</h1>
          <p>
            Je suis un jeune développeur passionné qui a voulu créer SAN3A pour
            aider à faire évoluer mon pays 🇹🇳.
          </p>
          <p>
            L’objectif est de donner de la visibilité aux jeunes artisans talentueux, 
            et de leur offrir une plateforme gratuite pour qu’ils puissent exposer leurs travaux 
            et être contactés facilement.
          </p>
          <p>
            SAN3A, c’est plus qu’un site – c’est une initiative citoyenne, un pont entre le talent et l’opportunité.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
