function check() {
  let val = document.getElementById("input").value;

  if (val.length > 5) {
    document.getElementById("result").innerText = "✅ Working!";
  } else {
    document.getElementById("result").innerText = "❌ Not Working";
  }
}