let myPromise = new Promise((res,rej)=>{
    let data = "hbeabtehetfdht jfanf jkfkWNF ";
    if (data){
        res(data);
    }else{
        rej("error: no data found");
    }
    
    
});
//console.log(myPromise);
myPromise.then((d)=>{
    console.log(d);
},(err)=>{
    console.log(err);
});