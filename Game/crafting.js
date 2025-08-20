Craft();
function Craft(){
    window.addEventListener("keydown", function(e) {
        if(e.key == "c"){
            RecipeCheck([pIndex + 1, pIndex + 2, pIndex + 3, pIndex + 1 - world_row, pIndex + 3 - world_row, pIndex + 2 - world_row * 2],
                ["R", "C", "R", "R", "R", "R"], [pIndex + 2 - world_row, 'F', 'lightgray']);
                        
            RecipeCheck([pIndex + 1, pIndex + 1 - world_row, pIndex + 1 - world_row * 2],
                ["W", "W", "C"], [pIndex + 1 - world_row, 'i', 'orange']);            

            RecipeCheck([pIndex + 1, pIndex + 1 - world_row, pIndex + 1 - world_row * 2, pIndex + 1 - world_row * 3, pIndex - world_row * 3, pIndex + 2 - world_row * 3, pIndex - 1 - world_row * 2, pIndex + 3 - world_row * 2],
                ["W", "W", "W", "W", "W", "W", "W", "W"], [pIndex + 1 - world_row, 'P', 'orange']);   

            RecipeCheck([pIndex + 1, pIndex + 1 - world_row, pIndex + 1 - world_row * 2, pIndex + 1 - world_row * 3, pIndex - world_row * 2, pIndex - world_row * 3, pIndex + 2 - world_row * 2, pIndex + 3 - world_row],
                ["W", "W", "W", "W", "W", "W", "W", "W"], [pIndex + 1 - world_row, 'A', 'orange']);    
        }
    });
}