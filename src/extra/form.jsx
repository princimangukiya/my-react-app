import { useState } from "react";

const Form = () => {
  const [inputs, setInputs] = useState({});

  function handleClick(e) {
    const name = e.target.name;
    const value = e.target.value;
    setInputs((values) => ({ ...values, [name]: value }));
  }

  const handleChange = (e) => {
    const target = e.target;
    const name = target.name;
    const value = target.value;
    //  const value = target.type === 'checkbox' ? target.checked : target.value;
    setInputs((values) => ({ ...values, [name]: value }));
  };

  return (
    <>
      <form>
        <label htmlFor="name">Name: </label>
        <input
          type="text"
          name="name"
          value={inputs.name}
          onChange={handleClick}
        />
        <br />
        <br />
        <label htmlFor="email">Email: </label>
        <input
          type="text"
          name="email"
          value={inputs.email}
          onChange={handleClick}
        />
        <br />
        <br />
        <label htmlFor="password">Password: </label>
        <input
          type="text"
          name="password"
          value={inputs.password}
          onChange={handleClick}
        />
        <br />
        <br />
        <label htmlFor="male">Gender: </label>
        <label htmlFor="male">Male</label>
        <input
          type="radio"
          name="gender"
          value="Male"
          checked={inputs.gender == "male"}
          onChange={handleChange}
        />
        <label htmlFor="female">Female</label>
        <input
          type="radio"
          name="gender"
          value="Female"
          checked={inputs.gender == "female"}
          onChange={handleChange}
        />
        <br />
        <br />
        <label htmlFor="hobby">Select hobby: </label>
        <select value={inputs.hobby} onChange={handleChange} name="hobby">
          <option value="select">Select</option>
          <option value="Reading">Reading</option>
          <option value="Dancing">Dancing</option>
          <option value="Singing">Singing</option>
          <option value="Other">Other</option>
        </select>
        <br />
        <br />
        <label htmlFor="subject">Select subject: </label>
        <label htmlFor="html">HTML</label>
        <input
          type="checkbox"
          name="subject"
          value="HTML"
          checked={inputs.subject == "HTML"}
          onChange={handleChange}
        />
        <label htmlFor="css">CSS</label>
        <input
          type="checkbox"
          name="subject"
          value="CSS"
          checked={inputs.subject == "CSS"}
          onChange={handleChange}
        />
        <label htmlFor="javascript">Javascript</label>
        <input
          type="checkbox"
          name="subject"
          value="Javascript"
          checked={inputs.subject == "Javascript"}
          onChange={handleChange}
        />
      </form>

      <div>
        <p>name : {inputs.name}</p>
        <p>email : {inputs.email}</p>
        <p>Password : {inputs.password}</p>
        <p>Gender : {inputs.gender}</p>
        <p>Interest : {inputs.hobby}</p>
        <p>subject : {inputs.subject}</p>
      </div>
    </>
  );
};

export default Form;
