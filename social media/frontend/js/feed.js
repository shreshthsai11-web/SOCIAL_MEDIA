loadPosts();

function loadPosts(){

fetch("http://localhost:5000/api/posts")

.then(res=>res.json())

.then(posts=>{

let html="";

posts.forEach(post=>{

html+=`

<div class="post">

<h3>${post.user.name}</h3>

<p>${post.content}</p>

<button onclick="likePost('${post._id}')">

Like (${post.likes.length})

</button>

</div>

`;

});

document.getElementById("posts").innerHTML=html;

});

}

function createPost(){

fetch("http://localhost:5000/api/posts",{

method:"POST",

headers:{

"Content-Type":"application/json",

"Authorization":localStorage.getItem("token")

},

body:JSON.stringify({

content:content.value

})

})

.then(res=>res.json())

.then(()=>{

location.reload();

});

}

function likePost(id){

fetch(`http://localhost:5000/api/posts/${id}/like`,{

method:"POST",

headers:{

"Authorization":localStorage.getItem("token")

}

})

.then(()=>{

location.reload();

});

}