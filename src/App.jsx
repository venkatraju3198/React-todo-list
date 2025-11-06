import React from "react";
import { useState } from "react";
import CourseForm from "./CourseForm";
import DisplayForm from "./DisplayForm";
import "./Global.css";
import { v4 as uuidv4 } from "uuid";

const App = () => {
  let [state, setState] = useState({
    course: "",
    trainer: "",
    items: [],
    id: uuidv4(),
  });
  let { course, trainer, items, id } = state;
  let handleChange = (e) => {
    e.preventDefault();
    let { name, value } = e.target;
    setState({ ...state, [name]: value });
  };
  let handleSubmit = (e) => {
    e.preventDefault();
    let newObj = {
      course: course,
      trainer: trainer,
      id: id,
    };
    setState({
      items: [...items, newObj],
      course: "",
      trainer: "",
      id: uuidv4(),
    });
  };

  let handleDelete = (x) => {
    // e.preventDefault();
    let filtererdItem = items.filter((value) => value.id != x);
    console.log(filtererdItem);
    setState({ ...state, items: filtererdItem });
  };

  let handleUpdate = (y) => {
    let restItems = items.filter((value) => {
      return value.id !== y;
    });
    let updateItem = items.find((value) => {
      return value.id === y;
    });
    setState({
      items: restItems,
      course: updateItem.course,
      trainer: updateItem.trainer,
      id: updateItem.id,
    });
  };
  return (
    <>
      <main>
        <h1>Welcome to Course</h1>
        <section>
          <CourseForm
            course={course}
            trainer={trainer}
            handleChange={handleChange}
            handleSubmit={handleSubmit}
          />
          <DisplayForm
            items={items}
            handleDelete={handleDelete}
            handleUpdate={handleUpdate}
          />
        </section>
      </main>
    </>
  );
};

export default App;
