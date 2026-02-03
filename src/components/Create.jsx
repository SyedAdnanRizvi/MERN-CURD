import axios from 'axios'
import React, {useState} from 'react'
import { useNavigate } from 'react-router-dom'

const Create = () => {
 
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [age, setAge] = useState('')
 const navigate = useNavigate()
  
 const submit =(e)=>{
  e.preventDefault()
  axios.post('http://localhost:3001/user', {name,email,age})
  .then(result => {console.log(result)
    navigate('/')
  })
  .catch(err => console.log(err))
 }

  return (
    <div className='d-flex vh-100 bg-primary justify-content-center align-item center'>
      <div className='formhight w-50 bg-white rounded p-3 m-10'>
        <form onSubmit={submit}>
          <h2>Add User</h2>
          <div className='mb-2'>
            <label>NAME</label>
            <input type="text" 
            placeholder='enter name'
            required
            value={name}
            onChange={(e)=>setName(e.target.value)}
            className='form-control'/>
          </div>
         
          <div className='mb-2'>
            <label>Email</label>
            <input type="email"
             required 
            value={email}
            placeholder='enter email'
             onChange={(e)=>setEmail(e.target.value)}
            className='form-control'/>
          </div>
          
          <div className='mb-2'>
            <label>AGE</label>
            <input type="number" 
             required
            value={age}
            placeholder='enter age'
             onChange={(e)=>setAge(e.target.value)}
            className='form-control'/>
          </div>
          <button className='btn btn-success'>submit</button>
        </form>
      </div>
    </div>
  )
}

export default Create
