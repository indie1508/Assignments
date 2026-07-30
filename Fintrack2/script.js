var xValues = ["Income","Expenses"];
var yValues = [0,20,40,60,80,100,120,140,160,180];
var barColors = [ "green","#A20100"];
const chart=new Chart("myChart", {
  type: "bar",
  data: {
    labels: xValues,
    datasets: [{
      backgroundColor: barColors,
      data: [0,0]
    }]
  },
  options: {
    legend: {display: false},
    title: {
      display: true,
      text: "Income v/s Expense"
    }
  }
});
const toggle = document.querySelector(".toggle");

toggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});
const dashboardScreen=document.querySelector('.dashboardscreen')
const dashBoard=document.querySelector('#dashboard')
dashBoard.addEventListener('click',()=>{
  dashboardScreen.style.display='grid'
  setting.style.display='none'
})
const settingScreen=document.querySelector('#setting')
const setting=document.querySelector('.setting-page')
settingScreen.addEventListener('click',()=>{
  setting.style.display='flex'
  dashboardScreen.style.display='none'
})
const addBtn = document.getElementById("addBtn");
const overlay = document.getElementById("overlay");
const closeBtn = document.getElementById("closeBtn");

// Open Popup

addBtn.addEventListener("click", () => {
    overlay.style.display='flex'
});
// Close Popup
closeBtn.addEventListener("click", () => { 
  overlay.style.display='none'   
});

// Form Handling

const form=document.querySelector('form')
const balance=document.querySelector('#balacne')
const income=document.querySelector('#income')
const expense=document.querySelector('#expense')
const total=document.querySelector('#total')
const cards=document.querySelector('.cards')
let transactionDetail=JSON.parse(localStorage.getItem('transaction'))||[]
let updateindex=null
form.addEventListener('submit',(event)=>{
   event.preventDefault()
  //  console.log(event);
   let type=event.target[0].value
   let description=event.target[1].value
   let amount=Number(event.target[2].value)
   let date=event.target[3].value
   let category=event.target[4].value
   if(description.trim()==="" || category.trim()==="" ){
    alert("Please fill the value")
    return
   }
   let obj={
    type,
    description,
    amount,
    date,
    category,
    currency,
    name
   }
  //  console.log(obj.type);
  if(updateindex!==null){
    transactionDetail[updateindex]=obj
    updateindex=null
    localStorage.setItem("transaction",JSON.stringify(transactionDetail))
  }else{
   transactionDetail.push(obj)
   localStorage.setItem("transaction",JSON.stringify(transactionDetail))
  }
   
  //  console.log(transactionDetail);
  
   
   history.total=transactionDetail.length
    if(obj.type==='Expense'){
      history.expense+=amount
      history.balance-=amount
    }else{
      history.income+=amount
      history.balance+=amount
    }
console.log(history);

    chart.data.datasets[0].data = [
    history.income,
    history.expense
    ];

chart.update();
    ui()
 overlay.style.display = "none"; // Close popup
    form.reset();
})
const balanceCard=document.querySelector('#balance')
const incomeCard=document.querySelector('#income')
const expenseCard=document.querySelector('#expense')
const totalCard=document.querySelector('#total')
let history={balance:0,income:0,expense:0,total:0} 
const tableBody=document.querySelector('.table-body')
const ui=()=>{
  // tableBody.style.display='flex'
 tableBody.innerHTML = "";
  transactionDetail.forEach((elem,ind)=>{
    tableBody.innerHTML+=`<div class="transaction-row">
            <p>${elem.date}</p>
            <p class="desc">
                ${elem.description}
            </p>
            <span class="badge">
                ${elem.category}
            </span>
            <p class="expense">
               -${elem.amount}
            </p>
            <div class="actions">
                <i onClick="updateTransaction('${elem.description}')" class="fa-solid fa-pen"></i>
                <i onClick="deleteTransaction('${ind}')" class="fa-solid fa-trash"></i>
            </div>
        </div>`
        console.log(transactionDetail);
        
    balanceCard.innerHTML=`${selectedCurrency}${history.balance}`
    incomeCard.innerHTML=`${selectedCurrency}${history.income}`
    expenseCard.innerHTML=`-${selectedCurrency}${history.expense}`
    totalCard.innerHTML=`${history.total}`
  })
}
//Delete transaction
const deleteTransaction=(index)=>{
     const deletedTransaction = transactionDetail[index];

    if (deletedTransaction.type === "Expense") {
        history.expense -= deletedTransaction.amount;
        history.balance += deletedTransaction.amount;
    } else {
        history.income -= deletedTransaction.amount;
        history.balance -= deletedTransaction.amount;
    }

    history.total--;

    transactionDetail.splice(index, 1);

    localStorage.setItem(
        "transaction",
        JSON.stringify(transactionDetail)
    );

    balanceCard.innerHTML = `${selectedCurrency}${history.balance}`;
    incomeCard.innerHTML = `${selectedCurrency}${history.income}`;
    expenseCard.innerHTML = `-${selectedCurrency}${history.expense}`;
    totalCard.innerHTML = history.total;

    chart.data.datasets[0].data = [
        history.income,
        history.expense
    ];

    chart.update();

    ui();
}
//Update transaction

const updateTransaction=(name)=>{
    overlay.style.display='flex'
    let updatedetail=transactionDetail.find((elem)=>elem.description===name)
    updateindex=transactionDetail.findIndex((elem)=>elem.description===name)
    form[0].value=updatedetail.type
    form[1].value=updatedetail.description
    form[2].value=updatedetail.amount
    form[3].value=updatedetail.date
    form[4].value=updatedetail.category
}
const saveBtn = document.querySelector('.save-btn');
const currency = document.querySelector('#entercurrency');
const name=document.querySelector('#entername')
let selectedCurrency='INR'
let userName=null
saveBtn.addEventListener('click', (event) => {
     selectedCurrency=currency.value
     userName=name.value
     localStorage.setItem('transaction',JSON.stringify(transactionDetail))
     console.log(userName);
});
const reset=document.querySelector('#reset')
  reset.addEventListener("click",()=>{
  transactionDetail.splice(0, transactionDetail.length);
  history.balance=0
history.income=0
history.expense=0
history.total=0
  localStorage.setItem('transaction',JSON.stringify(transactionDetail))
  balanceCard.innerHTML = `${selectedCurrency}${history.balance}`;
  incomeCard.innerHTML = `${selectedCurrency}${history.income}`;
  expenseCard.innerHTML = `-${selectedCurrency}${history.expense}`;
  totalCard.innerHTML = history.total;
  ui()
})