import React from 'react';
import PropTypes from 'prop-types';

const UserProfile = ({ name, age, email }) => {
  return (
    <div style={{ border: '1px solid #007bff', padding: '10px', margin: '10px' }}>
      <h3>User Profile</h3>
      <p><strong>Name:</strong> {name}</p>
      <p><strong>Age:</strong> {age}</p>
      {/* FIX: Ensure email is rendered only if available */}
      <p><strong>Email:</strong> {email || 'No email provided'}</p>
    </div>
  );
};

UserProfile.propTypes = {
  name: PropTypes.string.isRequired,
  age: PropTypes.number.isRequired,
  email: PropTypes.string
};

export default UserProfile;