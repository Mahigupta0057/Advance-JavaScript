 function fetchUserData(){
    
    return new Promise((resolve,reject)=>{
     let success =false;
      if(success)
    {
        resolve({
            id:2930309,
            username:" Mahi Gupta"
        })
    }
    else{
        reject( new Error("Data not fetched"))
    }
});
}

async function getuser(){
    try {
        const user = await fetcherUserData();
        console.log(user);
    } catch (error){
        console.log(`Error: ${error.message}`);
    }
}

getuser();