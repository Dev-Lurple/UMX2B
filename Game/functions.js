function RndmTile(){
    return Math.floor(Math.random() * (world_size - 1));
}
function ReplaceTile(index, value, clr){
    tiles[index].innerText = world.children[index].innerText = value;
    tiles[index].style.color = world.children[index].style.color = clr;
}
function ReplaceTileTxt(index, value){
    tiles[index].innerText = world.children[index].innerText = value;
}
function ReplaceTileClr(index, clr){
    tiles[index].style.color = world.children[index].style.color = clr;
}
function RndmNumb(max, min){
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
function ElmCreate(type, id_, parent, txt){
    const elm = document.createElement(type);
    if(id_)
        elm.id = id_;
    if(txt != null)
        elm.innerText = txt;
    parent.appendChild(elm);

    return elm;
}
function RecipeCheck(pointsIndx = [], recipe = [], output = []){
    let recipeFound = false;
    for (let i = 0; i < pointsIndx.length; i++) {
        if(tiles[pointsIndx[i]].innerText == recipe[i]){
            recipeFound = true;
        }else{
            recipeFound = false;
            break;
        }
    }
    if(recipeFound){
        const grayShade = RndmNumb(90, 50);
        for (let i = 0; i < pointsIndx.length; i++) {
            // Replace All The Materials Back To Ground
            ReplaceTile(pointsIndx[i], 's', `rgb(${grayShade}, ${grayShade}, ${grayShade})`);                
        }
        // Craft The New Item
        ReplaceTile(output[0], output[1], output[2]);                
    }
}
function LightUp(indx){
    world.children[indx].classList.add("lit");
}