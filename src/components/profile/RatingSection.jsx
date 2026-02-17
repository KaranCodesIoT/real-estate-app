import React from "react";

const RatingSection = ({ profile }) => {
  return (
    <div className="card p-3 mt-3">
      <h4>Ratings & Reviews</h4>
      <h2>{profile.rating} ★</h2>
      <p>Clients appreciate quality work and timely delivery.</p>
    </div>
  );
};

export default RatingSection;
