const params = new URLSearchParams(window.location.search);

const data = {
  firstName: params.get("firstName"),
  secondName: params.get("secondName"),
  fatherName: params.get("fatherName"),
  college: params.get("college"),
  specialization: params.get("specialization"),
  uniId: params.get("uniId"),
  year: params.get("year"),
  studentState: params.get("studentState"),
  email: params.get("email")
};

fetch("/api/generateQR", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(data)
})
.then(res => res.blob())
.then(blob => {
  const img = document.createElement("img");
  img.src = URL.createObjectURL(blob);
  document.getElementById("qrcode").appendChild(img);
  document.getElementById("qrPopup").style.display = "flex";
});

document.getElementById("closePopup").addEventListener("click", () => {
  document.getElementById("qrPopup").style.display = "none";
});