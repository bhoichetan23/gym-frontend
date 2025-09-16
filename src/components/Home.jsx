import React from "react";
import { useAuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";

const Home = () => {
  const { user } = useAuthContext();

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-yellow-200 to-yellow-400">
      <div className="bg-white shadow-2xl rounded-xl p-10 text-center max-w-lg w-full">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Gym Workout Tracker 🏋️‍♂️
        </h1>
        <p className="text-gray-600 mb-6">
          Track your exercises, monitor progress, and stay motivated on your
          fitness journey.
        </p>

        {!user ? (
          <div className="space-x-4">
            <Link
              to="/signup"
              className="bg-green-500 text-white px-5 py-2 rounded-lg hover:bg-green-600 transition cursor-pointer"
            >
              Signup
            </Link>
            <Link
              to="/login"
              className="bg-blue-500 text-white px-5 py-2 rounded-lg hover:bg-blue-600 transition cursor-pointer"
            >
              Login
            </Link>
          </div>
        ) : (
          <div>
            <p className="text-lg font-medium text-gray-800 mb-4">
              Welcome back, <span className="text-yellow-600">{user.name}</span>{" "}
              🎉
            </p>
            <Link
              to="/workouts"
              className="bg-yellow-500 text-white px-6 py-2 rounded-lg hover:bg-yellow-600 transition  cursor-pointer"
            >
              Go to Workouts
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
