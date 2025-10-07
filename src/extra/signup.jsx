import React, { useEffect, useState } from "react";

function Signup() {
  const [inputs, setInputs] = useState({});
  const [displayInputs, setDisplayInputs] = useState([]);
  const [allData, setAllData] = useState([]);

  useEffect(() => {
    setDisplayInputs(allData);
  }, [allData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setInputs((prev) => ({ ...prev, [name]: value }));

    if (name === "search") {
      if (value.trim()) {
        const filtered = allData.filter(
          (item) =>
            item.name.toLowerCase().includes(value.toLowerCase()) ||
            item.email.toLowerCase().includes(value.toLowerCase())
        );
        setDisplayInputs(filtered);
      } else {
        setDisplayInputs(allData);
      }
    }
  };

  function handleClick(e) {
    e.preventDefault();
    setAllData((previousState) => {
      const updated = [...previousState];
      if (updated[inputs.index]) {
        updated[inputs.index] = inputs;
      } else {
        updated.push(inputs);
      }
      return updated;
    });
    setInputs({ name: "", email: "", password: "" });
    return false;
  }

  function handleEditClick(user, index) {
    setInputs({ ...user, index });
  }

  function handleDeleteClick(index) {
    // const updatedData = displayInputs.splice(index, 1);
    const updatedData = displayInputs.filter((i) => i != index);
    // setAllData(updatedData);
    setAllData([...updatedData]);
  }

  return (
    <>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          flexDirection: "column",
        }}
      >
        <form method="post" style={{ margin: "auto" }} onSubmit={handleClick}>
          <label htmlFor="name">Name: </label>
          <input
            type="text"
            name="name"
            value={inputs?.name || ""}
            onChange={handleChange}
          />
          <br />
          <br />
          <label htmlFor="email">Email: </label>
          <input
            type="email"
            name="email"
            value={inputs?.email || ""}
            onChange={handleChange}
          />
          <br />
          <br />
          <label htmlFor="password">Password: </label>
          <input
            type="password"
            name="password"
            value={inputs?.password || ""}
            onChange={handleChange}
          />
          <br />
          <br />
          <button type="submit">Save me</button>
        </form>
        <br />
        <div style={{ margin: "auto" }}>
          <div style={{ display: "flex", justifyContent: "end" }}>
            <input
              type="search"
              name="search"
              placeholder="Search here"
              value={inputs.search || ""}
              onChange={handleChange}
            />
          </div>
          <table>
            <thead>
              <tr>
                <th>id</th>
                <th>Name</th>
                <th>Email</th>
                <th>Password</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {displayInputs.map((user, index) => {
                const { name, email, password } = user;
                return (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{name}</td>
                    <td>{email}</td>
                    <td>{password}</td>
                    <td>
                      <button
                        type="button"
                        onClick={() => handleEditClick(user, index)}
                      >
                        Edit
                      </button>{" "}
                      <button
                        type="button"
                        onClick={() => handleDeleteClick(index)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default Signup;
