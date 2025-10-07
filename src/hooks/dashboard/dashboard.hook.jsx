import { useEffect, useState, useRef } from "react";
import { postAction } from "../../actions";

export const useDashboardHook = () => {
  const [data, setData] = useState(null);
  const [inputs, setInputs] = useState({});
  const [selectedFile, setSelectedFile] = useState(null);
  const fileInputRef = useRef(null);
  const { name } = JSON.parse(localStorage.getItem("userDetails") || "{}");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await postAction.fetchAll();
        if (res) {
          setData(res);
        }
      } catch (error) {
        console.log("fetching failed", error);
      }
    };
    fetchData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setInputs((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]); // Get the first selected file
  };

  const handleSearch = async (e) => {
    const { name, value } = e.target;
    setInputs((prev) => ({ ...prev, [name]: value }));

    if (name === "search") {
      try {
        const fields = ["name", "note"];
        const searchParams = `search=${value.trim()}&${fields
          .map((item) => `fields[]=${item}`)
          .join("&")}`;
        const res = await postAction.fetchAll(searchParams);
        if (res) {
          setData(res);
        }
      } catch (error) {
        console.error("Error Fetching post:", error);
      }
    }
  };

  const handleClick = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      Object.entries(inputs).forEach(([key, value]) => {
        formData.append(key, value);
      });

      if (selectedFile) {
        if (typeof selectedFile === "string") {
          // If it's a string (URL), check if it's not an http link
          if (!selectedFile.includes("http")) {
            formData.append("image", selectedFile);
          }
        } else if (selectedFile instanceof File) {
          // If it's a File object from input
          formData.append("image", selectedFile);
        }
      }

      if (inputs.id) {
        const res = await postAction.update(formData, inputs.id);
        if (res) {
          if (fileInputRef.current) {
            fileInputRef.current.value = ""; // Reset the file input
          }
          setData((previousState) =>
            previousState.map((item) => (item._id === inputs.id ? res : item))
          );
        }
      } else {
        const res = await postAction.create(formData);
        if (res) {
          if (fileInputRef.current) {
            fileInputRef.current.value = ""; // Reset the file input
          }
          setInputs({});
          setData((previousState) => [...previousState, res]);
        }
      }
    } catch (error) {
      console.error("Error creating post:", error);
    }
    return false;
  };

  const handleEditClick = async (user, id) => {
    setInputs({ ...user.prospect, id });
    setSelectedFile(user.image_url);
  };

  const handleDeleteClick = async (id) => {
    try {
      const res = await postAction.remove(id);
      if (res) {
        const updatedData = data.filter((input) => input._id != id);
        setData([...updatedData]);
      }
    } catch (error) {
      console.error("Error deleting post:", error);
    }
  };

  return {
    handleChange,
    handleClick,
    handleDeleteClick,
    handleEditClick,
    handleFileChange,
    handleSearch,
    name,
    inputs,
    fileInputRef,
    selectedFile,
    data,
  };
};
