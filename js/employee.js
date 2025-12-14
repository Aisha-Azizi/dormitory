document.getElementById("employeeForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const job = document.getElementById("job").value;
  const employeeName = document.getElementById("name").value;

  if (job === "services") {
    // تحويل إلى صفحة متابعة الغرفة مع الاسم بالرابط
    window.location.href = `employeeFollowup.html?employeeName=${encodeURIComponent(employeeName)}`;
  } else {
    alert("تم تسجيل موظف أمن");
  }
});