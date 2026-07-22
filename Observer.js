let observers = []

function attach(observer){
    observers.push(observer)
}

function detach(observer){
    let newObserver = []
    for(let i of observers){
        if(i != observer){
            newObserver.push(i)
        } 
    }
    observers = newObserver
}

function notify(msg){
    for(let i of observers){
        console.log(i + " " + msg)
            } 
        }

    attach("A")
    attach("B")
    notify("Exam")    
    attach("C")
    detach("B")
    notify("Fest")