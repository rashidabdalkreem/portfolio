document.querySelector("form").addEventListener("submit",function(e){ e.preventDefault();
    const email = document.querySelector("input[type=email]").value;
    const password=document.querySelector("input[type=password").value;
    if(email===""|| password ===""){
        alert("الرجاء ملئ جميع الحقول!")}
        else{
           window.location.href="dashboard.html";
        }
    })