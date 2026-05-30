import React from 'react'
import { Link } from 'react-router-dom'
import todoImage from '../../assets/images/todo.webp'
import './Landing.css'

const Landing = () => {
  return (
    <div className='hero'>
        <div className="into-text">
            <h1>
                <span className='tagline1'>Organize work and life</span> <br />
                <span className="tagline2">finally.</span>
            </h1>
            <p>Type just anything into the task field and TodoList <br /> on-of-its-kind natural language recoginition will instantly fill your to-do-list</p>
            <Link className='btn red' to="/register">Register Now!</Link>
            <Link className='btn blue' to="/login">Login</Link>
        </div>
        <div className=''>
            <img src={todoImage} alt="Image" width={"100%"} height={515} />
        </div>
    </div>
  )
}

export default Landing
