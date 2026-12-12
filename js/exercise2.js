function showChoice(choice){
    if (choice === true) {
        alert("You chose to continue.");
    } else {
        alert("You cancelled.");
    }
}
    function user_input(msg) {
    const choice = confirm(msg);
    showChoice(choice);
}