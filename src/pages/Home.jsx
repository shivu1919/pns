import React from 'react'
import axios from "axios"
import { useNavigate } from 'react-router-dom'

function Home() {

    const navigate = useNavigate()


    function student(){
        axios.get("https://paginationandsorting-1-0.onrender.com/students?page=0&size=3")
        .then((res)=>{
            navigate("/student", {
                state:{
                    data: res.data
                }
            })
        })
    }

    function allStudents(){
        axios.get("https://paginationandsorting-1-0.onrender.com/all-Students")
        .then((res)=>{
            navigate("/all-students", {
                state:{
                    data: res.data
                }
            })
        })
    }


  return (
    <>
        <div style={{display:"flex", flexDirection:"column", height:"90vh", alignItems:"center", rowGap:"20px"}}>
            <h1>Pagination & Sorting</h1>

            <button style={{height:"45px", width:"fit-content", padding:"10px", border:"1px solid black", backgroundColor:"white", color:"blue", fontSize:"18px", cursor:"pointer", borderRadius:"12px"}}
            onClick={student}
            >Check Student</button>


            <button style={{height:"45px", width:"fit-content", padding:"10px", border:"1px solid black", backgroundColor:"white", color:"blue", fontSize:"18px", cursor:"pointer", borderRadius:"12px"}}
            onClick={allStudents}
            >Check all Student</button>
        </div>
    </>
  )
}

export default Home