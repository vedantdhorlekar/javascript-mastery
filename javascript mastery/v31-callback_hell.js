function loadingData(callback){
    setTimeout(()=>{
        console.log("1)loading data...");//4 sec nantr ha chlnatr mg 2 3 4
        callback();
},4000)
}
    

function collectingData(){
    console.log("2)collecting data...");//ata hyala set time out(5 sec) dila tr parat hyala set timeout lavyala lagel
    //nhi tr 3 and 4 hyachya adhich print honar mhanun
}

function approvingData(){
    console.log("3)approving data...");//ata hyala set time out(5 sec) dila tr parat hyala set timeout lavyala lagel
    //nhi tr  4 hyachya adhich print honar mhanun
    //asch jar aaplyala ki 4 sec 1 nantr 5 sec 2 nantr 5 sec 3 nantr ch print honar tr callback hell hoto
    //karan sarv function madhe callback function pass karaycha lagto
    //hyach soln next js file madhe
}

function approved(){
    console.log("4)approved ");
}



loadingData(function()
{collectingData();
approvingData();
approved();
});
