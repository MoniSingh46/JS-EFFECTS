let myForm = document.querySelector('#myfrm');
let inputs = myForm.querySelectorAll('input');
let submitBtn = document.querySelector('button')
//console.log(inputs);
//console.log(submitBtn);

let userData =[];
//after refresh lc data no loss
let lcData= localStorage.getItem("alluserData")
if(lcData!= null){
    userData= JSON.parse(lcData)
}


//inset data in form
myForm.onsubmit=(e)=>{
    e.preventDefault()

    let checkEmail = userData.find((record)=>{
         return record.email== inputs[2].value
    })
  
    if(checkEmail== undefined){
        let data = {
            name: inputs[0].value,
            fatherName: inputs[1].value,
            email: inputs[2].value,
            password: inputs[3].value
        }
        //insert data in array
        userData.push(data)
        //insert data in lc
        localStorage.setItem("alluserData", JSON.stringify(userData));
        swal("Good job!", "You clicked the button!", "success");
      }           
    else{
      swal("Failed!", "You clicked the button!", "warning");
    }   
  }



