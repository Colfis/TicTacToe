<?php
$user = htmlspecialchars($_SERVER['QUERY_STRING']);

$filePath = '../LogInPage/users.json';
if (file_exists($filePath)) {
    $data = json_decode(file_get_contents($filePath), true);
    if (array_key_exists($user, $data)) {
        //$wins = $data[$user]['wins'];
        $user = "Welcome $user"; //u won $wins amount of times";
    } else {
        $user = "error player not found in database";
    }
}

?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8"/>
    <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
    <title>Tic Tac Toe</title>
    <link rel="stylesheet" href="game.css"/>
    <link rel="icon" type="image/x-icon" href="../LogInPage/favicon.png">
</head>
<body>
<div>
    <h1 id="title">Round 1</h1>
    <p id="welcome" style="font-size: 30px"><?= $user ?></p>
    <p id="turn">Your Turn #1</p>

    <div class="board">
        <div
                class="cell"
                id="TopLeft"
                onclick="handleClick('TopLeft')"
                style="border-right: 3px solid white; border-bottom: 3px solid white"
        ></div>
        <div
                class="cell"
                id="TopMiddle"
                onclick="handleClick('TopMiddle')"
                style="
            border-right: 3px solid white;
            border-bottom: 3px solid white;
            border-left: 3px solid white;
          "
        ></div>
        <div
                class="cell"
                id="TopRight"
                onclick="handleClick('TopRight')"
                style="border-left: 3px solid white; border-bottom: 3px solid white"
        ></div>
        <div
                class="cell"
                id="MidLeft"
                onclick="handleClick('MidLeft')"
                style="
            border-top: 3px solid white;
            border-right: 3px solid white;
            border-bottom: 3px solid white;
          "
        ></div>
        <div
                class="cell"
                id="MidMiddle"
                onclick="handleClick('MidMiddle')"
                style="
            border-top: 3px solid white;
            border-right: 3px solid white;
            border-bottom: 3px solid white;
            border-left: 3px solid white;
          "
        ></div>
        <div
                class="cell"
                id="MidRight"
                onclick="handleClick('MidRight')"
                style="
            border-top: 3px solid white;
            border-bottom: 3px solid white;
            border-left: 3px solid white;
          "
        ></div>
        <div
                class="cell"
                id="BotLeft"
                onclick="handleClick('BotLeft')"
                style="border-top: 3px solid white; border-right: 3px solid white"
        ></div>
        <div
                class="cell"
                id="BotMiddle"
                onclick="handleClick('BotMiddle')"
                style="
            border-top: 3px solid white;
            border-right: 3px solid white;
            border-left: 3px solid white;
          "
        ></div>
        <div
                class="cell"
                id="BotRight"
                onclick="handleClick('BotRight')"
                style="border-top: 3px solid white; border-left: 3px solid white"
        ></div>
    </div>
</div>
<button onclick="resetGame()" id="resetBtn" style="color: #00111f; visibility: hidden">Play another Round</button>

<script src="game.js"></script>
</body>
</html>
