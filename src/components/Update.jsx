import React, { useEffect , useState} from 'react'
import axios from 'axios'
import { useParams , useNavigate } from 'react-router-dom'

const Update = () => {
  
  const {id} = useParams()

   const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [age, setAge] = useState('')
   const navigate = useNavigate()
      
   useEffect(()=>{
    axios.get('http://localhost:3001/user/'+ id)
    .then(result => {console.log(result)
      setName(result.data.name)
      setEmail(result.data.email)
      setAge(result.data.age)
    })
    .catch(err => console.log(err));
   },[])

   const update =(e)=>{
    e.preventDefault()
    axios.put(`http://localhost:3001/user/${id}` , {name, email ,age})
     .then(result => {console.log(result)
    navigate('/')
  })
  .catch(err => console.log(err))
   }

  return (
  <div className='d-flex vh-100 bg-primary justify-content-center align-item center'>
      <div className='formhight w-50 bg-white rounded p-3 m-10'>
        <form onSubmit={update}>
          <h2>Update User</h2>
          <div className='mb-2'>
            <label>NAME</label>
            <input type="text" 
            value={name}
              onChange={(e)=>setName(e.target.value)}
            placeholder='enter name'
            className='form-control'/>
          </div>
         
          <div className='mb-2'>
            <label>Email</label>
            <input type="text" 
            value={email}
              onChange={(e)=>setEmail(e.target.value)}
            placeholder='enter email'
            className='form-control'/>
          </div>
          
          <div className='mb-2'>
            <label>AGE</label>
            <input type="number" 
            value={age}
              onChange={(e)=>setAge(e.target.value)}
            placeholder='enter age'
            className='form-control'/>
          </div>
          <button className='btn btn-success'>Update</button>
        </form>
      </div>
    </div>
  )
}

export default Update
