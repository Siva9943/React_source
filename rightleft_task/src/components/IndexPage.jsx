// components/IndexPage.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const dummyProfiles = [
  {
    id: 1,
    name: 'Priya Sharma',
    gender: 'Female',
    image: 'https://randomuser.me/api/portraits/women/1.jpg',
  },
  {
    id: 2,
    name: 'Rahul Verma',
    gender: 'Male',
    image: 'https://randomuser.me/api/portraits/men/2.jpg',
  },
  {
    id: 3,
    name: 'Aisha Khan',
    gender: 'Female',
    image: 'https://randomuser.me/api/portraits/women/3.jpg',
  },
  {
    id: 4,
    name: 'Karan Patel',
    gender: 'Male',
    image: 'https://randomuser.me/api/portraits/men/4.jpg',
  },
];

function IndexPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Explore Profiles</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {dummyProfiles.map((profile) => (
          <div
            key={profile.id}
            className="bg-white rounded-xl shadow-md p-4 text-center hover:shadow-lg transition"
          >
            <img
              src={profile.image}
              alt={profile.name}
              className="w-32 h-32 object-cover mx-auto rounded-full mb-3"
            />
            <h3 className="text-xl font-semibold">{profile.name}</h3>
            <p className="text-gray-600">{profile.gender}</p>
            <Link
              to="/dashboard"
              className="inline-block mt-4 bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600"
            >
              View Profile
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default IndexPage;
