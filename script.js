let searchedUser = "";
async function createPost() {

    let username =
    document.getElementById("username").value;

    let content =
    document.getElementById("content").value;

    await fetch("/post", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            username,
            content
        })
    });

    loadPosts();
}

async function likePost(id){

    await fetch("/like/" + id,{
        method:"PUT",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({
            username:"Keerthi"
        })
    });

    loadPosts();
}

async function addComment(postId){

    const text =
    document.getElementById("comment-" + postId).value;

    await fetch("/comment",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({
            postId,
            username:"Keerthi",
            text
        })
    });

    alert("Comment Added");
}

async function loadPosts(){

    const res =
    await fetch("/posts");

    const posts =
    await res.json();

    let html = "";

    posts.forEach(post=>{
        html += `
<div class="post">

<h3>${post.username}</h3>

<p>${post.content}</p>

<p>Likes: ${post.likes.length}</p>

<button onclick="likePost('${post._id}')">
Like
</button>

<br><br>

<input
id="comment-${post._id}"
placeholder="Write Comment">

<button onclick="addComment('${post._id}')">
Comment
</button>

</div>
`;

        
    });

    document.getElementById("posts").innerHTML =
    html;
}
async function searchUser() {

    let username =
    document.getElementById("searchUser").value;

    const res =
    await fetch("/user/" + username);

    const user =
    await res.json();

    if(user){

        searchedUser = user.username;

        alert(
            "Username: " + user.username +
            "\nFollowers: " + user.followers.length +
            "\nFollowing: " + user.following.length
        );
    }
    else{
        alert("User not found");
    }
}
async function followUser() {

    if(searchedUser === ""){
        alert("Search a user first");
        return;
    }

    alert("You are now following " + searchedUser);
}

loadPosts();