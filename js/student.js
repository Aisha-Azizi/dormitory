const form = document.getElementById("studentForm");
 form.addEventListener("submit", function(event) { 
    document.querySelector(".popup").style.display="block"
     const name = document.getElementById("studentFirstName").value;
      const email = document.getElementById("Email").value;
      document.getElementById("qrcode").innerHTML="";
      const info = `Name: ${name}\nEmail: ${email}`;
      new QRCode(document.getElementById("qrcode"),{
        text:info,
        width:200,
        height:200
      });
    });
  