import React from 'react'
import { Outlet } from 'react-router-dom'

export default function AuthenTemplate() {
  return (
    <div>
      <h1>Header AuthenTemplate</h1>
      <Outlet/>
    </div>
  )
}
