"use client";

import { IKContext } from 'imagekitio-react'
import {SessionProvider} from 'next-auth/react'

const publicKey = process.env.NEXT_PUBLIC_PUBLIC_KEY!;
const urlEndpoint = process.env.NEXT_PUBLIC_URL_ENDPOINT!;


function Providers({children}:{children:React.ReactNode}) {
  
  const authenticator = async () => {
    try {
      // You can also pass headers and validate the request source in the backend, or you can use headers for any other use case.
    //   const headers = {
    //     'Authorization': 'Bearer your-access-token',
    //     'CustomHeader': 'CustomValue'
    //   };
      const response = await fetch('/api/imagekit-auth');
      if (!response.ok) {
          const errorText = await response.text();
          throw new Error(`Request failed with status ${response.status}: ${errorText}`);
      }
      const data = await response.json();
      const { signature, expire, token } = data;
      return { signature, expire, token };
    } catch (error) {
        console.log(error);
        throw new Error(`Imagekit Authentication request failed}`);
    }
  };
  // Instead of Writing everything here we are exporting the wrapper so that whatever Image displaying upload etc are required usko as a children bhej rhe hai iska 
  // so that it's wrapped with this wrapper class mtlb iski properties children mei chali gai 
  // session added to authenticate the user before the files can be uploaded
  return (
    <SessionProvider>
      <IKContext publicKey={publicKey} urlEndpoint={urlEndpoint} authenticator={authenticator} > 
        {children}
      </IKContext> 
    </SessionProvider>  
  );
}

export default Providers;