function Dynamite(key){
    if(slots.children[currSlot].innerText == "D"){
        if(key == "a"){
            DynamiteThrow(200, 3, "l");
        }
        if(key == "d"){
            DynamiteThrow(200, 3, "r");
        }
        if(key == "w"){
            DynamiteThrow(200, 3, "u");
        }
        if(key == "s"){
            DynamiteThrow(200, 3, "d");
        }
        let heldItm = slots.children[currSlot];
        let heldItmAmnt = amounts.children[currSlot];
        if(heldItmAmnt.innerText > 1)
            heldItmAmnt.innerText -= 1;
        else{
            heldItm.innerText = 0;
            heldItm.style.color = 'white';
            heldItmAmnt.innerText = 0;
        }
        return true
    }
}
function DynamiteThrow(speed, dist, dir){
    let playerPosition = pIndex;
    let greyShade = RndmNumb(90, 50);
    let count = -1;
    ReplaceTile(playerPosition, "D", "red");
    const dynamiteInterval = setInterval(() => {
        count++;
        if(dir == "r"){
            if((playerPosition + count) !== world_size - 1 && (playerPosition + count) % world_row !== world_row - 1 &&
            !physicalTiles.includes(tiles[(playerPosition + count) + 1].innerText)){
                ReplaceTile(playerPosition + count, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                ReplaceTile(playerPosition + (count + 1), "D", "red");
            }else{
                setTimeout(() => {
                    DynamiteBlow((playerPosition + count), 100);
                }, speed)
                clearInterval(dynamiteInterval);
            }
        }
        if(dir == "l"){
            if((playerPosition - count) != 0 && (playerPosition - count) % world_row !== 0 &&
            !physicalTiles.includes(tiles[(playerPosition - count) - 1].innerText)){
                ReplaceTile(playerPosition - count, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                ReplaceTile(playerPosition - (count + 1), "D", "red");
            }else{
                setTimeout(() => {
                    DynamiteBlow((playerPosition - count), 100);
                }, speed)
                clearInterval(dynamiteInterval);
            }
        } 
        if(dir == "u"){
            if((playerPosition - (world_row * count)) > world_row - 1 &&
            !physicalTiles.includes(tiles[(playerPosition - (world_row * count)) - world_row].innerText)){
                ReplaceTile(playerPosition - (world_row * count), "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                ReplaceTile(playerPosition - (world_row * (count + 1)), "D", "red");
            }else{
                setTimeout(() => {
                    DynamiteBlow(playerPosition - (world_row * count), 100);
                }, speed)
                clearInterval(dynamiteInterval);
            }
        }
        if(dir == "d"){
            if((playerPosition + (world_row * count)) < (world_size - world_row) &&
            !physicalTiles.includes(tiles[(playerPosition + (world_row * count)) + world_row].innerText)){
                ReplaceTile(playerPosition + (world_row * count), "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                ReplaceTile(playerPosition + (world_row * (count + 1)), "D", "red");
            }else{
                setTimeout(() => {
                    DynamiteBlow(playerPosition + (world_row * count), 100);
                }, speed)
                clearInterval(dynamiteInterval);
            }
        }

        if(count == dist){
            setTimeout(() => {
                if(dir == "r")
                    DynamiteBlow(playerPosition + (count + 1), 100);
                if(dir == "l")
                    DynamiteBlow(playerPosition - (count + 1), 100);
                if(dir == "u")
                    DynamiteBlow(playerPosition - (world_row * (count + 1)), 100);
                if(dir == "d")
                    DynamiteBlow(playerPosition + (world_row * (count + 1)), 100);
            }, speed);
            clearInterval(dynamiteInterval);
        }
    }, speed);
}
function DynamiteBlow(dynamitePosition, speed){
    let counter = 0;
    let explosionTxt = "E";
    let greyShade = RndmNumb(90, 50);
    ReplaceTile(dynamitePosition, explosionTxt, `red`);
    const explosionInterval = setInterval(() => {
        counter++;
        if(counter == 1){
            explosionTxt = "X";
            // RIGHT
            if(dynamitePosition > world_row - 1 && dynamitePosition < (world_size - world_row)){
                if(dynamitePosition % world_row == world_row - 1){
                    ReplaceTile(dynamitePosition - 1, "", `yellow`);
                    ReplaceTile(dynamitePosition + world_row, "", `yellow`);
                    ReplaceTile(dynamitePosition - world_row, "", `orange`);
                    ReplaceTile(dynamitePosition - world_row - 1, "", `orange`);
                    ReplaceTile(dynamitePosition + world_row - 1, "", `orange`);
                }
            }else if(dynamitePosition > 0 && dynamitePosition < (world_size - world_row)){
                ReplaceTile(dynamitePosition - 1, "", `yellow`);
                ReplaceTile(dynamitePosition + world_row, "", `yellow`);
                ReplaceTile(dynamitePosition + world_row - 1, "", `orange`);
            }
            // LEFT
            if(dynamitePosition != 0 && dynamitePosition != (world_size - world_row)){
                if(dynamitePosition % world_row == 0){
                    ReplaceTile(dynamitePosition + 1, "", `yellow`);
                    ReplaceTile(dynamitePosition + world_row, "", `yellow`);
                    ReplaceTile(dynamitePosition - world_row, "", `orange`);
                    ReplaceTile(dynamitePosition - world_row + 1, "", `orange`);
                    ReplaceTile(dynamitePosition + world_row + 1, "", `orange`);
                }
            }else if(dynamitePosition != (world_size - world_row)){
                ReplaceTile(dynamitePosition + 1, "", `yellow`);
                ReplaceTile(dynamitePosition + world_row, "", `yellow`);
                ReplaceTile(dynamitePosition + world_row + 1, "", `orange`);
            }
            // DOWN
            if(dynamitePosition != world_size - 1){
                if(dynamitePosition !== (world_size - world_row)){
                    if(dynamitePosition > (world_size - world_row) && dynamitePosition != world_size - 1){
                        ReplaceTile(dynamitePosition + 1, "", `yellow`);
                        ReplaceTile(dynamitePosition - 1, "", `yellow`);
                        ReplaceTile(dynamitePosition - world_row, "", `orange`);
                        ReplaceTile(dynamitePosition - world_row + 1, "", `orange`);
                        ReplaceTile(dynamitePosition - world_row - 1, "", `orange`);
                    }
                }else{
                    ReplaceTile(dynamitePosition + 1, "", `yellow`);
                    ReplaceTile(dynamitePosition - world_row, "", `orange`);
                    ReplaceTile(dynamitePosition - world_row + 1, "", `orange`);
                }
            }else{
                ReplaceTile(dynamitePosition - 1, "", `yellow`);
                ReplaceTile(dynamitePosition - world_row, "", `orange`);
                ReplaceTile(dynamitePosition - world_row - 1, "", `orange`);
            }
            // CENTER
            if(dynamitePosition > world_row && dynamitePosition % world_row !== 0 && dynamitePosition % world_row !== world_row - 1 && dynamitePosition < (world_size - world_row)){
                ReplaceTile(dynamitePosition + 1, "", `yellow`);
                ReplaceTile(dynamitePosition - 1, "", `yellow`);
                ReplaceTile(dynamitePosition - world_row, "", `yellow`);
                ReplaceTile(dynamitePosition + world_row, "", `yellow`);
                ReplaceTile(dynamitePosition - world_row + 1, "", `orange`);
                ReplaceTile(dynamitePosition - world_row - 1, "", `orange`);
                ReplaceTile(dynamitePosition + world_row + 1, "", `orange`);
                ReplaceTile(dynamitePosition + world_row - 1, "", `orange`); 
            }
        }
        if(counter == 2){
            explosionTxt = "P";
            // RIGHT
            if(dynamitePosition > world_row - 1 && dynamitePosition < (world_size - world_row)){
                if(dynamitePosition % world_row == world_row - 1){
                    ReplaceTile(dynamitePosition - 2, "", `red`);
                    ReplaceTile(dynamitePosition - world_row - 2, "", `red`);
                    ReplaceTile(dynamitePosition - world_row * 2, "", `red`);
                    ReplaceTile(dynamitePosition - world_row * 2 - 1, "", `red`);
                    ReplaceTile(dynamitePosition + world_row * 2 - 1, "", `red`);
                    ReplaceTile(dynamitePosition + world_row * 2 - 2, "", `red`);
                    ReplaceTile(dynamitePosition + world_row * 2, "", `red`);
                    ReplaceTile(dynamitePosition + world_row - 2, "", `red`);
                    ReplaceTile(dynamitePosition - world_row * 2 - 2, "", `red`);
                }
            }else if(dynamitePosition > 0 && dynamitePosition < (world_size - world_row)){
                ReplaceTile(dynamitePosition - 2, "", `red`);
                ReplaceTile(dynamitePosition + world_row - 2, "", `red`);
                ReplaceTile(dynamitePosition + world_row * 2, "", `red`);
                ReplaceTile(dynamitePosition + world_row * 2 - 1, "", `red`);
                ReplaceTile(dynamitePosition + world_row * 2 - 2, "", `red`);
            }
            // LEFT
            if(dynamitePosition != 0 && dynamitePosition != (world_size - world_row)){
                if(dynamitePosition % world_row == 0){
                    ReplaceTile(dynamitePosition + 2, "", `red`);
                    ReplaceTile(dynamitePosition - world_row + 2, "", `red`);
                    ReplaceTile(dynamitePosition + world_row + 2, "", `red`);
                    ReplaceTile(dynamitePosition - world_row * 2 + 2, "", `red`);
                    ReplaceTile(dynamitePosition + world_row * 2 + 2, "", `red`);
                    ReplaceTile(dynamitePosition - world_row * 2 + 1, "", `red`);
                    ReplaceTile(dynamitePosition + world_row * 2 + 1, "", `red`);
                    ReplaceTile(dynamitePosition - world_row * 2, "", `red`);
                    ReplaceTile(dynamitePosition + world_row * 2, "", `red`);
                }
            }else if(dynamitePosition != (world_size - world_row)){
                ReplaceTile(dynamitePosition + 2, "", `red`);
                ReplaceTile(dynamitePosition + world_row + 2, "", `red`);
                ReplaceTile(dynamitePosition + world_row * 2, "", `red`);
                ReplaceTile(dynamitePosition + world_row * 2 + 1, "", `red`);
                ReplaceTile(dynamitePosition + world_row * 2 + 2, "", `red`);
            }
            // DOWN
            if(dynamitePosition != world_size - 1){
                if(dynamitePosition !== (world_size - world_row)){
                    if(dynamitePosition > (world_size - world_row) && dynamitePosition != world_size - 1){
                        ReplaceTile(dynamitePosition + 2, "", `red`);
                        ReplaceTile(dynamitePosition - 2, "", `red`);
                        ReplaceTile(dynamitePosition - world_row + 2, "", `red`);
                        ReplaceTile(dynamitePosition - world_row * 2 + 2, "", `red`);
                        ReplaceTile(dynamitePosition - world_row * 2 + 1, "", `red`);
                        ReplaceTile(dynamitePosition - world_row * 2, "", `red`);
                        ReplaceTile(dynamitePosition - world_row * 2 - 1, "", `red`);
                        ReplaceTile(dynamitePosition - world_row * 2 - 2, "", `red`);
                        ReplaceTile(dynamitePosition - world_row - 2, "", `red`);
                    }
                }else{
                    ReplaceTile(dynamitePosition + 2, "", `red`);
                    ReplaceTile(dynamitePosition - world_row + 2, "", `red`);
                    ReplaceTile(dynamitePosition - world_row * 2 + 2, "", `red`);
                    ReplaceTile(dynamitePosition - world_row * 2 + 1, "", `red`);
                    ReplaceTile(dynamitePosition - world_row * 2, "", `red`);
                }
            }else{
                ReplaceTile(dynamitePosition - 2, "", `red`);
                ReplaceTile(dynamitePosition - world_row - 2, "", `red`);
                ReplaceTile(dynamitePosition - world_row * 2 - 2, "", `red`);
                ReplaceTile(dynamitePosition - world_row * 2 - 1, "", `red`);
                ReplaceTile(dynamitePosition - world_row * 2, "", `red`);
            }
            // CENTER
            if(dynamitePosition > world_row && dynamitePosition % world_row !== 0 && dynamitePosition % world_row !== world_row - 1 && dynamitePosition < (world_size - world_row)){
                ReplaceTile(dynamitePosition + 2, "", `red`);
                ReplaceTile(dynamitePosition - 2, "", `red`);
                ReplaceTile(dynamitePosition - world_row + 2, "", `red`);
                ReplaceTile(dynamitePosition - world_row - 2, "", `red`);
                ReplaceTile(dynamitePosition + world_row + 2, "", `red`);
                ReplaceTile(dynamitePosition + world_row - 2, "", `red`);
                ReplaceTile(dynamitePosition - world_row * 2, "", `red`);
                ReplaceTile(dynamitePosition + world_row * 2, "", `red`);
                ReplaceTile(dynamitePosition - world_row * 2 + 1, "", `red`);
                ReplaceTile(dynamitePosition - world_row * 2 - 1, "", `red`);
                ReplaceTile(dynamitePosition + world_row * 2 + 1, "", `red`);
                ReplaceTile(dynamitePosition + world_row * 2 - 1, "", `red`);

                ReplaceTile(dynamitePosition + world_row * 2 + 2, "", `red`);
                ReplaceTile(dynamitePosition + world_row * 2 - 2, "", `red`);
                ReplaceTile(dynamitePosition - world_row * 2 + 2, "", `red`);
                ReplaceTile(dynamitePosition - world_row * 2 - 2, "", `red`);   
            }
        }
        if(counter > 2 && counter < 8){
            if(dynamitePosition > world_row - 1 && dynamitePosition < (world_size - world_row)){
                if(dynamitePosition % world_row == world_row - 1){
                    ReplaceTileTxt(dynamitePosition - 1, explosionTxt);
                    ReplaceTileTxt(dynamitePosition + world_row, explosionTxt);
                    ReplaceTileTxt(dynamitePosition - world_row, explosionTxt);
                    ReplaceTileTxt(dynamitePosition - world_row - 1, explosionTxt);
                    ReplaceTileTxt(dynamitePosition + world_row - 1, explosionTxt);
                    //
                    ReplaceTileTxt(dynamitePosition - 2, explosionTxt);
                    ReplaceTileTxt(dynamitePosition - world_row - 2, explosionTxt);
                    ReplaceTileTxt(dynamitePosition - world_row * 2, explosionTxt);
                    ReplaceTileTxt(dynamitePosition - world_row * 2 - 1, explosionTxt);
                    ReplaceTileTxt(dynamitePosition + world_row * 2 - 1, explosionTxt);
                    ReplaceTileTxt(dynamitePosition + world_row * 2 - 2, explosionTxt);
                    ReplaceTileTxt(dynamitePosition + world_row * 2, explosionTxt);
                    ReplaceTileTxt(dynamitePosition + world_row - 2, explosionTxt);
                    ReplaceTileTxt(dynamitePosition - world_row * 2 - 2, explosionTxt);
                }
            }else if(dynamitePosition > 0 && dynamitePosition < (world_size - world_row)){
                ReplaceTileTxt(dynamitePosition - 1, explosionTxt);
                ReplaceTileTxt(dynamitePosition + world_row, explosionTxt);
                ReplaceTileTxt(dynamitePosition + world_row - 1, explosionTxt);

                ReplaceTileTxt(dynamitePosition - 2, explosionTxt);
                ReplaceTileTxt(dynamitePosition + world_row - 2, explosionTxt);
                ReplaceTileTxt(dynamitePosition + world_row * 2, explosionTxt);
                ReplaceTileTxt(dynamitePosition + world_row * 2 - 1, explosionTxt);
                ReplaceTileTxt(dynamitePosition + world_row * 2 - 2, explosionTxt);
            }
            if(dynamitePosition != 0 && dynamitePosition != (world_size - world_row)){
                // LEFT
                if(dynamitePosition % world_row == 0){
                    ReplaceTile(dynamitePosition + 1, explosionTxt);
                    ReplaceTile(dynamitePosition + world_row, explosionTxt);
                    ReplaceTile(dynamitePosition - world_row, explosionTxt);
                    ReplaceTile(dynamitePosition - world_row + 1, explosionTxt);
                    ReplaceTile(dynamitePosition + world_row + 1, explosionTxt);
                    //
                    ReplaceTile(dynamitePosition + 2, explosionTxt);
                    ReplaceTile(dynamitePosition - world_row + 2, explosionTxt);
                    ReplaceTile(dynamitePosition + world_row + 2, explosionTxt);
                    ReplaceTile(dynamitePosition - world_row * 2 + 2, explosionTxt);
                    ReplaceTile(dynamitePosition + world_row * 2 + 2, explosionTxt);
                    ReplaceTile(dynamitePosition - world_row * 2 + 1, explosionTxt);
                    ReplaceTile(dynamitePosition + world_row * 2 + 1, explosionTxt);
                    ReplaceTile(dynamitePosition - world_row * 2, explosionTxt);
                    ReplaceTile(dynamitePosition + world_row * 2, explosionTxt);
                }
            }else if(dynamitePosition != (world_size - world_row)){
                ReplaceTile(dynamitePosition + 1, explosionTxt);
                ReplaceTile(dynamitePosition + world_row, explosionTxt);
                ReplaceTile(dynamitePosition + world_row + 1, explosionTxt);
                //
                ReplaceTile(dynamitePosition + 2, explosionTxt);
                ReplaceTile(dynamitePosition + world_row + 2, explosionTxt);
                ReplaceTile(dynamitePosition + world_row * 2, explosionTxt);
                ReplaceTile(dynamitePosition + world_row * 2 + 1, explosionTxt);
                ReplaceTile(dynamitePosition + world_row * 2 + 2, explosionTxt);
            }
            // DOWN
            if(dynamitePosition != world_size - 1){
                if(dynamitePosition !== (world_size - world_row)){
                    if(dynamitePosition > (world_size - world_row) && dynamitePosition != world_size - 1){
                        ReplaceTile(dynamitePosition + 1, explosionTxt);
                        ReplaceTile(dynamitePosition - 1, explosionTxt);
                        ReplaceTile(dynamitePosition - world_row, explosionTxt);
                        ReplaceTile(dynamitePosition - world_row + 1, explosionTxt);
                        ReplaceTile(dynamitePosition - world_row - 1, explosionTxt);
                        //
                        ReplaceTile(dynamitePosition + 2, explosionTxt);
                        ReplaceTile(dynamitePosition - 2, explosionTxt);
                        ReplaceTile(dynamitePosition - world_row + 2, explosionTxt);
                        ReplaceTile(dynamitePosition - world_row * 2 + 2, explosionTxt);
                        ReplaceTile(dynamitePosition - world_row * 2 + 1, explosionTxt);
                        ReplaceTile(dynamitePosition - world_row * 2, explosionTxt);
                        ReplaceTile(dynamitePosition - world_row * 2 - 1, explosionTxt);
                        ReplaceTile(dynamitePosition - world_row * 2 - 2, explosionTxt);
                        ReplaceTile(dynamitePosition - world_row - 2, explosionTxt);
                    }
                }else{
                    ReplaceTile(dynamitePosition + 1, explosionTxt);
                    ReplaceTile(dynamitePosition - world_row, explosionTxt);
                    ReplaceTile(dynamitePosition - world_row + 1, explosionTxt);
                    //
                    ReplaceTile(dynamitePosition + 2, explosionTxt);
                    ReplaceTile(dynamitePosition - world_row + 2, explosionTxt);
                    ReplaceTile(dynamitePosition - world_row * 2 + 2, explosionTxt);
                    ReplaceTile(dynamitePosition - world_row * 2 + 1, explosionTxt);
                    ReplaceTile(dynamitePosition - world_row * 2, explosionTxt);
                }
            }else{
                ReplaceTile(dynamitePosition - 1, explosionTxt);
                ReplaceTile(dynamitePosition - world_row, explosionTxt);
                ReplaceTile(dynamitePosition - world_row - 1, explosionTxt);
                //
                ReplaceTile(dynamitePosition - 2, explosionTxt);
                ReplaceTile(dynamitePosition - world_row - 2, explosionTxt);
                ReplaceTile(dynamitePosition - world_row * 2 - 2, explosionTxt);
                ReplaceTile(dynamitePosition - world_row * 2 - 1, explosionTxt);
                ReplaceTile(dynamitePosition - world_row * 2, explosionTxt);
            }
            // CENTER
            if(dynamitePosition > world_row && dynamitePosition % world_row !== 0 && dynamitePosition % world_row !== world_row - 1 && dynamitePosition < (world_size - world_row)){
                ReplaceTileTxt(dynamitePosition, explosionTxt);
                ReplaceTileTxt(dynamitePosition + 1, explosionTxt);
                ReplaceTileTxt(dynamitePosition - 1, explosionTxt);
                ReplaceTileTxt(dynamitePosition - world_row, explosionTxt);
                ReplaceTileTxt(dynamitePosition + world_row, explosionTxt);
                ReplaceTileTxt(dynamitePosition - world_row + 1, explosionTxt);
                ReplaceTileTxt(dynamitePosition - world_row - 1, explosionTxt);
                ReplaceTileTxt(dynamitePosition + world_row + 1, explosionTxt);
                ReplaceTileTxt(dynamitePosition + world_row - 1, explosionTxt);
                ReplaceTileTxt(dynamitePosition + 2, explosionTxt);
                ReplaceTileTxt(dynamitePosition - 2, explosionTxt);
                ReplaceTileTxt(dynamitePosition - world_row + 2, explosionTxt);
                ReplaceTileTxt(dynamitePosition - world_row - 2, explosionTxt);
                ReplaceTileTxt(dynamitePosition + world_row + 2, explosionTxt);
                ReplaceTileTxt(dynamitePosition + world_row - 2, explosionTxt);
                ReplaceTileTxt(dynamitePosition - world_row * 2, explosionTxt);
                ReplaceTileTxt(dynamitePosition + world_row * 2, explosionTxt);
                ReplaceTileTxt(dynamitePosition - world_row * 2 + 1, explosionTxt);
                ReplaceTileTxt(dynamitePosition - world_row * 2 - 1, explosionTxt);
                ReplaceTileTxt(dynamitePosition + world_row * 2 + 1, explosionTxt);
                ReplaceTileTxt(dynamitePosition + world_row * 2 - 1, explosionTxt);
                ReplaceTileTxt(dynamitePosition + world_row * 2 + 2, explosionTxt);
                ReplaceTileTxt(dynamitePosition + world_row * 2 - 2, explosionTxt);
                ReplaceTileTxt(dynamitePosition - world_row * 2 + 2, explosionTxt);
                ReplaceTileTxt(dynamitePosition - world_row * 2 - 2, explosionTxt);
            }
        }
        if(counter == 3){
            speed *= 2;
            explosionTxt = "L";
        }
        if(counter == 4)
            explosionTxt = "O";
        if(counter == 5)
            explosionTxt = "D";
        if(counter == 6)
            explosionTxt = "E";

        if(counter == 7){
            if(dynamitePosition > world_row - 1 && dynamitePosition < (world_size - world_row)){
                if(dynamitePosition % world_row == world_row - 1){
                    ReplaceTile(dynamitePosition - 2, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                    ReplaceTile(dynamitePosition - world_row - 2, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                    ReplaceTile(dynamitePosition - world_row * 2, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                    ReplaceTile(dynamitePosition - world_row * 2 - 1, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                    ReplaceTile(dynamitePosition + world_row * 2 - 1, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                    ReplaceTile(dynamitePosition + world_row * 2 - 2, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                    ReplaceTile(dynamitePosition + world_row * 2, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                    ReplaceTile(dynamitePosition + world_row - 2, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                    ReplaceTile(dynamitePosition - world_row * 2 - 2, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                }
            }else if(dynamitePosition > 0 && dynamitePosition < (world_size - world_row)){
                ReplaceTile(dynamitePosition - 2, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                ReplaceTile(dynamitePosition + world_row - 2, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                ReplaceTile(dynamitePosition + world_row * 2, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                ReplaceTile(dynamitePosition + world_row * 2 - 1, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                ReplaceTile(dynamitePosition + world_row * 2 - 2, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
            }
            if(dynamitePosition != 0 && dynamitePosition != (world_size - world_row)){
                // LEFT
                if(dynamitePosition % world_row == 0){
                    ReplaceTile(dynamitePosition + 2, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                    ReplaceTile(dynamitePosition - world_row + 2, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                    ReplaceTile(dynamitePosition + world_row + 2, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                    ReplaceTile(dynamitePosition - world_row * 2 + 2, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                    ReplaceTile(dynamitePosition + world_row * 2 + 2, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                    ReplaceTile(dynamitePosition - world_row * 2 + 1, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                    ReplaceTile(dynamitePosition + world_row * 2 + 1, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                    ReplaceTile(dynamitePosition - world_row * 2, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                    ReplaceTile(dynamitePosition + world_row * 2, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                }
            }else if(dynamitePosition != (world_size - world_row)){
                ReplaceTile(dynamitePosition + 2, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                ReplaceTile(dynamitePosition + world_row + 2, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                ReplaceTile(dynamitePosition + world_row * 2, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                ReplaceTile(dynamitePosition + world_row * 2 + 1, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                ReplaceTile(dynamitePosition + world_row * 2 + 2, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
            }
            // DOWN
            if(dynamitePosition != world_size - 1){
                if(dynamitePosition !== (world_size - world_row)){
                    if(dynamitePosition > (world_size - world_row) && dynamitePosition != world_size - 1){
                        ReplaceTile(dynamitePosition + 2, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                        ReplaceTile(dynamitePosition - 2, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                        ReplaceTile(dynamitePosition - world_row + 2, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                        ReplaceTile(dynamitePosition - world_row * 2 + 2, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                        ReplaceTile(dynamitePosition - world_row * 2 + 1, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                        ReplaceTile(dynamitePosition - world_row * 2, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                        ReplaceTile(dynamitePosition - world_row * 2 - 1, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                        ReplaceTile(dynamitePosition - world_row * 2 - 2, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                        ReplaceTile(dynamitePosition - world_row - 2, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                    }
                }else{
                    ReplaceTile(dynamitePosition + 2, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                    ReplaceTile(dynamitePosition - world_row + 2, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                    ReplaceTile(dynamitePosition - world_row * 2 + 2, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                    ReplaceTile(dynamitePosition - world_row * 2 + 1, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                    ReplaceTile(dynamitePosition - world_row * 2, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                }
            }else{
                ReplaceTile(dynamitePosition - 2, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                ReplaceTile(dynamitePosition - world_row - 2, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                ReplaceTile(dynamitePosition - world_row * 2 - 2, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                ReplaceTile(dynamitePosition - world_row * 2 - 1, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                ReplaceTile(dynamitePosition - world_row * 2, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
            }
            // CENTER
            if(dynamitePosition > world_row && dynamitePosition % world_row !== 0 && dynamitePosition % world_row !== world_row - 1 && dynamitePosition < (world_size - world_row)){
                ReplaceTile(dynamitePosition + 2, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                ReplaceTile(dynamitePosition - 2, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                ReplaceTile(dynamitePosition - world_row + 2, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                ReplaceTile(dynamitePosition - world_row - 2, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                ReplaceTile(dynamitePosition + world_row + 2, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                ReplaceTile(dynamitePosition + world_row - 2, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                ReplaceTile(dynamitePosition - world_row * 2, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                ReplaceTile(dynamitePosition + world_row * 2, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                ReplaceTile(dynamitePosition - world_row * 2 + 1, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                ReplaceTile(dynamitePosition - world_row * 2 - 1, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                ReplaceTile(dynamitePosition + world_row * 2 + 1, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                ReplaceTile(dynamitePosition + world_row * 2 - 1, "s", `rgb(${greyShade},${greyShade},${greyShade})`);

                ReplaceTile(dynamitePosition + world_row * 2 + 2, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                ReplaceTile(dynamitePosition + world_row * 2 - 2, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                ReplaceTile(dynamitePosition - world_row * 2 + 2, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                ReplaceTile(dynamitePosition - world_row * 2 - 2, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
            }
        }
        if(counter == 8){
            if(dynamitePosition > world_row - 1 && dynamitePosition < (world_size - world_row)){
                if(dynamitePosition % world_row == world_row - 1){
                    ReplaceTile(dynamitePosition - 1, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                    ReplaceTile(dynamitePosition + world_row, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                    ReplaceTile(dynamitePosition - world_row, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                    ReplaceTile(dynamitePosition - world_row - 1, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                    ReplaceTile(dynamitePosition + world_row - 1, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                }
            }else if(dynamitePosition > 0 && dynamitePosition < (world_size - world_row)){
                ReplaceTile(dynamitePosition - 1, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                ReplaceTile(dynamitePosition + world_row, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                ReplaceTile(dynamitePosition + world_row - 1, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
            }
            if(dynamitePosition != 0 && dynamitePosition != (world_size - world_row)){
                // LEFT
                if(dynamitePosition % world_row == 0){
                    ReplaceTile(dynamitePosition + 1, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                    ReplaceTile(dynamitePosition + world_row, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                    ReplaceTile(dynamitePosition - world_row, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                    ReplaceTile(dynamitePosition - world_row + 1, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                    ReplaceTile(dynamitePosition + world_row + 1, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                }
            }else if(dynamitePosition != (world_size - world_row)){
                ReplaceTile(dynamitePosition + 1, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                ReplaceTile(dynamitePosition + world_row, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                ReplaceTile(dynamitePosition + world_row + 1, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
            }
            // DOWN
            if(dynamitePosition != world_size - 1){
                if(dynamitePosition !== (world_size - world_row)){
                    if(dynamitePosition > (world_size - world_row) && dynamitePosition != world_size - 1){
                        ReplaceTile(dynamitePosition + 1, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                        ReplaceTile(dynamitePosition - 1, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                        ReplaceTile(dynamitePosition - world_row, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                        ReplaceTile(dynamitePosition - world_row + 1, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                        ReplaceTile(dynamitePosition - world_row - 1, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                    }
                }else{
                    ReplaceTile(dynamitePosition + 1, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                    ReplaceTile(dynamitePosition - world_row, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                    ReplaceTile(dynamitePosition - world_row + 1, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                }
            }else{
                ReplaceTile(dynamitePosition - 1, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                ReplaceTile(dynamitePosition - world_row, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                ReplaceTile(dynamitePosition - world_row - 1, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
            }
            // CENTER
            if(dynamitePosition > world_row && dynamitePosition % world_row !== 0 && dynamitePosition % world_row !== world_row - 1 && dynamitePosition < (world_size - world_row)){
                ReplaceTile(dynamitePosition + 1, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                ReplaceTile(dynamitePosition - 1, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                ReplaceTile(dynamitePosition - world_row, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                ReplaceTile(dynamitePosition + world_row, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                ReplaceTile(dynamitePosition - world_row + 1, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                ReplaceTile(dynamitePosition - world_row - 1, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                ReplaceTile(dynamitePosition + world_row + 1, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
                ReplaceTile(dynamitePosition + world_row - 1, "s", `rgb(${greyShade},${greyShade},${greyShade})`);
            }
        }
        if(counter == 9){
            ReplaceTile(dynamitePosition, "s", `rgb(${greyShade},${greyShade},${greyShade})`); 
            clearInterval(explosionInterval);
        }
    }, speed);
}