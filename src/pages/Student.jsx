import React, { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import "../App.css"
import axios from 'axios'


function Student() {

    const navigate = useNavigate()

    const location = useLocation()
    const { data } = location.state
    
    const [list, setList] = useState(data.content)
    const [current, setCurrent] = useState(data.pageable.pageNumber + 1)
    const [total, setTotal] = useState(data.totalPages)

    function previous(){
        if(current==1){
            alert("You are already on the first page")
        }
        else{
            axios.get(`https://paginationandsorting-1-0.onrender.com/students?page=${current-2}&size=3`)
            .then((res)=>{
                setList(res.data.content)
                setCurrent(res.data.pageable.pageNumber+1)
                setTotal(res.data.totalPages)
            })
        }
    }

    function next(){
        if(current==total){
            alert("You are already on the last page")
        }
        else{
            axios.get(`https://paginationandsorting-1-0.onrender.com/students?page=${current}&size=3`)
            .then((res)=>{
                setList(res.data.content)
                setCurrent(res.data.pageable.pageNumber+1)
                setTotal(res.data.totalPages)
            })
        }
    }

    return (
        <>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", rowGap: "20px" }}>

                <h1>Pagination Page</h1>

                <table>
                    <tr>
                        <th>Roll No:</th>
                        <th>Name</th>
                    </tr>


                    {list.map((stu, index) =>
                        <tr key={index}>
                            <td>{stu.id}</td>
                            <td>{stu.name}</td>
                        </tr>
                    )}

                </table>

                <div>
                    <h3>Current Page: {current}</h3>
                    <h3>Total Pages: {total}</h3>
                </div>


                <div>
                    <button style={{height:"45px", width:"fit-content", padding:"10px", border:"1px solid black", backgroundColor:"white", color:"blue", fontSize:"18px", cursor:"pointer", borderRadius:"12px"}}
                    onClick={previous}
                    >Previous</button>


                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;


                    <button style={{height:"45px", width:"fit-content", padding:"10px", border:"1px solid black", backgroundColor:"white", color:"blue", fontSize:"18px", cursor:"pointer", borderRadius:"12px"}}
                    onClick={next}
                    >Next</button>
                </div>


                <button style={{height:"45px", width:"fit-content", padding:"10px", border:"1px solid black", backgroundColor:"white", color:"blue", fontSize:"18px", cursor:"pointer", borderRadius:"12px"}} onClick={()=> navigate("/")}>Go to Home</button>
            </div>
        </>
    )
}

export default Student