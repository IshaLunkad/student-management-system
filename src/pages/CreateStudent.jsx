import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function CreateStudent() {

    const [name, setName] = useState("");
    const [place, setPlace] = useState("");
    const [phone, setPhone] = useState("");
    const [gender, setGender] = useState("");   

    const [validation, setValidation] = useState(false);

    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();

        if (phone.length !== 10) {
            alert("Phone number must be exactly 10 digits");
            return;
        }

        const studentData = { name, place, phone, gender };  

        fetch("http://localhost:5000/students", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(studentData)
        })
        .then((res) => {
            alert("Student Data saved successfully");
            navigate("/");
        })
        .catch((err) => console.log(err.message));
    };

return(
  <div className="form-card">

    <h2>Add Student</h2>

    <form onSubmit={handleSubmit}>

      <input
        placeholder="Name"
        value={name}
        onChange={(e)=>setName(e.target.value)}
      />

      <input
        placeholder="Place"
        value={place}
        onChange={(e)=>setPlace(e.target.value)}
      />

      <input
        placeholder="Phone"
        value={phone}
        onChange={(e)=>setPhone(e.target.value)}
      />

      {}
      <select
        value={gender}
        onChange={(e)=>setGender(e.target.value)}
      >
        <option value="">Select Gender</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
      </select>

      <button className="btn btn-primary">Save Student</button>

    </form>

  </div>
);
}