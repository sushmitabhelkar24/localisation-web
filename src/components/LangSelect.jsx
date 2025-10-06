import React, { useEffect } from 'react'
import { useState } from 'react';

  const LANGUAGES={
   en:"English",
   hi:"Hindi",
   gu:"Gujarati",
   bg:"Bangla",
   ta:"Tamil",
   te:"Telagu",
   ur:"urdu",
   mr:"marathi",
   kn:"kannada",
  };
function LangSelect() {
    const [lang,setLang] = useState("");

    useEffect(()=>{
        const lang = localStorage.getItem("applang")
        if(lang) setLang(lang);
    },[])

    useEffect(()=>{
        if(!lang) return
        const existingLang = localStorage.getItem("applang");

        if(lang === existingLang) return;

        localStorage.setItem("applang",lang)
        window.location.reload();
    },[lang])

  return(
    <select value={lang} onChange={(e)=> setLang(e.target.value)}>
        {Object.keys(LANGUAGES).map((lang)=>{
            return(
                <option key={lang} value={lang}>
                    {LANGUAGES[lang]}
                </option>
            );
        })}
    </select>
   
  )
}

export default LangSelect
