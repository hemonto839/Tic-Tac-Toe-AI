/*  
    padding: 25px;
    margin: 20px;
        margin means outer boundary 
        padding means inner boundary 

    position absolute: 
   --------------------- 
    element will float above, if one 
    go above rest of the element from behind will come 
    forward 

    elements are float by layer, element 1 will go in layer 1
    element 2 will go layer 2 .. so on 

    position relative: 
    --------------------
    position relative is suppose a tiny box is kept inside 
    another big box now usually suppose it in 2d dimention tiny
    box cannot go out from big box therefore we make the tiny
    box absolute where it goes then float above the box now it 
    can easilly pass the mother box 

    but if we want tiny box to float but not cross the big/
    parent box then, we make parent box position relative
    where tiny box ois absoulute and can float but it does not
    cross the big box area 

    so in a nutshell postition relative is always the mother 
    box

    flex-box
    ------------
    assume a parent that have 3 child
    so by default child will place the child row by row
    when we call the parent display-box as flex, it will
    adjusted and make the childs to fit in single row i mean
    by column

    when we use flex-box there create 2 imaginary axis
        1. TOP - BOTTM -- allign-items (height) 
        2. LEFT - RIGHT -- justified content (width)
    


*/

*{
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html, body{
    width: 100%; 
    height: 100%;
}

#main{
    width: 100%;
    height: 100%;
    /* background-color: antiquewhite; */
    background-image: url(https://i.pinimg.com/736x/b5/df/ba/b5dfba9b703b01200526b930fca8a5c6.jpg);
    background-size: cover;
    background-position: center;
    

}

#car1{
    /* position: absolute; */
    /* top: 50%; */
    height: 100px;
    width: 110px;
    background-color: red;
}
#car2{
    /* position: absolute; */
    height: 100px;
    width: 120px;
    background-color: purple;
}
#car3{
    /* position: absolute; */
    height: 100px;
    width: 130px;
    background-color: green;
}

#box{
    /* position: relative; */
    width: 600px;
    height: 600px;
    background-color: gray;
    display: flex;
    justify-content: space-around; 
    align-items: center;
}

#box1{
    /* position: relative; */
    width: 100px;
    height: 100px;
    background-color: red;
}

#box2{
    /* position: absolute; */
    /* right: 20%; */
    width: 120px;
    height: 110px;
    background-color: yellow;
}
#box3{
    /* position: absolute; */
    /* right: 20%; */
    width: 130px;
    height: 120px;
    background-color: green;
}