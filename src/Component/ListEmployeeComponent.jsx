import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import  { deleteEmployeeById, listemployees } from '../services/EmployeeService'


const ListEmployeeComponent = () => {

const[employees, setEmployees] = useState([])
const navigator = useNavigate();

useEffect(()=>{
   getAllEmployees();
},[])

function getAllEmployees(){
     listemployees().then((response)=>{
        setEmployees(response.data)
        console.log(response.data);
    }).catch(error=>{
        console.error(error);
    })
}

function addNewEmployee(){
    navigator('/add-employee')
}
function updateEmployee(id){
    navigator(`/update-employee/${id}`)

}

function deleteEmployee(id){
    console.log(id);
    deleteEmployeeById(id).then((response)=>{
        getAllEmployees();
    }).catch(error=>{
        console.error(error);
    })
}
    
    return (
        <div className="container mt-4">
            <h2>List of Employees</h2>
            <button className='btn btn-primary mb-2' onClick={addNewEmployee}>Add Employee</button>
            <table className="table table-striped table-bordered">
        <thead>
            <tr>
                <th>Employee Id</th> 
                <th>Employee First Name</th>
                <th>Employee Last Name</th>
                <th>Employee Email Id</th>  
                <th>Action</th>
            </tr>
        </thead>
        <tbody>
            {
                employees.map(employee=>{
                    return(
                        <tr key={employee.id}>
                            <td>{employee.id}</td>
                            <td>{employee.firstname}</td>
                            <td>{employee.lastname}</td>
                            <td>{employee.email}</td>
                            <td>
                                <button className='btn btn-info' onClick={()=>updateEmployee(employee.id)}>Update</button>
                                <button className='btn btn-danger' onClick={()=>deleteEmployee(employee.id)} style={{marginLeft:'20px'}}>Delete</button>
                            </td>
                        </tr>
                    )
                })
            }
        </tbody>
    </table>
    </div>
    )
}

export default ListEmployeeComponent
