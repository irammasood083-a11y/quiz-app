import React, { useState } from 'react'

import { data } from '../../assets/data.js'
import { useRef } from 'react'

const Quiz = () => {

  let [index,setIndex]=useState(0)
  let [question,setQuestion]=useState(data[index])
  const [lock, setLock] = useState(false)
  const [score, setScore] = useState(0)
  const [result, setResult] = useState(false)

  let Option1=useRef(null)
  let Option2=useRef(null)
  let Option3=useRef(null)
  let Option4=useRef(null)

  let option_array=[Option1,Option2,Option3,Option4]

  const checkAns=(e,ans)=>{
    if(lock===false){
      if(question.ans===ans){
        e.target.classList.add("bg-green-200", "text-black")
        setLock(true)
        setScore(prev=>prev+1)
      }
      else{
        e.target.classList.add("bg-red-200", "text-black")
        setLock(true)

        option_array[question.ans-1].current.classList.add("bg-green-200", "text-black")
      }
    }
  }

  const next=()=>{
    if(lock===true){
      if(index===data.length-1){
        setResult(true)
        return 0;
      }
      setIndex(index+1)
      setQuestion(data[index+1])
      setLock(false)
      option_array.map((option)=>{
        option.current.classList.remove("bg-red-200")
        option.current.classList.remove("bg-green-200")
        return null;
      })
    }
  }

  const reset=()=>{
    setIndex(0)
    setQuestion(data[0])
    setScore(0)
    setLock(false)
    setResult(false)
  }

  return (
    <div className='flex flex-col text-black bg-white w-full mt-27 max-w-[490px] min-h-[455px] lg:mt-27 lg:ml-105 rounded-xl border-2 border-gray-600'>
      <h1 className='text-3xl font-semibold p-4'>Quiz App</h1>
      <hr className='ml-4 mr-4 h-2'/>

      {result?<></>:<>
<h2 className='pl-4 pt-2 text-xl'>{index+1}:-{question.question}</h2>
      <ul className='list-disc pl-11 pt-4 flex flex-col gap-3 cursor-pointer'>
        <li ref={Option1} onClick={(e)=>checkAns(e,1)} className='h-9 pt-1 w-100 pl-2 border-1 rounded border-gray-400'>{question.option1}</li>
        <li ref={Option2} onClick={(e)=>checkAns(e,2)} className='h-9 pt-1 w-100 pl-2 border-1 rounded border-gray-400'>{question.option2}</li>
        <li ref={Option3} onClick={(e)=>checkAns(e,3)} className='h-9 pt-1 w-100 pl-2 border-1 rounded border-gray-400'>{question.option3}</li>
        <li ref={Option4} onClick={(e)=>checkAns(e,4)} className='h-9 pt-1 w-100 pl-2 border-1 rounded border-gray-400'>{question.option4}</li>
      </ul>
      <button className="bg-blue-700 text-white px-4 py-2 rounded w-35 ml-45 mt-6
      hover:cursor-pointer hover:bg-blue-500 
      active:scale-95 active:bg-blue-600"
      onClick={next}>Next</button>
      <div className='text-gray-400 ml-49 pt-3'>
        {index+1} of {data.length} question
      </div>
      </>
      }
      {result?<>
      <h2 className='pl-43 mt-30'>You Scored {score} out of {data.length}</h2>
      <button onClick={reset} 
      className="bg-blue-700 text-white px-4 py-2 rounded w-35 ml-45 mt-6
      hover:cursor-pointer hover:bg-blue-500 
      active:scale-95 active:bg-blue-600">Reset</button>
      </>:<></>}
      
    </div>
  )
}

export default Quiz