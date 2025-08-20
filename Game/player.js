let pIndex;

// TESTING
let lightsOn = true;
// TESTING

(function() {
    pIndex = Math.floor(Math.random() * world.children.length);

    if(tiles[pIndex].innerText != "s"){
        tiles[pIndex].innerText = "s";
        const greyShade = RndmNumb(90, 50);
        ReplaceTileClr(pIndex, `rgb(${greyShade},${greyShade},${greyShade})`)
    }

    world.children[pIndex].style.color = "white";
    world.children[pIndex].innerText = "p";
})();
//
window.addEventListener("keydown", function(e){
    if(e.key == "a"){
        if(pIndex !== 0 && pIndex % world_row !== 0 &&
            !physicalTiles.includes(tiles[pIndex - 1].innerText)){
            pIndex--;
            if(Dynamite(e.key)){
                pIndex++;
            }else
                ReplaceTile(pIndex + 1, tiles[pIndex + 1].innerText, tiles[pIndex + 1].style.color);
            if(Build(pIndex)){
                Build(pIndex)
                pIndex++
            }else
                ReplaceTile(pIndex + 1, tiles[pIndex + 1].innerText, tiles[pIndex + 1].style.color);
            Collect();
        }
        else if(pIndex % world_row !== 0){
            Mine(pIndex - 1);
        }
    }
    if(e.key == "d"){
        if(pIndex !== world_size - 1 && pIndex % world_row !== world_row - 1 &&
            !physicalTiles.includes(tiles[pIndex + 1].innerText)){
            pIndex++;
            if(Dynamite(e.key)){
                pIndex--;
            }else
                ReplaceTile(pIndex - 1, tiles[pIndex - 1].innerText, tiles[pIndex - 1].style.color);
            if(Build(pIndex)){
                Build(pIndex)
                pIndex--;
            }else
                ReplaceTile(pIndex - 1, tiles[pIndex - 1].innerText, tiles[pIndex - 1].style.color);
            Collect();
        }else if(pIndex % world_row !== world_row - 1){
            Mine(pIndex + 1);
        }
    }
    if(e.key == "w"){
        if(pIndex > world_row - 1 && !physicalTiles.includes(tiles[pIndex - world_row].innerText)){
            pIndex -= (world_row + (pIndex % world_row)) - (pIndex % world_row);
            if(Dynamite(e.key)){
                pIndex += (world_row + (pIndex % world_row)) - (pIndex % world_row);
            }else
                ReplaceTile(pIndex + world_row, tiles[pIndex + world_row].innerText, tiles[pIndex + world_row].style.color);
            if(Build(pIndex)){
                Build(pIndex);
                pIndex += (world_row + (pIndex % world_row)) - (pIndex % world_row);
            }else
                ReplaceTile(pIndex + world_row, tiles[pIndex + world_row].innerText, tiles[pIndex + world_row].style.color);
            Collect();
        }else if (pIndex > world_row - 1){
            Mine(pIndex - world_row);
        }
    }
    if(e.key == "s"){
        if(pIndex < (world_size - world_row) && !physicalTiles.includes(tiles[pIndex + world_row].innerText)){
            pIndex += (world_row + (pIndex % world_row)) - (pIndex % world_row);
            if(Dynamite(e.key)){
                pIndex -= (world_row + (pIndex % world_row)) - (pIndex % world_row);;
            }else
                ReplaceTile(pIndex - world_row, tiles[pIndex - world_row].innerText, tiles[pIndex - world_row].style.color);
            if(Build(pIndex)){
                Build(pIndex)
                pIndex -= (world_row + (pIndex % world_row)) - (pIndex % world_row);;
            }else
                ReplaceTile(pIndex - world_row, tiles[pIndex - world_row].innerText, tiles[pIndex - world_row].style.color);
            Collect();
        }else if(pIndex < (world_size - world_row)){
            Mine(world_row + pIndex);
        }
    }
    //
    world.children[pIndex].style.color = "white";
    world.children[pIndex].innerText = "p";
    //
    for (let i = 0; i < tiles.length; i++) 
        if(world.children[i].classList.contains("lit"))
            world.children[i].classList.remove("lit");
    //
    GetSight();
    ApplySight();
    // TESTING
    if(e.key == " "){
        lightsOn = true;
    }
    if(e.ctrlKey){
        lightsOn = false;
    }
    // TESTING 
});
GetSight();
ApplySight();
function GetSight(){
    if(pIndex > world_row - 1 && pIndex < (world_size - world_row)){
        // RIGHT
        if(pIndex % world_row == world_row - 1){
            LightUp(pIndex - 1);
            LightUp(pIndex + world_row);
            LightUp(pIndex - world_row);
            LightUp(pIndex - world_row - 1);
            LightUp(pIndex + world_row - 1);
        } 
    }else if(pIndex > 0 && pIndex < (world_size - world_row)){
        LightUp(pIndex - 1);
        LightUp(pIndex + world_row);
        LightUp(pIndex + world_row - 1);
    }
    if(pIndex != 0 && pIndex != (world_size - world_row)){
        // LEFT
        if(pIndex % world_row == 0){
            LightUp(pIndex + 1);
            LightUp(pIndex + world_row);
            LightUp(pIndex - world_row);
            LightUp(pIndex - world_row + 1);
            LightUp(pIndex + world_row + 1);
        }
        // UP
        if(pIndex < world_row && pIndex < world_row - 1){
            LightUp(pIndex + 1);
            LightUp(pIndex - 1);
            LightUp(pIndex + world_row);
            LightUp(pIndex + world_row + 1);
            LightUp(pIndex + world_row - 1);
        }
    }else if(pIndex != (world_size - world_row)){
        LightUp(pIndex + 1);
        LightUp(pIndex + world_row);
        LightUp(pIndex + world_row + 1);
    }
    // DOWN
    if(pIndex != world_size - 1){
        if(pIndex !== (world_size - world_row)){
            if(pIndex > (world_size - world_row) && pIndex != world_size - 1){
                LightUp(pIndex + 1);
                LightUp(pIndex - 1);
                LightUp(pIndex - world_row);
                LightUp(pIndex - world_row + 1);
                LightUp(pIndex - world_row - 1);
            }
        }else{
            LightUp(pIndex + 1);
            LightUp(pIndex - world_row);
            LightUp(pIndex - world_row + 1);
        }
    }else{
        LightUp(pIndex - 1);
        LightUp(pIndex - world_row);
        LightUp(pIndex - world_row - 1);
    }
    
    // CENTER
    if(pIndex > world_row && pIndex % world_row !== 0 && pIndex % world_row !== world_row - 1 && pIndex < (world_size - world_row)){
        LightUp(pIndex + 1);
        LightUp(pIndex - 1);
        LightUp(pIndex + world_row);
        LightUp(pIndex + world_row + 1);
        LightUp(pIndex + world_row - 1);
        LightUp(pIndex - world_row);
        LightUp(pIndex - world_row + 1);
        LightUp(pIndex - world_row - 1);
    }
}
function ApplySight(){
    for (let i = 0; i < tiles.length; i++) {
        if(lightsOn){
            if(world.children[i].classList.contains("lit"))
               world.children[i].style.color = tiles[i].style.color;
            else if (world.children[i].innerText != "p")
                world.children[i].style.color = "transparent";
        }else if(world.children[i].innerText != "p"){
             world.children[i].style.color = tiles[i].style.color;
        }
    }
}
function Mine(indx){
    if(slots.children[currSlot].innerText == "P" && !woodenTiles.includes(tiles[indx].innerText) || 
    slots.children[currSlot].innerText == "A" && woodenTiles.includes(tiles[indx].innerText)){
        // Collect Item
        let itmSlot = MatchesChildTxt(slots, tiles[indx].innerText);
        if (itmSlot.found) {
            slots.children[itmSlot.index].innerText = tiles[indx].innerText;
            amounts.children[itmSlot.index].innerText = Number(amounts.children[itmSlot.index].innerText) + 1;
        } else {
            slots.children[itmSlot.index].style.color = tiles[indx].style.color;
            slots.children[itmSlot.index].innerText = tiles[indx].innerText;
            amounts.children[itmSlot.index].innerText = Number(amounts.children[itmSlot.index].innerText) + 1;
        }

        let greyShade = RndmNumb(90, 50);
        ReplaceTile(indx, "s",`rgb(${greyShade},${greyShade},${greyShade})`);

        if(amounts.children[currSlot].innerText == 1){
            slots.children[currSlot].innerText = '0';
            slots.children[currSlot].style.color = 'white';
        }
        amounts.children[currSlot].innerText -= 1;
    }
}

function MatchesChildTxt(parentElement, targetText) {
    const children = Array.from(parentElement.children);

    for (let i = 0; i < children.length; i++) {
        if (children[i].innerText.trim() === targetText && !unstackableTiles.includes(children[i].innerText)){
            return {
                found: true,
                index: i
            };
        }
    }

    for (let i = 0; i < children.length; i++) {
        if (children[i].innerText.trim() === "0") {
            return {
                found: false,
                index: i
            };
        }
    }

    return {
        found: false,
        index: -1
    };
}

function Build(plceIndx){
    let heldItm = slots.children[currSlot];
    let heldItmAmnt = amounts.children[currSlot];
    if(physicalTiles.includes(heldItm.innerText) && tiles[pIndex].innerText != heldItm.innerText ||
    placableTiles.includes(heldItm.innerText) && tiles[pIndex].innerText != heldItm.innerText){
        ReplaceTile(plceIndx, heldItm.innerText, heldItm.style.color);
        if(heldItmAmnt.innerText > 1)
            heldItmAmnt.innerText -= 1;
        else{
            heldItm.innerText = 0;
            heldItm.style.color = 'white';
            heldItmAmnt.innerText = 0;
        }
        return true;
    }
}
function Collect(){
    if(collectableTiles.includes(tiles[pIndex].innerText)){
        // Collect Item
        let itmSlot = MatchesChildTxt(slots, tiles[pIndex].innerText);
        if (itmSlot.found) {
            slots.children[itmSlot.index].innerText = tiles[pIndex].innerText;
            amounts.children[itmSlot.index].innerText = Number(amounts.children[itmSlot.index].innerText) + 1;
        } else {
            slots.children[itmSlot.index].style.color = tiles[pIndex].style.color;
            slots.children[itmSlot.index].innerText = tiles[pIndex].innerText;
            if(unstackableTiles.includes(tiles[pIndex].innerText))
                amounts.children[itmSlot.index].innerText = Number(amounts.children[itmSlot.index].innerText) + 8;
            else
                amounts.children[itmSlot.index].innerText = Number(amounts.children[itmSlot.index].innerText) + 1;
        }

        let greyShade = RndmNumb(90, 50);
        tiles[pIndex].innerText = 's';
        tiles[pIndex].style.color = `rgb(${greyShade},${greyShade},${greyShade})`;
    }
}