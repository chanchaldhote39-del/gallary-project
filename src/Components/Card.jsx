import React from 'react'

const Card = (props) => {
    
  return (
     <a href={props.elem.url} target='_blank'>
          <div className='h-40 w-44 bg-white rounded-xl overflow-hidden'>
            <img className='h-full w-full object-cover' src={props.elem.download_url} alt="" />
          </div>
          <h1 className='font-semibold text-lg text-center'>{props.elem.author}</h1>
        </a>
  )
}

export default Card