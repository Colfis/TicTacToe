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
        <input type="text" placeholder="Enter your Username Here" class="inputBox" required />
      </div>

      <div class="group">
        <span class="userPrompt">Please Enter your Password</span>
        <input type="password" placeholder="Enter your Password Here" class="inputBox" required />
      </div>

      <a class="submitBox" href="../RegisterPage/Register.html">
          <input type="button" class="submitBox"  value="Register Now!" style="color: green"></input>
      </a>

      <button type="submit" class="submitBox" style="color: red">Submit</button>
    </form>

    <script src="LogInPage.js"></script>
  </body>
</html>


<?php
/* /*<?php require("register.class.php") ?>
if(isset($_POST['submit'])){
    $user = new RegisterUser($_POST['username'], $_POST['password']);
}*/
?>