function timefunction() {
    var greeting;
    var time =  new Date().getHours()
    if (time < 10){
        greeting = "good morning"
    }
    else if (time < 20){
        greeting = "good day"
    }
    else{
        greeting="good evening"
    }
    console.log(time)
    console.log(greeting)
    
}
timefunction()