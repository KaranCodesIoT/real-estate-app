import { useParams } from "react-router-dom";
import { useContext, useState } from "react";
import axios from "axios";
import { FollowContext } from "../../context/FollowContext";
import ProfessionalsData from "../../data/ProfessionalsData";
import PortfolioGallery from "../../components/profile/PortfolioGallery";

import ProfileInfo from "../../components/profile/ProfileInfo";
import JobTimeline from "../../components/profile/JobTimeline";
import RatingSection from "../../components/profile/RatingSection";
import HireSection from "../../components/profile/HireSection";

const ProfessionalProfile = () => {
  const { id } = useParams();
  const { toggleFollow, isFollowing, getFollowersCount } =
    useContext(FollowContext);

  const [aiSummary, setAiSummary] = useState("");
  const [loadingAI, setLoadingAI] = useState(false);

  const profile = ProfessionalsData.find((p) => p.id === Number(id));

  if (!profile) return <p>Profile not found</p>;

  const generateProfileSummary = async () => {
    try {
      setLoadingAI(true);

      const res = await axios.post(
        "http://localhost:5000/ai/generate-job",
        {
          title: profile.role,
          category: profile.category || profile.role,
          location: profile.location,
          budget: "",
          description: `Skills: ${profile.skills?.join(", ") || ""}
Rating: ${profile.rating}
Experience: ${profile.experience || "Experienced professional"}`,
        }
      );

      setAiSummary(res.data.result);
    } catch (err) {
      console.log("AI summary error:", err);
    } finally {
      setLoadingAI(false);
    }
  };

  return (
    <div className="container mt-4">
      <div className="card p-4 text-center">
        <img
          src={profile.image}
          className="rounded-circle mb-3"
          alt="profile"
          width="120"
        />

        <h3>
          {profile.name}
          <span className="badge bg-success ms-2">Verified</span>
        </h3>

        <p className="text-muted">
          {profile.role} • {profile.location}
        </p>

        <div className="d-flex justify-content-center gap-4 mb-3">
          <div>
            <strong>{getFollowersCount(id)}</strong>
            <div>Followers</div>
          </div>

          <div>
            <strong>12</strong>
            <div>Projects</div>
          </div>

          <div>
            <strong>{profile.rating}</strong>
            <div>Rating</div>
          </div>
        </div>

        <button
          className={`btn ${isFollowing(id) ? "btn-outline-dark" : "btn-dark"}`}
          onClick={() => toggleFollow(id)}
        >
          {isFollowing(id) ? "Following" : "Follow"}
        </button>

        {/* AI SUMMARY BUTTON */}
        <button
          className="btn btn-warning mt-3"
          onClick={generateProfileSummary}
          disabled={loadingAI}
        >
          {loadingAI ? "Generating..." : "Generate Profile Summary"}
        </button>

        {/* AI SUMMARY DISPLAY */}
        {aiSummary && (
          <div className="alert alert-light mt-3 text-start">
            <strong>AI Professional Summary</strong>
            <p className="mb-0">{aiSummary}</p>
          </div>
        )}
      </div>

      <PortfolioGallery profile={profile} />
      <ProfileInfo profile={profile} />
      <JobTimeline profile={profile} />
      <RatingSection profile={profile} />
      <HireSection profile={profile} />
    </div>
  );
};

export default ProfessionalProfile;
