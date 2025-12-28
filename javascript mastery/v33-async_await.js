//best soln
//31 js ch soln
function loadingData(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
        console.log("1)loading data...");
        resolve();
    },2000)

    })
    
}
    

function collectingData(){
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
        console.log("2)collecting data...");
        resolve();
    },2000)

    })
}

function approvingData(){
     return new Promise((resolve, reject)=>{
        setTimeout(()=>{
        console.log("3)approving data...");
        reject("error: not fulfilled")
    },2000)
})
    
}

function approved(){
    console.log("4)approved ");
}


async function example(){
    await loadingData();
    await collectingData();
    await approvingData();
    await approved();
}

example().catch((err)=>{console.log(err);
});
