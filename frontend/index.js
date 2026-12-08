const users=[
        {
            "name":"John Doe",
            "gender":"Male",
            "image":"john.png"
        },
        {
            "name":"Jane Doe",
            "gender":"Female",
            "image":"jane.png"

        }

    ]

    var curId=0;

   function toggleUser(){
        if(curId==0)
        
            curId=1;
        
        else
        
            curId=0;
        
    const userImage=document.getElementById("userImage");
        userImage.src=users[curId].image;
        const userName=document.getElementById("user-name");
        userName.textContent=users[curId].name;
        const userGender=document.getElementById("user-gender");
        userGender.textContent=users[curId].gender;
    }
   function toggleUser(){

   }
   function randomUser(){
    fetch("https://randomuser.me/api/")
    .then(function(res){
       return res.json();
    })
    .then(function(data){
        const userImage=document.getElementById("userImage");
        userImage.src=data.results[0].picture.medium;

        const userGender=document.getElementById("user-gender");
        userGender.innerText=data.results[0].gender;

        const userName=document.getElementById("user-name");
        userName.innerText=data.results[0].name.first + " " + data.results[0].name.last;
    })
}


