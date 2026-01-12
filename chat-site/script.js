function sendMsg() {
  let message = document.getElementById("msg").value;

  if(message.trim() === "") {
    alert("Ekteb message qbal ma teb3ath");
    return;
  }

  fetch("send.php", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body: "msg=" + encodeURIComponent(message)
  })
  .then(res => res.text())
  .then(data => {
    document.getElementById("rep").innerText = data;
    document.getElementById("msg").value = ""; // تفرّغ الصندوق بعد الإرسال
  })
  .catch(err => {
    console.error(err);
    alert("Erreur fi sending message");
  });
}
function sendMsg() {
    let message = document.getElementById("msg").value;
  
    if(message.trim() === "") {
      alert("Ekteb message qbal ma teb3ath");
      return;
    }
  
    fetch("send.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded"
      },
      body: "msg=" + encodeURIComponent(message)
    })
    .then(res => res.text())
    .then(data => {
      // إضافة الرسالة + الرد للمحادثة
      let chat = document.getElementById("rep");
      chat.innerHTML += "<b>Toi:</b> " + message + "<br>";
      chat.innerHTML += "<b>" + data + "</b><br><br>";
      document.getElementById("msg").value = "";
    })
    .catch(err => {
      console.error(err);
      alert("Erreur fi sending message");
    });
  }
  