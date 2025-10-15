import React from 'react'

const Header = () => {
  return (
    <div className='headerSection'>
      <div className='left'>
          <div className='title'>
            <h3>KLU Shopping mall</h3>

          </div>
    </div>
    <div className='center'>
          <ul>
            <li>Womans</li>
            <li>Mans</li>
            <li>Childern</li>
            <li>Beauty</li>
            <li>Watches</li>


          </ul>
    </div>
    <div className='search'>
        <input type='text' placeholder='search here'></input>
    </div>
    <div className='right'>
                <div className='signin'>
                    Signin/Signup
                </div>
                <div className='Cart'>
                    Cart
                </div>
    </div>


    </div>
     
  )
}

export default Header