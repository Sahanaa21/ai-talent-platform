import { useEffect, useState } from "react";
import api from "../services/api";
import ScoreChart from "../components/ScoreChart";

const Dashboard = () => {
  const [profile, setProfile] = useState(null);
  const [analysis, setAnalysis] = useState(null);

  useEffect(() => {
  const fetchData = async () => {
    try {
      const profileRes = await api.get("/users/profile");
      setProfile(profileRes.data);

      const analysisRes = await api.post("/users/analyze");
      setAnalysis(analysisRes.data);
    } catch (err) {
      console.error(err);
      alert("Backend API error. Check console.");
    }
  };
  fetchData();
}, []);


  if (!profile || !analysis) return <p>Loading...</p>;

  return (
    <div>
      <h2>Welcome, {profile.name}</h2>

      <h3>Employability Score</h3>
      <div style={{ width: "200px" }}>
      <ScoreChart
       label="Employability"
        value={analysis.employabilityScore}
        />
      </div>

      <h3>Role Readiness</h3>
      <ul>
        {Object.entries(analysis.roleReadiness).map(
        ([role, score]) => (
      <li key={role}>
        {role}: {score}%
      </li>
      )
     )}
     </ul>

      <h3>Skill Gaps</h3>
      {Object.entries(analysis.skillGaps).map(
        ([role, gaps]) => (
        <div key={role}>
      <strong>{role}</strong>
        <div>
        {gaps.length === 0
          ? "No gaps 🎉"
          : gaps.join(", ")}
         </div>
        </div>
     )
    )}

    </div>
  );
};

export default Dashboard;
