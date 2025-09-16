import React, { useEffect, useContext } from "react";
import { WorkoutContext } from "../../context/WorkoutContext";
import Form from "./Form";

const WorkoutList = () => {
  const { workouts, getWorkouts, handleDelete, prefilledData } =
    useContext(WorkoutContext);

  useEffect(() => {
    getWorkouts();
  }, []);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">My Workouts</h2>

      <Form />

      {workouts.length === 0 ? (
        <div className="bg-white shadow-md p-6 rounded-lg text-center">
          <p className="text-gray-600">No workouts added yet. 💪</p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 mt-6">
          {workouts.map((workout) => (
            <div
              key={workout._id}
              className="bg-white shadow-lg rounded-xl p-6 flex justify-between items-center"
            >
              <div>
                <h3 className="text-xl font-semibold">{workout.exercise}</h3>
                <p className="text-gray-600">
                  Sets: {workout.sets} | Reps: {workout.reps} | Weight:{" "}
                  {workout.weight}kg
                </p>
              </div>
              <div className="flex space-x-3">
                <button
                  onClick={() => prefilledData(workout)}
                  className="bg-blue-500 px-3 py-1 rounded-lg text-white hover:bg-blue-600 transition cursor-pointer"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(workout._id)}
                  className="bg-red-500 px-3 py-1 rounded-lg text-white hover:bg-red-600 transition cursor-pointer"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default WorkoutList;
