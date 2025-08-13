<?php
if (isset($_POST['register'])) {
    $username = trim($_POST['username']);
    $password = $_POST['password'];
    $hashedPassword = "";
    $error = "";
    // Storing User and redirecting
    if (validateAndHash($username, $password) && storeUser($username, $hashedPassword) && !$error) {
        header('Location: ../LogInPage/LogInPage.php');
        exit;
    }
}

function storeUser($username, $hashedPassword)
{
    $filePath = '../LogInPage/users.json';
    global $error;
    // Load existing data or init empty array
    if (file_exists($filePath)) {
        $data = json_decode(file_get_contents($filePath), true);
        if (array_key_exists($username, $data)) {
            $error .= "a user with that name already exists. Please Choose a other Name";
            return false;
        }
    } else {
        $data = [];
    }

    $nextId = !empty($data) ? end($data)['user-id'] + 1 : 1;

    // Add the user to data array
    $data[$username] = [
        'user-id' => $nextId,
        //'wins' => "0",
        'username' => $username,
        'password' => $hashedPassword
    ];

    // Encode and save the updated data
    $jsonData = json_encode($data, JSON_PRETTY_PRINT);
    file_put_contents($filePath, $jsonData);
    return true;
}

function validateAndHash($username, $password)
{
    global $error;
    global $hashedPassword;
    // Basic input validation
    if (strlen($username) < 3) {
        if (strlen($password) < 6) {
            $error .= "Username must be at least 3 characters long. and Password must be at least 6 characters long";
            return false;
        } else {
            $error .= "Username must be at least 3 characters long.";
            return false;
        }
    }

    if (strlen($password) < 6) {
        $error .= "<br>Password must be at least 6 characters long.";
    } else {
        //Hashing pass
        $hashedPassword = password_hash($password, PASSWORD_DEFAULT);
        return $hashedPassword;
    }

    //if (!preg_match('/[#$%^&*()+=\-\[\]\';,.\/{}|":<>?~\\\\]/', $password)) {
       // $error .= "and  must contain atleast one special character";
       // return false;
    //}
}

?>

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
        <input type="text" name="username" placeholder="Enter your Username Here" class="inputBox" required/>
    </div>

    <div class="group">
        <span class="userPrompt">Please Enter your Password</span>
        <input type="password" name="password" placeholder="Enter your Password Here" class="inputBox" required/>
    </div>

    <button type="submit" class="submitBox" name="register" style="color: red">Submit</button>
</form>

<?php
global $error;
echo "<p style='text-align: center'>$error</p>";
?>
<script src="LogInPage.js"></script>
</body>
</html>

