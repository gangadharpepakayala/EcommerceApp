import React from 'react'
import { useNavigate } from 'react-router-dom'

const BackButton = () => {
    const navigate = useNavigate();
    return (
        <div className='mb-6'>
            <button
                onClick={() => navigate(-1)}
                className='flex items-center gap-2 text-gray-500 hover:text-[#222222] transition-colors font-medium'>
                <span className="material-icons-outlined text-lg">arrow_back</span>
                Back
            </button>
        </div>
    )
}

export default BackButton
