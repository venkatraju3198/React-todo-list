import React from "react";

const CourseForm = (props) => {
  let { course, trainer, handleChange, handleSubmit } = props;
  return (
    <>
      <form action="">
        <label htmlFor="course">Course</label>
        <input
          type="text"
          id="course"
          name="course"
          value={course}
          onChange={handleChange}
        />
        <label htmlFor="trainer">Trainer</label>
        <input
          type="text"
          id="trainer"
          name="trainer"
          value={trainer}
          onChange={handleChange}
        />
        <button onClick={handleSubmit}>Submit</button>
      </form>
    </>
  );
};

export default CourseForm;
