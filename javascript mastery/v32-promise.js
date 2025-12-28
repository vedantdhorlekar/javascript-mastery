//promise fulfil hot nhi tr reject nhi tr pending

function fun(task)
{
    return new Promise((resolve,reject)=>{
        if(task){
            resolve("completed");
        }
        else{
            reject("not comleted");
        }
    })

}

let onResolve=(res)=>{
    console.log(res);
    
}

let onReject=(res)=>{
    console.log(res);
    
}

fun(true)//true pass kela tr promise fulfilled hoil , false asta tr onReject call hoil
.then(onResolve)//zala promoise fulfilled tr onResolve call hoil
.catch(onReject)// promise reject zala tr onReject call hoil

//completed












//31 js ch soln
function loadingData(callback){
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

loadingData().then(collectingData).then(approvingData).then(approved)
.catch((err)=>{console.log(err);
})
