const urlParams = new URLSearchParams(window.location.search);
const id = urlParams.get("id");

const infoBlog = document.getElementById("infoBlog");

fetch(`http://gadimovsabir-001-site9.mtempurl.com/api/Students/${id}`)
  .then(res => res.json())
  .then(data => {
    infoBlog.innerHTML = `<div class="card-body">
    <h2 class="card-title text-center mb-2">About Student</h2>
    <ul class="list-group list-group-flush">
        <li class="list-group-item"><strong>Name:</strong> ${data.name}</li>
        <li class="list-group-item"><strong>Surname:</strong> ${data.surname}</li>
        <li class="list-group-item"><strong>Father Name:</strong> ${data.fatherName}</li>
        <li class="list-group-item"><strong>Age:</strong> ${data.age}</li>
        <li class="list-group-item"><strong>Grade:</strong> ${data.grade}</li>
        <li class="list-group-item"><strong>Bio:</strong> ${data.bio}</li>
        <li class="list-group-item"><strong>ProfilPhoto:</strong> <img src="${data.profilePhoto}" class="card-img-top" alt="${data.profilePhoto}"></li>
        
    </ul>
    <div class="d-grid mt-3" style="width: 200px;">
        <a href="/index.html" class="btn btn-primary">Back</a>
    </div>
</div>
      
    `;
  })
  .catch(err => {
    console.error(err)
  });