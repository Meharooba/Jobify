
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";

function Profile() {
  const { user } = useAuth();

  const profileKey = user?.email
    ? `jobify_profile_${user.email.toLowerCase()}`
    : null;

  const [profile, setProfile] = useState({
    phone: "",
    portfolio: ""
  });

  const [editing, setEditing] = useState(false);

  useEffect(() => {
    if (!profileKey) return;

    try {
      const savedProfile = JSON.parse(
        localStorage.getItem(profileKey)
      ) || {};

      setProfile({
        phone: savedProfile.phone || "",
        portfolio: savedProfile.portfolio || ""
      });
    } catch {
      setProfile({
        phone: "",
        portfolio: ""
      });
    }

    setEditing(false);
  }, [profileKey]);

  function handleChange(e) {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    });
  }

  function handleSave(e) {
    e.preventDefault();

    localStorage.setItem(profileKey, JSON.stringify(profile));
    setEditing(false);
  }

  return (
    <div className="profile-page">
      <h1>My Profile</h1>

      <p className="profile-description">
        Manage your personal information.
      </p>

      <div className="profile-card">
        <div className="profile-info">
          <h3>Personal Details</h3>

          <p>Name: {user?.name || "Not available"}</p>
          <p>Email: {user?.email || "Not available"}</p>

          {editing ? (
            <form onSubmit={handleSave}>
              <label>Phone</label>
              <input
                type="tel"
                name="phone"
                value={profile.phone}
                onChange={handleChange}
                placeholder="Enter your phone"
              />

              <label>Portfolio</label>
              <input
                type="url"
                name="portfolio"
                value={profile.portfolio}
                onChange={handleChange}
                placeholder="Enter portfolio link"
              />

              <button type="submit" className="edit-profile-btn">
                Save Profile
              </button>
            </form>
          ) : (
            <>
              <p>Phone: {profile.phone || "Not added"}</p>
              <p>Portfolio: {profile.portfolio || "Not added"}</p>

              <button
                className="edit-profile-btn"
                onClick={() => setEditing(true)}
              >
                Edit Profile
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Profile;
