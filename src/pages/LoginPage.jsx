import React from 'react'



function loginpage() {
  return (
    <>
      <div  className='container mt-5 px-5'>
        <div className=' card text-center p-5'>
          <h3>LOGIN</h3>
          <input type="email" className='form-control mt-3' placeholder='Username' />
          <input type="password" className='form-control mt-3' placeholder='password' />
          <button className='btn btn-primary mt-5'>LOGIN</button>
        </div>
        
      </div>
    </>
  )
}

export default loginpage