document.getElementById("ownerForm").addEventListener("submit",function(e){
    e.preventDefault();
    const name=document.getElementById("ownerName").value.trim();
    if(!name)return;
    sessionStorage.setItem("anStorxDemoOwner","true");
    sessionStorage.setItem("anStorxDemoOwnerName",name);
    location.href="admin.html";
});
