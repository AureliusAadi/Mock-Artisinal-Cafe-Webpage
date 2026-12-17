import { useState } from "react";
export default function ImageWithFallback({src, alt, className, eager=false, ...props}) {
 const [failed,setFailed]=useState(false);
 return <div className={`${className||""} image-fallback${failed?" image-fallback--empty":""}`}>
  {!failed && <img src={src} alt={alt} loading={eager?"eager":"lazy"} decoding={eager?"sync":"async"} fetchPriority={eager?"high":undefined} onError={()=>setFailed(true)} {...props}/>}
 </div>;
}
