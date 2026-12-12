function showWelcome(name) {
    alert("Welcome," + name);
}
function user_input(msg) {
    const name = prompt(msg);
    if (name === null || name.trim() === "") {
        showWelcome("pls enter your valid name");

    }
    showWelcome(name);

}