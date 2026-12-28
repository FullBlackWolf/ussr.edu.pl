'use strict'
// Created only during live registration, after explicit sign-in.
async function campusProof(nonce){
 const pair=await crypto.subtle.generateKey({name:'ECDSA',namedCurve:'P-256'},false,['sign','verify'])
 const db=await new Promise((resolve,reject)=>{
  const request=indexedDB.open('campus-registration',1)
  request.onupgradeneeded=()=>request.result.createObjectStore('identity')
  request.onsuccess=()=>resolve(request.result)
  request.onerror=()=>reject(request.error)
 })
 let keys
 try{
  await new Promise((resolve,reject)=>{
   const tx=db.transaction('identity','readwrite'),store=tx.objectStore('identity')
   const get=store.get('device')
   get.onsuccess=()=>{
    keys=get.result||pair
    if(!get.result)store.add(pair,'device')
   }
   tx.oncomplete=resolve
   tx.onabort=()=>reject(tx.error)
  })
 }finally{db.close()}
 const as64=buffer=>btoa(String.fromCharCode(...new Uint8Array(buffer)))
 const key=as64(await crypto.subtle.exportKey('spki',keys.publicKey))
 const signature=as64(await crypto.subtle.sign({name:'ECDSA',hash:'SHA-256'},keys.privateKey,new TextEncoder().encode('campus-mail:'+nonce)))
 return {key,signature}
}
