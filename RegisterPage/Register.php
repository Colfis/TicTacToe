<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="ie=edge">
    <title>Colins Register Page</title>
    <link rel="stylesheet" href="loginStyle.css">
    <link rel="icon" type="image/x-icon" href="favicon.png">
</head>
<body>
<h1 id="title">Colins Register Page</h1>
<form action="" method="post">
    <div class="group">
        <span class="userPrompt">Please Enter your Username</span>
        <input type="text" name="username" placeholder="Enter your Username Here" class="inputBox" required />
    </div>

    <div class="group">
        <span class="userPrompt">Please Enter your Password</span>
        <input type="password" name="password" placeholder="Enter your Password Here" class="inputBox" required />
    </div>

    <button type="submit" class="submitBox"  name="register" style="color: red">Submit</button>
</form>

<script src="LogInPage.js"></script>
</body>
</html>

<?php
if (isset($_POST['register'])) {
    $username = trim($_POST['username']);
    $password = $_POST['password'];
    $error = "";
    // Basic input validation
    if (strlen($username) < 3) {
        echo  "<p style='text-align: center'>Username must be at least 3 characters long.</p><br>";
        die();
    } else if (strlen($password) < 6) {
        echo "<p style='text-align: center'>Password must be at least 6 characters long.</p><br>";
        die();
    }

    // Hash password
    $hashedPassword = password_hash($password, PASSWORD_DEFAULT);

    // Storing User
    storeUser($username, $hashedPassword);
    echo "<p style='text-align: center'>User registered successfully.</p>";
}

function storeUser($username, $hashedPassword) {
    // Define the file path
    $filePath = '../LogInPage/users.json';

    if (file_exists($filePath)) {
        $data = json_decode(file_get_contents($filePath), true);
    } else {
        $data = [];
    }

    $nextId = !empty($data) ? end($data)['id'] + 1 : 1;

    // Store User
    $data[] = [
        'user-id' => $nextId,
        'username' => $username,
        'password' => $hashedPassword
    ];

    // Write the updated data to  file
    file_put_contents($filePath, json_encode($data, JSON_PRETTY_PRINT));
}
?>
