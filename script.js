function insert_Row() {
    let ele = document.getElementById("sampleTable");

    let row = ele.insertRow(0);

    let cell1 = row.insertCell(0);
    cell1.textContent = "New Cell1";

    let cell2 = row.insertCell(1);
    cell2.textContent = "New Cell2";
}