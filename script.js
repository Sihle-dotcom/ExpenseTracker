function balance(){
    //capture input data
    let amountBal = document.getElementById("balance").value;
    //check validation before display
    if(amountBal === ""){
        document.getElementById("balanceDisplay").textContent= "Please enter amount";
    } else if(amountBal < 0) {
        document.getElementById("balanceDisplay").textContent= "Error";
    } else {
        //display
        document.getElementById("balanceDisplay").textContent= amountBal;
    } 
}

function addExpense(){
    let expAmount = document.getElementById("amount").value;
    let desc = document.getElementById("description").value;
    let cat = document.getElementById("category").value;

    document.getElementById("amountErr").textContent = "";
    document.getElementById("descErr").textContent = "";
    

    if(expAmount === ""){
        document.getElementById("amountErr").textContent= "Please enter amount";
    } else if(expAmount < 0){
        document.getElementById("amountErr").textContent= "Error";
    } else if(desc === ""){
        document.getElementById("descErr").textContent= "Please enter description";
    } else {
      let newList = document.createElement("li");
      newList.textContent = `amount ${expAmount} description ${desc} category ${cat}`;
      let expList = document.getElementById("expenseList");
      expList.appendChild(newList);

      let runningBal = document.getElementById("balanceDisplay").textContent;
      let expCurrAmount = runningBal - expAmount;

      document.getElementById("balanceDisplay").textContent= expCurrAmount;

      document.getElementById("amount").value = "";
      document.getElementById("description").value = "";
      document.getElementById("category").value = "";
      
    }
    
}