//rafce: create a new component
import React from 'react'
import { FaExclamationTriangle } from 'react-icons/fa'

const ErrorPage = ({ message }) => {

  return (

    <div className="flex flex-col justify-center items-center h-[calc(100vh-100px)]">
        <FaExclamationTriangle className="text-red-600 text-6xl gap-3" />
        <p className="text-gray-600 mb-2 text-center">
            {
                message ? message : "Something went wrong. Please try again later."
            }
        </p>
    </div>

  )
}

export default ErrorPage