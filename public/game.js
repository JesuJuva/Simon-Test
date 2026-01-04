var gamePattern = [];
var buttonColours = ["red", "blue", "green", "yellow"];
var userClickedPattern = [];
var gameStatus = "Not Started";
var level = 0;
var userIndex = 0;
var randomChosenColor;

//gamePattern.push(randomChosenColor);
console.log("Game Level: " + level);
console.log("User Index: " + userIndex);
console.log("Game Pattern: " + gamePattern);
console.log("User Pattern: " + userClickedPattern);



//Game Start if unstarted and a key pressed.
$(document).on("keypress", function(event){

    if(event.key === "a" && gameStatus === "Not Started"){
        //start game
        gameStatus = "Playing";
        
        //add the sequencenext
        gamePattern.push("red");
        animatePress("red");
        playSound("red");

        //update level
        level += 1;
        $("h1").text("Level " + level);

        console.log("Game Level: " + level);
        console.log("User Index: " + userIndex);
        console.log("Game Pattern: " + gamePattern);
        console.log("User Pattern: " + userClickedPattern);

    }
});

// var audio = new Audio("./sounds/" + randomChosenColor + ".mp3");
// audio.play();

function nextSequence() {
    console.log("nextSequence Called")
    
    var randomNumber = Math.floor(Math.random() * 4);
    var colorChosen = buttonColours[randomNumber];
    
    gamePattern.push(colorChosen);

    animatePress(colorChosen);
    playSound(colorChosen);

    console.log("Game Pattern: " + gamePattern);
    console.log("User Pattern: " + userClickedPattern);

    return randomNumber;

}

// $(document).on("keydown", function(event) {
//     var audio = new Audio("./sounds/" + randomChosenColor + ".mp3");
//     audio.play();
// });

$(".btn").on("click", function (event){
    var userChosenColour = $(event.target).attr("id");
    userClickedPattern.push(userChosenColour);

    playSound(userChosenColour);
    animatePress(userChosenColour);

    var guessOutcome = checkAnswer(userIndex);

    //check to see if user has completed pattern
    if(guessOutcome === "success" && (userIndex + 1) === gamePattern.length){
        setTimeout(function(){
            nextSequence();
            userIndex = 0;
            userClickedPattern = [];
            
            //update level
            level += 1;
            $("h1").text("Level " + level);            
        },1000);
        

    }  else if (guessOutcome === "success" && (userIndex + 1) != gamePattern.length){
     
        userIndex++;
   
    } else if (guessOutcome === "fail") {
    
        console.log("Game OVER!");
        playSound("wrong");
        $("body").addClass("game-over");
        setTimeout(function() {
            $("body").removeClass("game-over");
        }, 100)
        $("h1").text("Press A Key to Start again!");
        startOver();
    
    }

    console.log("Game Level: " + level);
    console.log("User Index: " + userIndex);    
    console.log("Game Pattern: " + gamePattern);
    console.log("User Pattern: " + userClickedPattern);
})

function playSound(sound) {
    var audio = new Audio("./sounds/" + sound + ".mp3");
    audio.play();
}

function animatePress(currentColour){
    $("#" + currentColour).addClass("pressed");
    setTimeout(function(){
        $("#" + currentColour).removeClass("pressed");
    },100);

}

function checkAnswer(currentIndex){
    
    console.log(currentIndex + userClickedPattern[currentIndex] + gamePattern[currentIndex]);

    if (userClickedPattern[currentIndex] === gamePattern[currentIndex]){
        console.log("Success");
        return "success";
    }
    else {
        return "fail";
    }
}

function startOver() {
    level = 0;
    userIndex = 0;
    userClickedPattern = [];
    console.log("Fail - New Game Started");
    gameStatus = "Not Started";
    setTimeout(function (){
        gamePattern = [buttonColours[nextSequence()]];
    }, 500)

}