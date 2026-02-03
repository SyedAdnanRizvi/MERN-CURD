import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const users = () => {
  const [users, setusers] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3001/user")
      .then((result) => setusers(result.data))
      .catch((err) => console.log(err));
  }, []);

  const handledelete = (id) => {
    axios
      .delete(`http://localhost:3001/user/` + id)
      .then((result) => {
        console.log(result);
        window.location.reload();
      })
      .catch((err) => console.log(err));
  };

  return (
    <div className="d-flex vh-100 bg-primary justify-content-center align-item center">
      <div className="w-50 bg-white rounded p-3 m-20">
        <Link to={"/create"} className="btn btn-success">
          ADD+
        </Link>
        <table className="table text-center">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Age</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((users) => {
              return (
                <tr key={users._id}>
                  <td>{users.name}</td>
                  <td>{users.email}</td>
                  <td>{users.age}</td>
                  <td>
                    <button>
                      <Link
                        to={`/update/${users._id}`}
                        className="btn btn-success mx-2"
                      >
                        Update
                      </Link>
                    </button>
                    <button
                      onClick={(e) => handledelete(users._id)}
                      className="btn btn-danger"
                    >
                      DELETE
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default users;
