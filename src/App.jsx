import React, { useEffect, useState } from 'react'
import axios from "axios"
import Card from './components/Card'

const App = () => {
  const [userData, setUserData] = useState([])
  const [indx, setIndx] = useState(1)
  const getData=async()=>{
    const response=await axios.get(`https://picsum.photos/v2/list?page=${indx}&limit=14`)
    setUserData(response.data)
    
  }
  useEffect(function(){
    getData()
  },[indx])
  let printUserData=<h3 className='text-gray-400 text-2xl absolute top-1/2 left-1/2 -translatex-1/2 -translate-y-1/2'>Loading...</h3>
  
  if(userData.length>0){
    printUserData=userData.map(function(elem,idx){
      return <div className='overflow-auto' key={idx} >
        <Card elem={elem}/>
      </div>
    })
  }
  return (
    <div className='bg-black h-screen overflow-y-scroll p-4 text-white '>
      <h1 className='fixed text-4xl bg-amber-400 rounded-full px-5 py-2 text-center' >{indx}</h1>
      <div className='flex flex-wrap gap-4 items-center justify-center'>
        {printUserData}
      </div >
      <div className='flex justify-center items-center fixed bottom-20 left-1/2 -translate-x-1/2 gap-4'>
        <button 
        disabled={indx===1}
        style={{opacity: indx===1 ? 0.5 :1}}
        
        onClick={()=>{
          setIndx(indx-1)
          setUserData([])
        }}
        className='bg-amber-400 text-black rounded px-4 py-2 font-bold  cursor-pointer active:scale-95 ' >Prev</button>
        <h4 className='bg-gray-600 px-4 rounded'>Page {indx} </h4>
        <button 
        onClick={()=>{
          setIndx(indx+1)
          setUserData([])
        }}
        className='bg-amber-400 text-black rounded px-4 py-2 font-bold cursor-pointer active:scale-95 '>Next</button>
      </div>
    </div>
  )
}

export default App