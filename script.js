document.getElementById("appointmentForm").addEventListener("submit", function(e){
    e.preventDefault();

    let inputs = this.querySelectorAll("input, select");
    let data = {};
    inputs.forEach(el => {
        let label = el.previousElementSibling ? el.previousElementSibling.innerText : el.name;
        data[label] = el.value;
    });

    let output = "<ul>";
    for (let key in data) {
        output += `<li><b>${key}:</b> ${data[key]}</li>`;
    }
    output += "</ul>";

    document.getElementById("modalBody").innerHTML = output;

   
    let myModal = new bootstrap.Modal(document.getElementById('dataModal'));
    myModal.show();
});
