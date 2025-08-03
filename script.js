window.onload = function() {
    var canvas = document.createElement('canvas'); // <= FIXED HERE (was ":")
    canvas.width = 900;
    canvas.height = 600;
    canvas.style.border = "1px solid";
    document.body.appendChild(canvas);
}
