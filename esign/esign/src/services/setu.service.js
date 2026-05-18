import dotenv from "dotenv"
import axios from "axios";
import fs from "fs"
import FormData from "form-data"

dotenv.config() ; 
const SETU_BASE = "https://dg-sandbox.setu.co";
const headers = () => ({
    "x-client-id" : process.env.SETU_CLIENT_ID, 
    "x-client-secret" : process.env.SETU_CLIENT_SECRET , 
    "x-product-instance-id" : process.env.SETU_PRODUCT_ID
})

//getting docId
 export async function uploadDocument(pdfBuffer) {
   
    const formData = new FormData() ; 
    formData.append("document" , pdfBuffer , "agreement.pdf") ; 

    formData.append("name" , "Agreement") ; 
    try{
  const response = await axios.post(
    `${SETU_BASE}/api/documents`,
    formData,
    {
      headers: {
        ...formData.getHeaders() , 
        ...headers() 
        
      }
    }
  );

  return response.data.id;
}
  catch (err) {
    console.log("❌ Upload Failed");
    console.log("Status:", err.response?.status);
    console.log("Error:", err.response?.data || err.message);
    throw err ;
  }

}
// get sign req id 




export async function signRequest(doc_id , parties ){
    try{
      const signer = buildTwoSigners(parties);
    const response =   await axios.post(
            `${SETU_BASE}/api/signature` , 
            {
               "documentId" : `${doc_id}` , 
               "redirectUrl" : "https://www.google.com/" , 
               "signers" : signer
            }, 
            {
                headers: {
                 
                   ...headers() 
                  
                }
              }
        )
        const {id , signers} = response.data ; 
        return {
          requestId : id  , 
          signer1_url : signers[0].url ,
          signer2_url : signers[1].url
        }; 
    }
    catch(err){
        throw err ; 
    }
}



export async function checkRequest(request_id){
  try{
  const response =   await axios.get(
          `${SETU_BASE}/api/signature/${request_id}` , 
         
          {
              headers: {
               
                "x-client-id" : process.env.SETU_CLIENT_ID, 
                "x-client-secret" : process.env.SETU_CLIENT_SECRET , 
                "x-product-instance-id" : process.env.SETU_PRODUCT_ID, 
                
              }
            }
      )
      return response.data.status ; 
  }
  catch(err){
      throw err ;  
  }
}


export async function downloadRequest(request_id){
  try{
  const response =   await axios.get(
          `${SETU_BASE}/api/signature/${request_id}/download` , 
         
          {
              headers: {
               
                "x-client-id" : process.env.SETU_CLIENT_ID, 
                "x-client-secret" : process.env.SETU_CLIENT_SECRET , 
                "x-product-instance-id" : process.env.SETU_PRODUCT_ID, 
                
              }
            }
      )
      return response.data.downloadUrl  ; 
  }
  catch(err){
      throw err ; 
  }
}


 function buildTwoSigners({ owner, tenant }) {
  return [
    {
      identifier: owner.phone,
      displayName: owner.name,
      birthYear: owner.birthYear,
      signerNo: 1,
      signature: {
        onPages: ["1"],
        position: "bottom-left"
      }
    },
    {
      identifier: tenant.phone,
      displayName: tenant.name,
      birthYear: tenant.birthYear,
      signerNo: 2,
      signature: {
        onPages: ["1"],
        position: "bottom-right"
      }
    }
  ];
}
