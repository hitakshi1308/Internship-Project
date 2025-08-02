//form validation

function validation()
{
    let Phone_Number = document.login.phoneNo.value;

    if(Phone_Number == "" || Phone_Number.length != 10 || isNaN(Phone_Number)){
      alert("Please enter your phone number.");
      document.login.phone.focus();
      return false();
    }
    else{
        window.location.href="product.html";
    }
}
