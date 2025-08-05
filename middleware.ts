import withAuth from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(  //method withAuth
    function middleware(){
        return NextResponse.next();
    },
    {
        callbacks:{
            authorized: ({token,req}) => {
                const {pathname} = req.nextUrl;
                // These are Auth Related Routes
                if(
                    pathname.startsWith("/api/auth") || 
                    pathname == "/login" ||
                    pathname == "/register"
                ){
                    return true;
                }
                //public
                if(pathname == "/" || pathname.startsWith("/api/video")){
                    return true;
                }
                return !!token
            }
        }
    }

)


export const configue = {
    matcher: [
        ""
    ]
}