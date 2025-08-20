const r = document.querySelector(":root");
const world_size = 400;
const world_row = 25;
r.style.setProperty("--wrld_r", world_row);

const tiles = []
const woodenTiles = ["W"];
const physicalTiles = ["R", "G", "I", "C", "F", "W"];
const collectableTiles = ["i", "P", "A"];
const placableTiles = ["i"];
const unstackableTiles = ["P", "A"];

const world = document.createElement("p");
world.id = "world";
document.body.appendChild(world);
for (let i = 0; i < world_size + 1; i++) {
    let grayShade = RndmNumb(90, 50);
    world.innerHTML += `<span style="color:rgb(${grayShade}, ${grayShade}, ${grayShade});">s</span>`;

    tiles.push(world.children[i]);
}
tiles.pop();
world.lastChild.remove();

NewTile("R", "grey", world_size, "s");
/* NewTile("G", "gold", world_size / 50, "s");
NewTile("I", "lightgrey", world_size / 25, "s");  */
NewTile("C", "#2B2B2B", world_size / 5, "R");
NewTile("W", "orange", world_size / 5, "R");

function NewTile(type, clr, amnt, canReplace) {
    for (let index = 0; index < amnt; index++) {
        let rndmIndex = RndmTile();
        if (world.children[rndmIndex].innerText == canReplace) {
            tiles[rndmIndex].style.color = world.children[rndmIndex].style.color = clr;
            tiles[rndmIndex].innerText = world.children[rndmIndex].innerText = type;
        }
    }
}