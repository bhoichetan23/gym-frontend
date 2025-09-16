import React, { useContext } from "react";
import { WorkoutContext } from "../../context/WorkoutContext";

const Form = () => {
  const { form, setForm, handleAddWorkout, edit, setEdit, handleEditWorkout } =
    useContext(WorkoutContext);

  // Change handler for add workout form
  const handleAddOnChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  //  Change handler for edit workout form
  const handleEditOnChange = (e) => {
    setEdit({ ...edit, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-white shadow-lg rounded-xl p-6 mb-6">
      {!edit._id && (
        <>
          <h2 className="text-xl font-bold mb-4">Add Workout</h2>
          <form onSubmit={handleAddWorkout} className="space-y-3">
            <input
              name="exercise"
              value={form.exercise}
              onChange={handleAddOnChange}
              placeholder="Exercise"
              required
              className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-green-400"
            />
            <input
              name="sets"
              value={form.sets}
              onChange={handleAddOnChange}
              placeholder="Sets"
              required
              className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-green-400"
            />
            <input
              name="reps"
              value={form.reps}
              onChange={handleAddOnChange}
              placeholder="Reps"
              required
              className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-green-400"
            />
            <input
              name="weight"
              value={form.weight}
              onChange={handleAddOnChange}
              placeholder="Weight"
              required
              className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-green-400"
            />
            <button
              type="submit"
              className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition cursor-pointer"
            >
              Add Workout
            </button>
          </form>
        </>
      )}

      {edit._id && (
        <>
          <h2 className="text-xl font-bold mb-4">Edit Workout</h2>
          <form onSubmit={handleEditWorkout} className="space-y-3">
            <input
              name="exercise"
              value={edit.exercise}
              onChange={handleEditOnChange}
              placeholder="Exercise"
              required
              className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-400"
            />
            <input
              name="sets"
              value={edit.sets}
              onChange={handleEditOnChange}
              placeholder="Sets"
              required
              className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-400"
            />
            <input
              name="reps"
              value={edit.reps}
              onChange={handleEditOnChange}
              placeholder="Reps"
              required
              className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-400"
            />
            <input
              name="weight"
              value={edit.weight}
              onChange={handleEditOnChange}
              placeholder="Weight"
              required
              className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-400"
            />
            <button
              type="submit"
              className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
            >
              Update Workout
            </button>
            <button
              type="button"
              onClick={() =>
                setEdit({
                  _id: null,
                  exercise: "",
                  sets: "",
                  reps: "",
                  weight: "",
                })
              }
              className="w-full bg-gray-400 text-white py-2 rounded-lg hover:bg-gray-500 transition mt-2"
            >
              Cancel
            </button>
          </form>
        </>
      )}
    </div>
  );
};

export default Form;
