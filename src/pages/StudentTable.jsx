import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function StudentTable(){

  const [students,setStudents] = useState([]);
  const [search,setSearch] = useState("");
  const navigate = useNavigate();

  const DisplayDetails = (id)=>{
      navigate("/student/view/" + id);
  }

  const EditDetails = (id)=>{
      navigate("/student/edit/" + id);
  }

  const RemoveDetails = (id)=>{
      if(window.confirm("Delete student?")){
          fetch("http://localhost:5000/students/" + id,{
              method:'DELETE'
          })
          .then(()=>{
             setStudents(students.filter(s => s._id !== id));
          })
      }
  }

  useEffect(()=>{
      fetch("http://localhost:5000/students")
      .then(res=>res.json())
      .then(data=>setStudents(data))
  },[])

  const filteredStudents = students.filter(s =>
      s.name.toLowerCase().includes(search.toLowerCase())
  );

  return(
    <div>

      <h2>Student Dashboard</h2>

      <div className="card-container">
        <div className="dashboard-card">
          <h3>Total Students</h3>
          <p>{students.length}</p>
        </div>

        <div className="dashboard-card">
          <h3>Total Places</h3>
          <p>{new Set(students.map(s=>s.place)).size}</p>
        </div>
      </div>

      <div className="top-bar">

        <input
          placeholder="Search student..."
          className="search-box"
          value={search}
          onChange={(e)=>setSearch(e.target.value)}
        />

        <Link to="/student/create" className="btn btn-add">
          Add Student
        </Link>

      </div>

      <table>

        <thead>
          <tr>
            <th>Sl No</th>
            <th>Name</th>
            <th>Place</th>
            <th>Phone</th>
            <th>Gender</th> 
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

        {filteredStudents.map((item,index)=>(
          <tr key={item._id}>
            <td>{index+1}</td>
            <td>{item.name}</td>
            <td>{item.place}</td>
            <td>{item.phone}</td>
            <td>{item.gender}</td> {/* NEW */}
            <td>
              <button onClick={()=>DisplayDetails(item._id)} className="btn btn-info">View</button>
              <button onClick={()=>EditDetails(item._id)} className="btn btn-primary">Edit</button>
              <button onClick={()=>RemoveDetails(item._id)} className="btn btn-danger">Delete</button>
            </td>
          </tr>
        ))}

        </tbody>
      </table>

    </div>
  )
}