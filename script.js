const updateNameBtn = document.getElementById("updateNameBtn");
const updateRolebtn = document.getElementById("updateRoleBtn");
const profileName = document.getElementById("profileName");
const profileRole = document.getElementById("profileRole");

const toggleStatusBtn = document.getElementById("toggleStatusBtn");
const profileCard = document.getElementById("profileCard");

const changeImageBtn = document.getElementById("changeImageBtn");
const profileimage = document.getElementById("profileImage");

updateNameBtn.addEventListener("click", () => {
   const newName = prompt("Enter a new name:", profileName.textContent.trim());
   
   if (newName !== null && newName.trim() !== ""){
        profileName.textContent = newName;
   }
});

updateRolebtn.addEventListener("click", () => {
    const newRole = prompt("Enter a new Role:", profileRole.textContent.trim());

    if (newRole !== null && newRole.trim() !== "") {
        profileRole.textContent = newRole;
    }
    
});

toggleStatusBtn.addEventListener("click", () => {
    profileCard.classList.toggle("active-status");

});

changeImageBtn.addEventListener("click", () => {
    const newImgUrl = prompt("Enter a new image URL:", profileimage.src);

    if (newImgUrl !== null && newImgUrl.trim() !== "") {
        profileimage.src = newImgUrl.trim();
    }

})