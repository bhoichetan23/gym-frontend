import React, { createContext, useState } from "react";
import axios from "axios";

export const WorkoutContext = createContext();

const WorkoutProvider = ({ children }) => {
  const [workouts, setWorkouts] = useState([]);

  const getWorkouts = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_BACKEND_URL}/users/getworkouts`,
        {
          withCredentials: true,
        }
      );
      setWorkouts(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const [form, setForm] = useState({
    exercise: "",
    sets: "",
    reps: "",
    weight: "",
  });

  const handleAddWorkout = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/users/addworkout`,
        form,
        {
          withCredentials: true,
        }
      );
      setForm({ exercise: "", sets: "", reps: "", weight: "" });
      getWorkouts();
    } catch (error) {
      console.error(error);
    }
  };

  const [edit, setEdit] = useState({
    _id: null,
    exercise: "",
    sets: "",
    reps: "",
    weight: "",
  });

  const prefilledData = (workout) => {
    setEdit({
      _id: workout._id,
      exercise: workout.exercise,
      sets: workout.sets,
      reps: workout.reps,
      weight: workout.weight,
    });
  };

  const handleEditWorkout = async (e) => {
    e.preventDefault();
    try {
      await axios.patch(
        `${import.meta.env.VITE_BACKEND_URL}/users/editworkout/${edit._id}`,
        {
          exercise: edit.exercise,
          sets: edit.sets,
          reps: edit.reps,
          weight: edit.weight,
        },
        { withCredentials: true }
      );
      setEdit({ _id: null, exercise: "", sets: "", reps: "", weight: "" });
      getWorkouts();
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (_id) => {
    try {
      await axios.delete(
        `${import.meta.env.VITE_BACKEND_URL}/users/deleteworkout/${_id}`,
        {
          withCredentials: true,
        }
      );
      getWorkouts();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <WorkoutContext.Provider
      value={{
        workouts,
        getWorkouts,
        form,
        setForm,
        handleAddWorkout,
        edit,
        setEdit,
        prefilledData,
        handleEditWorkout,
        handleDelete,
      }}
    >
      {children}
    </WorkoutContext.Provider>
  );
};

export default WorkoutProvider;
