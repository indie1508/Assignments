const addTask=document.querySelector("form")
const inp=document.querySelector("input")
const allTask=document.querySelector('.allTask')
const main=document.querySelector('main')
const mode=document.querySelector('.mode')
const clear=document.querySelector('.cleartask')
let tasks=JSON.parse(localStorage.getItem("tasks"))||[]
let editIndex = null;
console.log(tasks);
let totalTask=document.querySelector('#totaltask')
let completedTask=document.querySelector('#completed')
let pendingTask=document.querySelector('#pending')
let total=localStorage.getItem("total")
let completed=localStorage.getItem("completed")
let pending=0
let ui=()=>{
     allTask.innerHTML=""
    //  completedTask.innerHTML=completed
    //  totalTask.innerHTML=total
    //  pendingTask.innerHTML=pending
     tasks.forEach((elem,index)=>{
          allTask.innerHTML+=`<div class="showTask">
            <div class="taskinfo">
            <input type="checkbox" class="status">
             <h1 class="detail">${elem}</h1>
           </div>
           <div class="buttons">
           <button id="edit" class="update" onClick="update('${elem}')">Edit</button>
           <button id="delete" class="update" onClick="deleteTask('${index}')">Delete</button>
           </div>`
    })
}
ui()
addTask.addEventListener("submit",(event)=>{
    event.preventDefault()
    // console.log(event);
    let task=event.target[0].value
    if(task.trim()===""){
        alert("please enter the task")
        return
    }
    // console.log(task);
    if(editIndex!==null){
        tasks[editIndex]=inp.value
        editIndex=null
        localStorage.setItem("tasks",JSON.stringify(tasks))
    }else{
       tasks.push(task)
       total++
       totalTask.textContent=total
       localStorage.setItem("total",JSON.stringify(total))
       localStorage.setItem("tasks",JSON.stringify(tasks))
    }
    // console.log(tasks);
    ui();
    addTask.reset();
})
const update=(name)=>{
    let taskIndex = tasks.findIndex((elem) => elem === name);
    editIndex = taskIndex;          
    inp.value = tasks[taskIndex];   
    inp.focus();
}
const deleteTask=(index)=>{
     tasks.splice(index,1)
     --total
     --completed
      totalTask.textContent=total
      localStorage.setItem("completed",completed)
      localStorage.setItem("total",JSON.stringify(total))
      localStorage.setItem("tasks",JSON.stringify(tasks))
     ui()
}
const status=document.querySelectorAll(".status")

status.forEach((checkbox, index) => {
    checkbox.addEventListener("change", () => {
        if (checkbox.checked ) {
            //  console.log(tasks[index], "completed");
            completed++
             console.log(completed);
            completedTask.textContent=completed
            localStorage.setItem("completed",completed)
        }else{
            --completed
            completedTask.textContent=completed
            localStorage.setItem("completed",completed)
        }
    });
});
let toggle=true
mode.addEventListener("click",()=>{
    if(toggle){
        main.style.backgroundColor="black"
        toggle=false
    }else{
        main.style.backgroundColor="white"
        toggle=true
    }
})
clear.addEventListener("click",()=>{
    allTask.innerHTML=""
    localStorage.setItem("tasks","")
})