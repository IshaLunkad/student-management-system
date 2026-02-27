import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

export default function EditStudent(){

    const { studentid } = useParams();

    const [name,setName] = useState("");
    const [place,setPlace] = useState("");
    const [phone,setPhone] = useState("");
    const [gender,setGender] = useState("");

    const navigate = useNavigate();

    useEffect(()=>{
        fetch("http://localhost:5000/students/" + studentid)
        .then((res)=>res.json())
        .then((data)=>{
            setName(data.name || "");
            setPlace(data.place || "");
            setPhone(data.phone || "");
            setGender(data.gender || "");
        })
        .catch((err)=>console.log(err.message));
    },[studentid]);

    const handleSubmit=(e)=>{
        e.preventDefault();

        if(phone.length !== 10){
            alert("Phone must be 10 digits");
            return;
        }

        const studentData = { name, place, phone, gender };

        fetch("http://localhost:5000/students/" + studentid,{
            method:'PUT',
            headers:{
                "Content-Type":"application/json"
            },
            body: JSON.stringify(studentData)
        })
        .then(()=>{
            alert("Student Data Updated successfully");
            navigate("/");
        })
        .catch((err)=>console.log(err.message));
    }

    return(
  <div className="edit-wrapper">

    <div className="edit-card">

      <h2>Edit Student</h2>

      <form onSubmit={handleSubmit}>

        <div className="form-group">
          <label>Name</label>
          <input
            type="text"
            required
            value={name}
            onChange={e=>setName(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Place</label>
          <input
            type="text"
            required
            value={place}
            onChange={e=>setPlace(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Phone</label>
          <input
            type="text"
            required
            maxLength="10"
            value={phone}
            onChange={(e)=>{
              const onlyNums = e.target.value.replace(/\D/g,"");
              setPhone(onlyNums);
            }}
          />
        </div>

        <div className="form-group">
          <label>Gender</label>
          <select
            value={gender}
            onChange={(e)=>setGender(e.target.value)}
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
        </div>

        <div className="btn-row">
          <button type="submit" className="btn-update">Update</button>
          <Link to="/" className="btn-back">Back</Link>
        </div>

      </form>

    </div>

  </div>
)
}