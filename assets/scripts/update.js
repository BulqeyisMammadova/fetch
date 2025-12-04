const urlParams = new URLSearchParams(window.location.search)
const id = urlParams.get('id');

const form = document.getElementById("createForm")

const nameInput = document.getElementById("name")
const surNameInput = document.getElementById("surname")
const fatherNameInput = document.getElementById("fatherName")
const profilePhotoInput = document.getElementById("profilePhoto")
const ageInput = document.getElementById("age")
const gradeInput = document.getElementById("grade")
const bioInput = document.getElementById("bio")


fetch(`http://gadimovsabir-001-site9.mtempurl.com/api/Students/${id}`).then(res => res.json()).then(data => {
    nameInput.value = data.name
    surNameInput.value = data.surname
    fatherNameInput.value = data.fatherName
    profilePhotoInput.value = data.profilePhoto
    ageInput.value = data.age
    gradeInput.value = data.grade
    bioInput.value = data.bio
})


form.addEventListener("submit", (e) => {
    e.preventDefault();

    let name = nameInput.value;
    let surname = surNameInput.value;
    let fatherName = fatherNameInput.value;
    let profilePhoto = profilePhotoInput.value;
    let age = ageInput.value;
    let grade = gradeInput.value;
    let bio = bioInput.value;
    fetch(`http://gadimovsabir-001-site9.mtempurl.com/api/Students/${id}`, {
        method: "PUT",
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
    })
})