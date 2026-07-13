
export const authConfig = {
    pages : {
        signIn : "/login",
    },
    callbacks : {
        authorized({auth, request : {nextUrl}}){
            const isLoggedIn = !!auth?.user;
            const isOnWorkSpace = nextUrl.pathname.startsWith("/workspace");
            if(isOnWorkSpace){
                if(isLoggedIn){
                    return true;
                }else{
                    return false;
                }

            }else if(isLoggedIn){
                return true;
            }
            return true;
        },
    },
    providers :  [],
}