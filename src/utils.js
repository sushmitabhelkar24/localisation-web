import en from "./localisation/en.json"
import hi from "./localisation/hi.json"
import mr from "./localisation/mr.json"
import ur from "./localisation/ur.json"
import bg from "./localisation/bg.json"
import te from "./localisation/te.json"
import ta from "./localisation/ta.json"
import kn from "./localisation/kn.json"
import gu from "./localisation/gu.json"

const getLocalisedText=(key)=>{
  const lang= localStorage.getItem("applang")||"en";

  const LANGUAGES={
    "en":en,
    "hi":hi,
    "gu":gu,
    "bg":bg,
    "ta":ta,
    "te":te,
    "ur":ur,
    "mr":mr,
    "kn":kn,
  }
   const config =LANGUAGES[lang];
   const translatedWord = config[key] || key;
   return translatedWord;
    //  if(lang=="en"){
    //   return en[key];
    //  }
    //  else if(lang == "hi"){
    //   return hi[key];
    //  }
    //  else if(lang == "ur"){
    //   return ur[key];
    //  }
    //  else if(lang == "mr"){
    //   return mr[key];
    //  }else {
    //   return en[key];
    //  }

   }

   export {getLocalisedText}