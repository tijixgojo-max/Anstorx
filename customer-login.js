function sendOTP(){

 const name=document.getElementById("name").value.trim();
 const state=document.getElementById("state").value;
 const city=document.getElementById("city").value.trim();
 const phone=document.getElementById("phone").value.trim();
 const message=document.getElementById("message");

 if(!name||!state||!city||!phone){
  message.textContent="Please complete all details.";
  return;
 }

 if(!/^[0-9]{10}$/.test(phone)){
  message.textContent="Enter a valid 10-digit mobile number.";
  return;
 }

 sessionStorage.setItem("anStorxCustomerName",name);
 sessionStorage.setItem("anStorxCustomerState",state);
 sessionStorage.setItem("anStorxCustomerCity",city);

 document.getElementById("detailsSection").style.display="none";
 document.getElementById("otpSection").style.display="block";

 message.textContent="Demo OTP generated. Enter 123456.";
}

function verifyOTP(){

 const otp=document.getElementById("otp").value.trim();
 const message=document.getElementById("message");

 if(otp!=="123456"){
  message.textContent="Incorrect OTP. Please try again.";
  return;
 }

 sessionStorage.setItem("anStorxEntryPassed","true");

 const params=new URLSearchParams(window.location.search);
 const next=params.get("next");

 if(next==="products"){
  window.location.href="products.html";
 }else{
  window.location.href="index.html";
 }

}
