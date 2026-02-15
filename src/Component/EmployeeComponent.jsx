import React, { useEffect, useState } from 'react'
import { createEmployee, getEmployeeById, updateEmployeeById } from '../services/EmployeeService'
import { useNavigate,useParams } from 'react-router-dom'

const EmployeeComponent = () => {
  const [firstname, setFirstName] = useState('');
  const [lastname, setLastName] = useState('');
  const [email, setemail] = useState('');

  const {id}=useParams();

  const [error, setError] = useState({
    firstname: '',
    lastname: '',
    email: ''       
  });

  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
        getEmployeeById(id).then((response) => {
            setFirstName(response.data.firstname);
            setLastName(response.data.lastname);
            setemail(response.data.email);
        }).catch(error => {
            console.error(error);
        });
    }
  }, [id]);

    function saveOrUpdateEmployee(e) {
        e.preventDefault();

        if (validateForm()) {
            const employee = { firstname, lastname, email };
        // console.log(employee);

        if(id){
            updateEmployeeById(id, employee)
            .then((response)=>{
                console.log(response.data);
                navigate('/employees');
            }).catch(error=>{
                console.error(error);
            })
        }
        else{
            createEmployee(employee).then((response) => {
            console.log(response.data);  
            navigate('/employees');
        }).catch(error => {
            console.error(error);           
        })
        }
  
       
    }
}
  
function validateForm() {
    let valid = true;
    const errorsCopy = { ...error };

    if (!firstname.trim()) {
        errorsCopy.firstname = 'First name is required';
        valid = false;
    }else{
         errorsCopy.firstname = '';
    }

     if (!lastname.trim()) {
         errorsCopy.lastname = 'lastname is required';
        valid = false;
    }else{
       errorsCopy.lastname = '';
    }

     if (!email.trim()) {
         errorsCopy.email = 'email is required';
         valid = false;
    }else{
        errorsCopy.email = '';
    }

    setError(errorsCopy);
    return valid;
}

function pageTitle(){
    if(id){
        return <h3 className="text-center mt-2">Update Employee</h3>
    }else{
        return <h2 className='text-center'>Add Employee</h2>
    }
}

  return (
    <div className="container ">
        <br /><br />
        <div className='row'>
            <div className="card col-md-6 offset-md-3 offset-md-3 " >
                {/* <h3 className="text-center mt-2">Add Employee</h3> */}
                {
                    pageTitle()
                }
                <div className="card-body">
                    <form>
                        <div className="form-group mb-2">
                            <label className="form-label">First Name :</label>
                            <input  
                                type="text"
                                placeholder="Enter First Name"
                                name="firstname"
                                className={`form-control ${error.firstname ? 'is-invalid' : ''}`}
                                value={firstname}
                                onChange={(e)=> setFirstName(e.target.value)}>
                            </input> 
                            {error.firstname && (
                                <div className="invalid-feedback">{error.firstname}</div>
                            )}
                        </div>

                            <div className="form-group mb-2">
                                <label className="form-label">Last Name :</label>
                            <input  
                              type="text"
                              placeholder="Enter Last Name"
                              name="lastname"
                              className={`form-control ${error.lastname ? 'is-invalid' : ''}`}
                              value={lastname}
                              onChange={(e)=> setLastName(e.target.value)}>
                            </input>
                            {error.lastname && (
                                <div className="invalid-feedback">{error.lastname}</div>
                            )}
                            </div>
                             <div className="form-group mb-2">
                                <label className="form-label">Email :</label>
                            <input  
                              type="text"
                              placeholder="Enter Email"
                              name="email"
                              className={`form-control ${error.email ? 'is-invalid' : ''}`}
                              value={email}
                              onChange={(e)=> setemail(e.target.value)}>
                            </input>
                            {error.email && (
                                <div className="invalid-feedback">{error.email}</div>
                            )}
                            </div>
                             <button className="btn btn-success" onClick={saveOrUpdateEmployee} >Submit</button>
                    </form>
                </div>
            </div>

        </div>
      {/* <p className="text-muted"> </p> */}
    </div>
  )
}

export default EmployeeComponent
