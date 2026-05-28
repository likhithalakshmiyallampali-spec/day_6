import React, { useState, useEffect } from 'react';

const ProfileDashboard = () => {
  const [username, setUsername] = useState('octocat');
  const [userData, setUserData] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isCancelled = false;
    if (!username) return;

    const fetchProfile = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(`https://api.github.com/users/${username}`);
        if (!response.ok) throw new Error('User not found');
        const data = await response.json();
        if (!isCancelled) setUserData(data);
      } catch (err) {
        if (!isCancelled) setError(err.message);
      } finally {
        if (!isCancelled) setLoading(false);
      }
    };

    fetchProfile();
    return () => { isCancelled = true; }; 
  }, [username]);

  return (
    <div style={{ maxWidth: '800px', margin: 'auto', padding: '20px', fontFamily: 'Arial' }}>
      <h1>GitHub Profile Explorer</h1>
      <input 
        type="text" 
        placeholder="Enter GitHub Username"
        onBlur={(e) => setUsername(e.target.value)}
        style={{ padding: '10px', width: '100%', marginBottom: '20px', borderRadius: '5px', border: '1px solid #ccc' }}
      />

      {loading && <p>Loading data...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {userData && !loading && (
        <div style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '10px', backgroundColor: '#fff' }}>
          <div style={{ textAlign: 'center' }}>
            <img src={userData.avatar_url} alt="avatar" style={{ width: '120px', borderRadius: '50%', border: '3px solid #eee' }} />
            <h2>{userData.name || username}</h2>
            <p style={{ color: '#666' }}>{userData.bio || 'No bio available'}</p>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', borderBottom: '2px solid #eee', margin: '20px 0' }}>
            {['overview', 'repositories', 'followers'].map(tab => (
              <button 
                key={tab} 
                onClick={() => setActiveTab(tab)}
                style={{
                  padding: '10px 20px',
                  background: activeTab === tab ? '#24292e' : 'transparent',
                  color: activeTab === tab ? 'white' : '#586069',
                  border: 'none', cursor: 'pointer', fontWeight: 'bold', borderBottom: activeTab === tab ? '2px solid #f9826c' : 'none'
                }}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          <div style={{ padding: '10px' }}>
            {activeTab === 'overview' && (
              <div style={{ lineHeight: '1.6' }}>
                <p><strong>Followers:</strong> {userData.followers}</p>
                <p><strong>Following:</strong> {userData.following}</p>
                <p><strong>Public Repositories:</strong> {userData.public_repos}</p>
                <p><strong>Location:</strong> {userData.location || 'Not specified'}</p>
              </div>
            )}
            {activeTab === 'repositories' && <p>Displaying top repositories for <strong>{username}</strong>...</p>}
            {activeTab === 'followers' && <p>Listing followers for <strong>{username}</strong>...</p>}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileDashboard;