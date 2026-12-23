let body =document.querySelector('body');
 let sosbutton =  document.querySelector('.sos-button');
 let Cancel = document.querySelector('.Cancel-button');
          sosbutton.addEventListener("click",()=>{
             let emergency = alert("Do you really want to help? If yes, please press the OK button.");
        console.log(emergency);
      });
Cancel.addEventListener("click",() => {
    if(confirm('Are you sure you want to close this page?')){
          window.location.href="../sos-Dashboard/dashboard.html";
         }
});