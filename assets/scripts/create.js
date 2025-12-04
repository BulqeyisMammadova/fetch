const form = document.getElementById("createForm")

const nameInput = document.getElementById("name")
const surNameInput = document.getElementById("surname")
const fatherNameInput = document.getElementById("fatherName")
const profilePhotoInput = document.getElementById("profilePhoto")
const ageInput = document.getElementById("age")
const gradeInput = document.getElementById("grade")
const bioInput = document.getElementById("bio")






form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (nameInput.value.length < 2) {
        alert("Name must be at least 3 characters");
        return;
    }
    if (surNameInput.value.length <= 5) {
        alert("Surname must be at least 5 characters");
        return;
    }
    if (fatherNameInput.value.length < 2) {
        alert("FatherName must be at least 3 characters");
        return;
    }
    if (+ageInput.value < 0) {
        alert("Age must be at least 1");
        return;
    }
    if (+gradeInput.value < 0 && +gradeInput.value>=100) {
        alert("The value must be at least 0 and less than 100")
        return;
    }
    if(bioInput.value.length==0){
        alert("Name must be at least 0 characters");
        return;
    }
    


    let name = nameInput.value;
    let surname = surNameInput.value;
    let fatherName = fatherNameInput.value;
    let profilePhoto = profilePhotoInput.value;
    let age = ageInput.value;
    let grade = gradeInput.value;
    let bio = bioInput.value;

    fetch("http://gadimovsabir-001-site9.mtempurl.com/api/Students", {
        method: "POST",
        body: JSON.stringify({
            name,
            surname,
            fatherName,
            profilePhoto,
            age,
            grade,
            bio
        }),
        headers: { 'Content-Type': 'application/json', }
    }).then(res => {
        if (res.ok) {
            window.location.href = "/index.html"
        }
    }).catch(er => {
        console.error(er)
    })

})