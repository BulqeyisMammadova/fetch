
const studentsBody = document.querySelector(".studentsBody")


fetch("http://gadimovsabir-001-site9.mtempurl.com/api/Students").then(res => res.json()).then(data => {
    data.forEach(item => {
        studentsBody.innerHTML += `
                                        <tr>
                                                <th scope="row">${item.id}</th>
                                                <td>${item.name}</td>
                                                <td>${item.surname}</td>
                                                <td>${item.bio}</td>
                                                <td>
                                                <a href="/info.html?id=${item.id}" data-id=${item.id} class="btn btn-info ">Info</a>
                                                <a href="/update.html?id=${item.id}" data-id=${item.id} class="btn btn-warning">Update</a>
                                                <button data-id=${item.id} class="btn btn-danger deleteBtn">Delete</button>

                                                </td>
                                                
                                                
                                            </tr>
        `
    });



    const deleteButtons = document.querySelectorAll(".deleteBtn")
    deleteButtons.forEach(btn => {
        btn.addEventListener("click", (e) => {

            Swal.fire({
                title: "Are you sure?",
                text: "You won't be able to revert this!",
                icon: "warning",
                showCancelButton: true,
                confirmButtonColor: "#3085d6",
                cancelButtonColor: "#d33",
                confirmButtonText: "Yes, delete it!"
            }).then((result) => {
                if (result.isConfirmed) {
                    Swal.fire({
                        title: "Deleted!",
                        text: "Your file has been deleted.",
                        icon: "success"
                    });
                    let id = btn.getAttribute("data-id")
                    fetch(`http://gadimovsabir-001-site9.mtempurl.com/api/Students/${id}`, {
                        method: "DELETE"
                    }).then(res => {
                        if (res.ok) {
                            btn.parentElement.parentElement.remove();
                        }
                    })
                }
            });
        })
    })
}).catch(er => {
    console.log(er);
}).finally(() => {

})