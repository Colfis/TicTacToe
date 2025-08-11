<?php

if (isset($_POST['submit'])) {
    $user = $_POST['username'];
    $pass = $_POST['password'];
    $path = 'users.json';
    $jsonString = file_get_contents($path);
    $jsonData = json_decode($jsonString, true);
    header("location:../Game/game.html");
    $stuff = array_keys($jsonData);
    if (array_key_exists($user, $jsonData)) {
        if(password_verify($pass, $jsonData[$user]['password'])) {
            echo "<p text-align='center'>Successfully logged in as " . $user . "</p><br>";
            header("location:../Game/game.html");
            exit;
        } else {
            echo "Wrong password or username";
        }
    }};
?>

<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="ie=edge">
    <title>Colins TicTacToe</title>
    <link rel="stylesheet" href="loginStyle.css">
    <link rel="icon" type="image/x-icon" href="favicon.png">
  </head>
  <body>
    <h1 id="title">Colins Tic Tac Toe</h1>
    <form action="" method="post">
      <div class="group">
        <span class="userPrompt">Please Enter your Username</span>
        <input type="text" name="username" placeholder="Enter your Username Here" class="inputBox" required />
      </div>

      <div class="group">
        <span class="userPrompt">Please Enter your Password</span>
        <input type="password" name="password" placeholder="Enter your Password Here" class="inputBox" required />
      </div>


      <button type="submit" class="submitBox" name="submit" style="color: red">Submit</button>

      <a class="submitBox" href="../RegisterPage/Register.php">
          <input type="button"  class="submitBox" value="Register Now!"  style="color: green"></input>
      </a>
    </form>

    <script src="LogInPage.js"></script>
  </body>
</html>