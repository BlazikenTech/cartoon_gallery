var cartoons=[
    { address:"https://upload.wikimedia.org/wikipedia/en/2/22/Charlie_Brown.png",
        des:"Brown is the principal character of the American comic strip"
 },
 {
    address:"https://upload.wikimedia.org/wikipedia/commons/e/e7/Mickey-Mouse.png",
    des: "Mickey Mouse is an American cartoon character"
 },
 { address:"https://upload.wikimedia.org/wikipedia/en/b/bd/Doraemon_character.png",
 des:"Doraemon is a male robotic cat that travels back in time"
},
{
    address:"https://static.wikia.nocookie.net/crayonshinchan/images/6/6d/SHIN.png/revision/latest?cb=20200609184539",
    des:"Shinnosuke Nohara is 5 years old and goes to kindergarten"
},
{
    address:"https://upload.wikimedia.org/wikipedia/en/5/53/Snoopy_Peanuts.png",
    des:"Snoopy is an anthropomorphic dog in the comic strip"
},
{
    address:"https://www.loudegg.com/wp-content/uploads/2020/10/Hello-Kitty.jpg",
    des:"Kitty White, this girl knows how to sell merch"
},
 
]
var feed= document.getElementById("art-feed");
for( var i=0;i<cartoons.length;i++){
   var feedBox = document.createElement('div');
   feedBox.setAttribute("class","feed-box"); 

   var feedImage= document.createElement('div');
   feedImage.setAttribute("class","feed-image");

   var img=document.createElement("img");
   img.setAttribute("src",cartoons[i].address);

   var feedDes= document.createElement('div');
   feedDes.setAttribute("class","feed-des");
   var text = document.createTextNode(cartoons[i].des)

   feedImage.appendChild(img);
   feedDes.appendChild(text);
   feedBox.appendChild(feedImage);
   feedBox.appendChild(feedDes);
   feed.appendChild(feedBox);
}