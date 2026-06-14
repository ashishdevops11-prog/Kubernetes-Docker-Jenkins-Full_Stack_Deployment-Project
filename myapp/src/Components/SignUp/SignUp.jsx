import React, { useState } from 'react'
import SignUph from './helpers/SignUph'
import { Link, useNavigate } from 'react-router-dom'
import './UserSignUp.css'

function UserSignUp() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [address, setAddress] = useState('')
  const [role, setRole] = useState('USER')

  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()

    SignUph(
      name,
      email,
      password,
      address,
      role,
      navigate
    )
  }

  return (
    <div className="signup-page">
      <div className="signup-card">
        <h2>Create Account</h2>

        <p className="signup-subtitle">
          Join us and get started
        </p>

        <form onSubmit={handleSubmit}>
          
          <div className="signup-input-group">
            <label htmlFor="name">Name</label>

            <input
              type="text"
              id="name"
              name="name"
              placeholder="Enter your name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="signup-input-group">
            <label htmlFor="email">Email</label>

            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="signup-input-group">
            <label htmlFor="password">Password</label>

            <input
              type="password"
              id="password"
              name="password"
              placeholder="Create password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="signup-input-group">
            <label htmlFor="address">Address</label>

            <input
              type="text"
              id="address"
              name="address"
              placeholder="Enter your address"
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </div>

          <div className="signup-input-group">
            <label htmlFor="role">Role</label>

            <select
              id="role"
              name="role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="USER">USER</option>

              <option value="RESTAURANT">
                RESTAURANT
              </option>
            </select>
          </div>

          <button
            type="submit"
            className="signup-btn"
          >
            Sign Up
          </button>
        </form>

        <p className="signup-footer">
          Already have an account?

          <Link to="/" className="signup-link">
            Login
          </Link>
        </p>
      </div>
    </div>
  )
}

export default UserSignUp