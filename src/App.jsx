import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Card from './Components/card'

const App = () => {

  const [userdata, setUserData] = useState([])

  const [index, setIndex] = useState(1)


  const getData = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=40`)
    setUserData(response.data)
    console.log(response.data)
  }

  useEffect(function(){
    getData()
  },[index])

  let printUserData = <h3 className='text-gray-400 text-sm absolute top-1/2 left-1/2 translate-y-1/2 translate-x-1/2'>Loadings...............</h3>

  if (userdata.length > 0) {
    printUserData = userdata.map(function (elem, idx) {
      return <div key={idx}>
          <Card elem={elem}/>
      </div>
    })
  }
  return (


    <div className='bg-black overflow-auto h-screen p-4 text-white'>
    
      {/* <button onClick={getData}
        className='bg-gray-500 text-white px-5 py-2 rounded active:scale-95'>
        Get Data</button> use by useeffef*/} 

      <div className=' w-screen flex flex-wrap gap-2'>
        {printUserData}
      </div>
      
      <div className='flex justify-center gap-6   items-center p-4'>
        <button 
        style={{opacity : index == 1? 0.6 :1}} onClick={()=>{
          if(index>1){
            setIndex(index-1)}
            setUserData([])
            }} className=' bg-gray-500 cursor-pointer text-white font-semibold rounded-xl px-4 py-2  hover:active:scale-95'>Prev</button>

          <p>page {index}</p>
        <button onClick={()=>{setIndex(index+1)
          setUserData([])
        }}  className=' bg-gray-500 cursor-pointer text-white font-semibold rounded-xl px-4 py-2  hover:active:scale-95'>Next</button>
      </div>



    </div>



  )
}

export default App