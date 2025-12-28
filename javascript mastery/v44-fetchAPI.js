fetch('myfile.txt')
.then(response=>{
    if(!response.ok){
        throw new Error("network is not responding")
    }
    return response.text()
   })
   .then(data=> console.log(data))
   .catch(err=> console.error(err))