import React, { useState } from 'react'
import { X } from 'lucide-react';

const App = () => {
  const [title, setTitle] = useState('')
  const [detail, setDetail] = useState('')
  const [task, setTask] = useState([])

  const submitHandler = (e) =>{
    e.preventDefault();
    const copyTask=[...task];
    copyTask.push({title,detail})
    setTask(copyTask)
    setTitle('')
    setDetail('')
  }

  const deleteNote=(idx)=>{
    const copyTask=[...task];
    copyTask.splice(idx,1)
    setTask(copyTask)
  }

  return (
    <div className='min-h-screen lg:flex bg-gradient-to-r from-gray-900 via-gray-500 to-gray-900 text-white p-6'>

      {/* Add Notes Form */}
      <form onSubmit={submitHandler} className='flex lg:w-1/2 flex-col gap-6 p-8 bg-gray-800 rounded-2xl shadow-lg'>
        <h1 className='text-3xl font-bold mb-2'>📝 Add Notes</h1>
        <input
          className='px-5 py-2 w-full font-medium rounded-xl border border-gray-600 outline-none focus:ring-2 focus:ring-amber-500 bg-gray-700 placeholder-gray-300'
          value={title}
          onChange={(e)=> setTitle(e.target.value)}
          type='text'
          placeholder='Enter Task'
        />
        <textarea
          className='px-5 py-2 w-full font-medium rounded-xl border border-gray-600 outline-none focus:ring-2 focus:ring-amber-500 bg-gray-700 placeholder-gray-300 resize-none h-[120px]'
          value={detail}
          onChange={(e)=> setDetail(e.target.value)}
          placeholder='Enter details'
        ></textarea>
        <button
          type='submit'
          className='w-full py-3 rounded-xl font-semibold bg-blue-500 hover:bg-blue-600 transition-all active:scale-95 text-black'
        >
          Add Notes
        </button>
      </form>

      {/* Notes Display */}
      <div className='lg:w-1/2 lg:border-l border-gray-600 p-8 flex flex-col gap-6 overflow-auto'>
        <h1 className='text-3xl font-bold mb-4'>📒 Recent Notes</h1>
        <div className='flex flex-wrap gap-5 justify-start'>
          {task.map((elem, idx) => (
            <div
              key={idx}
              className="relative flex flex-col justify-between h-[220px] w-[180px] rounded-2xl bg-cover bg-center text-black p-4 shadow-lg hover:shadow-2xl transition-transform transform hover:-translate-y-2 bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')]"
            >
              <div className='mt-6'>
                <h3 className='text-xl font-bold leading-tight text-gray-900 truncate'>{elem.title}</h3>
                <p className='mt-2 text-sm font-semibold text-gray-700 leading-snug line-clamp-5'>{elem.detail}</p>
              </div>
              <button
                onClick={() => deleteNote(idx)}
                className='mt-4 w-full py-1 text-xs font-bold rounded-2xl bg-red-500 text-white cursor-pointer hover:bg-red-700 transition-all active:scale-95'
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}

export default App
