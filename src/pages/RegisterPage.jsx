import React from 'react'

function RegisterPage() {
  return (
     <>
      <div  className='container-fluid m-5'>
        <div className='card text-center p-5'>
          <h3>REGISTER</h3>
          <input type="text" className='form-control mt-3' placeholder='enter your name' />
          <input type="email" className='form-control mt-3' placeholder='Username' />
          <input type="password" className='form-control mt-3' placeholder='password' />
          <button className='btn btn-primary mt-5'>LOGIN</button>
        </div>
        
      </div>
    </>
  )
}

export default RegisterPage