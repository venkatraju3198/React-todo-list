import React from "react";

const DisplayForm = (props) => {
  let { items, handleDelete, handleUpdate } = props;
  return (
    <>
      <table>
        <thead>
          <tr>
            <th>Course</th>
            <th>Trainer</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {items.length > 0 &&
            items.map((value) => {
              return (
                <tr key={value.id}>
                  <td>{value.course}</td>
                  <td>{value.trainer}</td>
                  <td>
                    <button
                      onClick={() => {
                        handleUpdate(value.id);
                      }}
                    >
                      Update
                    </button>
                    <button onClick={() => handleDelete(value.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })}
        </tbody>
      </table>
    </>
  );
};

export default DisplayForm;
