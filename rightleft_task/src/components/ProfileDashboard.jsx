// components/ProfileDashboard.jsx
import React from 'react';

const userProfile = {
  name: 'Priya Sharma',
  gender: 'Female',
  height: '5ft 4in',
  color: 'Wheatish',
  occupation: 'Software Engineer',
  location: 'Chennai, Tamil Nadu',
  expectations: 'Looking for a kind, family-oriented life partner.',
  image: 'https://randomuser.me/api/portraits/women/1.jpg',
};

function ProfileDashboard() {
  return (
    <div className="min-h-screen bg-gray-50 p-8 flex justify-center">
      <div className="bg-white p-6 rounded-xl shadow-md w-full max-w-2xl">
        <div className="flex flex-col items-center text-center">
          <img
            src={userProfile.image}
            alt={userProfile.name}
            className="w-36 h-36 object-cover rounded-full mb-4 shadow"
          />
          <h2 className="text-2xl font-bold">{userProfile.name}</h2>
          <p className="text-sm text-gray-600">{userProfile.gender}</p>
        </div>

        <div className="mt-6 space-y-4">
          <div className="flex justify-between">
            <span className="font-semibold">Height:</span>
            <span>{userProfile.height}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-semibold">Skin Color:</span>
            <span>{userProfile.color}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-semibold">Occupation:</span>
            <span>{userProfile.occupation}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-semibold">Location:</span>
            <span>{userProfile.location}</span>
          </div>
          <div>
            <span className="font-semibold block mb-1">Expectations:</span>
            <p className="text-gray-700">{userProfile.expectations}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProfileDashboard;
