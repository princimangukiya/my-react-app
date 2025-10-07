import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registration } from "../../actions";

export const useRegistrationHook = () => {
  const navigate = useNavigate();
  const [inputs, setInputs] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setInputs((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await registration(inputs);
      if (res) {
        localStorage.setItem("token", res.token);
        localStorage.setItem("userDetails", JSON.stringify(res.user));
        navigate("/dashboard");
      }
    } catch (error) {
      console.log("registration failed", error);
    }
  };

  return { inputs, handleChange, handleSubmit };
};
