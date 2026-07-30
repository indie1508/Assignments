var xValues = ["Income","Expenses"];
var yValues = [0,50,100,150,200,250,300,400,450,500];
var barColors = [ "green","#A20100"];
const dashboardbtn=document.querySelector("#dashboard")
const settingbtn=document.querySelector("#setting")
const dashboardDisplay=document.querySelector(".dashboard")
const settingDisplay=document.querySelector(".setting")
const cancel=document.querySelector('#cancel')
const section=document.querySelector('section')
const addTrans=document.querySelector('#add')
new Chart("myChart", {
  type: "bar",
  data: {
    labels: xValues,
    datasets: [{
      backgroundColor: barColors,
      data: yValues
    }]
  },
  options: {
    legend: {display: false},
    title: {
      display: true,
      text: "World Wine Production 2018"
    }
  }
});
const toggle = document.querySelector(".toggle");

toggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});
settingbtn.addEventListener("click",()=>{
    dashboardDisplay.style.display="none"
    settingDisplay.style.display="flex"
})
dashboardbtn.addEventListener("click",()=>{
    dashboardDisplay.style.display="flex"
    settingDisplay.style.display="none"
})
addTrans.addEventListener("click",()=>{
    section.style.display="flex"
})
cancel.addEventListener("click",()=>{
       section.style.display="none"
})