import React from 'react';
import TeamCard from './TeamCard';
import './TeamStyles.css';

function TeamSection() {
  const teamMembers = [
    { 
      id: 1, 
      name: "Dahlia Moore", 
      role: "Senior Manager", 
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop" 
    }, 
    { 
      id: 2, 
      name: "Jhone Digo", 
      role: "Marketing", 
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop" 
    },
    { 
      id: 3, 
      name: "Zara Tingo", 
      role: "Web Developer", 
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop" 
    },
    { 
      id: 4, 
      name: "David Zone", 
      role: "SEO Expert", 
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&h=300&fit=crop" 
    }
  ];

  return (
    <section className="team-section">
      <div className="team-header">
        <h4 className="small-title">MEET OUR TEAM</h4>
        <h2 className="main-heading">Our Creative Team</h2>
        <p className="description">
          There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form.
        </p>
      </div>
      
      <div className="team-grid">
        {teamMembers.map((member) => (
          <TeamCard
            key={member.id}
            image={member.image}
            name={member.name}
            role={member.role}
          />
        ))}
      </div>
    </section>
  );
}

export default TeamSection;