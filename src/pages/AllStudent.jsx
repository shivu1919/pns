import React, { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import axios from 'axios';

function AllStudent() {

    const location = useLocation()
    const { data } = location.state;
    const [list, setList] = useState(data)
    const navigate = useNavigate()

    function sortStudent(pattern){
        axios.get( `https://paginationandsorting-1-0.onrender.com/sort-students?pattern=${pattern}`)
        .then((res)=>{
            setList(res.data)
        })
    }

    return (
        <>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", rowGap: "10px" }}>
                <h1>Sorting page</h1>

                <input 
                type="text" 
                placeholder='search student by name' 
                onInput={(event)=> sortStudent(event.target.value)}
                />


                <div>
                    <tr>
                        <th>Roll No:</th>
                        <th>Name</th>
                    </tr>

                    {list.map((stu, index) => <tr key={index}>
                        <td>{stu.id}</td>
                        <td>{stu.name}</td>
                    </tr>)}
                </div>

                <button style={{height:"45px", width:"fit-content", padding:"10px", border:"1px solid black", backgroundColor:"white", color:"blue", fontSize:"18px", cursor:"pointer", borderRadius:"12px"}} onClick={()=> navigate("/")}>Go to Home</button>
            </div>
        </>
    )
}

export default AllStudent