<?php
// ربط بالسيرفر و DB
$conn = new mysqli("localhost", "root", "", "chatdb");

// التحقق من الاتصال
if ($conn->connect_error) {
    die("Erreur connexion: " . $conn->connect_error);
}

// استلام الرسالة من JS
$msg = $_POST["msg"];

// حماية بسيطة ضد SQL Injection
$msg = $conn->real_escape_string($msg);

// إدخال الرسالة في قاعدة البيانات
$sql = "INSERT INTO messages (message) VALUES ('$msg')";
if($conn->query($sql) === TRUE){
    echo "Message wselt ✔️";
} else {
    echo "Erreur: " . $conn->error;
}

// غلق الاتصال
$conn->close();
?>
<?php
$conn = new mysqli("localhost", "root", "", "chatdb");

if ($conn->connect_error) {
    die("Erreur connexion: " . $conn->connect_error);
}

$msg = $_POST["msg"];
$msg = $conn->real_escape_string($msg);

// تخزين رسالة المستخدم
$conn->query("INSERT INTO messages (message) VALUES ('$msg')");

// رد تلقائي بسيط
$reply = "Site: Merci pour ton message ➡️ $msg";

// تخزين الرد التلقائي
$conn->query("INSERT INTO messages (message) VALUES ('$reply')");

// عرض الرد
echo $reply;

$conn->close();
?>
