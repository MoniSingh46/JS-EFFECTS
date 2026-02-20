
//create empty array for store data 
let allUserData = [];


//select document from HTML Code
let regForm = document.querySelector(".Registration-Form");
let allInputs = regForm.querySelectorAll("input");
let textareaEl = regForm.querySelector("textarea");
let regList = document.querySelector(".Registration-list");
let allBtns = regForm.querySelectorAll("button");
//let searchEl = document.querySelector(".searchbar");
//console.log(searchEl);


//coding for check LC is null or not for get data from LC

if (localStorage.getItem("allUserData") != null) {
  let string = localStorage.getItem("allUserData");  //fetch the data through key from LC
  allUserData = JSON.parse(string);// insert data in array in form of object 
}

//coding for insert data in array and lc
regForm.onsubmit = (e) => {
  e.preventDefault();
  let user = {
    name: allInputs[0].value,
    fathername: allInputs[1].value,
    email: allInputs[2].value,
    password: allInputs[3].value,
    address: textareaEl.value
  }
  if (allInputs[0].value != "" &&
    allInputs[1].value != "" &&
    allInputs[2].value != "" &&
    allInputs[3].value != "" &&
    textareaEl.value != "") {

    //  let checkEmail = 

    allUserData.push(user);//insert data in array
    let string = JSON.stringify(allUserData)    //object change into json string   for store data in LC 
    localStorage.setItem("allUserData", string);  // set data in localhost
    swal("Successfully!", "Your registration success!", "success");
    showUserData()  //insert data in table from array  


  }

  else {
    swal("Warning!", "Input fiels are empty!", "warning");
  }
  regForm.reset("");   //use for reset form 
  showUserData();

}
//coding  for insert data in table 
const showUserData = () => {
  regList.innerHTML = "";  //reset for previous data from table
  let object = localStorage.getItem("alluserData");
  let string = JSON.parse(object);
  allUserData.forEach((item, index) => {   //get data from array
    regList.innerHTML += `
        <tr class="text-center">
        <td class="text-nowrap">${index}</td> 
        <td class="text-nowrap">${item.name}</td>    
        <td>${item.name}</td>
        <td>${item.email}</td>
        <td>${item.password}</td>
        <td>${item.address}</td>
        <td class="text-nowrap">
          <button class="btn btn-success p-1 px-1 edit-btn" ><i class="fa-solid fa-pen-to-square"></i></button>
          <button class="btn btn-danger p-1 px-1  del-btn"><i class="fa-solid fa-trash"></i></button>
        </td>
      </tr>
        `  })
  //coding for data deletion
  let AllDelBtn = regList.querySelectorAll(".del-btn");  //select all delete btn
  AllDelBtn.forEach((el, index) =>   //get through element and index
  {
    el.onclick = () => {       //click on btn
      swal({
        title: "Are you sure?",
        text: "Once deleted, you will not be able to recover this imaginary data!",
        icon: "warning",
        buttons: true,
        dangerMode: true,
      })
        .then((willDelete) => {
          if (willDelete) {
            allUserData.splice(index, 1);   //click and delete data from aaray 
            localStorage.setItem("allUserData", JSON.stringify(allUserData)); // dalete  data from lc 
            showUserData();
            swal("Poof! Your imaginary data has been deleted!", {
              icon: "success",
            });
          } else {
            swal("Your imaginary data is safe!");
          }
        });
      // allUserData.splice(index, 1);   //click and delete data from aaray 
      // localStorage.setItem("allUserData", JSON.stringify(allUserData)); // dalete  data from lc 
      // showUserData();
    }
  })
}
showUserData();

// showUserData();
//coding for edit data
let allEditBtn = regList.querySelectorAll(".edit-btn");
allEditBtn.forEach((el, index) => {
  el.onclick = () => {  
    let Tr = el.parentElement.parentElement;  
    let allTd = Tr.querySelectorAll("td"); 
    for ( let i = 1; i < allTd.length - 2; i++) {
      allInputs[i-1].value = allTd[i].innerText;
      console.log(allInputs[i-1]);
    }   
    textareaEl.value = allTd[allTd.length - 2].innerText;
    //console.log(textareaEl.value);
    allBtns[0].classList.add('d-none');
    allBtns[1].classList.remove('d-none');
  // console.log( allBtns[1]);
    allBtns[1].onclick = () => {
      let updateData = {
        name: allInputs[0].value,
        fathername: allInputs[1].value,
        email: allInputs[2].value,
        password: allInputs[3].value,
        textareaEl: allInputs[4].value
      }
     
    }


  }
 
 // showUserData();
})



//coding for search data
let searchEl = document.querySelector(".searchbar");
searchEl.oninput = () => {
  search()
}

const search = () => {
  let value = searchEl.value;
  let Tr = regList.querySelectorAll("tr");
  for (let i = 0; i < Tr.length; i++) {

    let allTd = Tr[i].querySelectorAll("td")
    let name = allTd[1].innerText.toLocaleLowerCase()
    let fathername = allTd[2].innerText.toLocaleLowerCase()
  
    let email = allTd[3].innerText.toLocaleLowerCase()
    let password = allTd[4].innerText.toLocaleLowerCase()
let add = allTd[5].innerText.toLocaleLowerCase()
// alert(add)

    if (name.indexOf(value) != -1) {

      Tr[i].classList.remove('d-none');
    }
    else if (fathername.indexOf(value) != -1) {
      Tr[i].classList.remove('d-none');

    }

    else if (email.indexOf(value) != -1) {
      Tr[i].classList.remove('d-none');

    }

    else if (password.indexOf(value) != -1) {
      Tr[i].classList.remove('d-none');

    }
    else if (add.indexOf(value) != -1) {
      Tr[i].classList.remove('d-none');

    }
    else{
      Tr[i].classList.add('d-none');

    }
  }
}












