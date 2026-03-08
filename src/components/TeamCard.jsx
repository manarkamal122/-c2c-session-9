import React from 'react';
import './TeamStyles.css'; 

function TeamCard({ image, name, role }) {
  return (
    <div className="team-card">
      <img src={image} alt={name} className="team-card-image" />
      <div className="team-card-info">
        <h3 className="team-card-name">{name}</h3>
        <p className="team-card-role">{role}</p>
      </div>
    </div>
  );
}

export default TeamCard;