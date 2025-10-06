import React from 'react'
import LangSelect from './components/LangSelect'
import { getLocalisedText } from './utils'


function App() {

  return (
    <div>
      <h1>Localisation</h1>
      <LangSelect/>
      <h1 className='text-2xl text-center'> {getLocalisedText("hello")}</h1>
      <p className='text-center'>{getLocalisedText("main-sub-heading")}</p>   
    </div>
  )
}

export default App
