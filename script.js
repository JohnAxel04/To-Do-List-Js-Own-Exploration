const dels = document.getElementById("del");
const crt = document.getElementById("crt");
const upd = document.getElementById("upd");
const hold = document.getElementById("hold");
const entry = document.getElementById("entry");

const tasks = JSON.parse(localStorage.getItem("global")) || [];

let select = null;

crt.addEventListener("click",() => {
    const createli = document.createElement("li");
    const taskss = {
        tsk:entry.value
    }
    tasks.push(taskss);
    createli.append(entry.value);
    hold.appendChild(createli);


    createli.addEventListener("click",() => {
        document.querySelectorAll("#hold li").forEach(li => {
            li.classList.remove("selected");
        });
        select = createli;
        console.log(select)
        createli.classList.add("selected");
    })

    

});

function show(){
    tasks.forEach(taskk => {
        const createli = document.createElement("li");
        createli.append(taskk.tsk);
        hold.appendChild(createli);

        createli.addEventListener("click",() => {
            document.querySelectorAll("#hold li").forEach(lis => {
                lis.classList.remove("selected");
                
            });
            select = createli;
            console.log(select)
            createli.classList.add("selected");

        })
        
        // dels.addEventListener("click",() => {
        //     tasks.remove(select[0])

        //     localStorage.setItem("global",JSON.stringify(tasks));
        // })
        
    })
}
dels.addEventListener("click",() => {
    if(select){
        const index = [...hold.children].indexOf(select);

        tasks.splice(index,1);

        select.remove()

        localStorage.setItem("global",JSON.stringify(tasks));

        select = null;

    }
    
})
show()