function checkEligibility() {

    let age = Number(document.getElementById("age").value);

    let result = document.getElementById("result");

    if(age==""){
        result.innerHTML="Please enter your age.";
        result.style.color="red";
    }
    else if(age<0){
        result.innerHTML="Age cannot be negative.";
        result.style.color="red";
    }
    else if(age<18){
        result.innerHTML="❌ Not eligible to vote.";
        result.style.color="red";
    }
    else{
        result.innerHTML="✅ Eligible to vote.";
        result.style.color="green";
    }

}