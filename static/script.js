function nextPage(pageNumber){

    document
        .getElementById("page1")
        .classList.add("hidden");

    document
        .getElementById("page2")
        .classList.remove("hidden");
}



/* =========================
   PAGE 2
========================= */

function createAlternativeTable(){

    let count =
        document.getElementById("altCount").value;

    let table =
        document.getElementById("altTable");

    table.innerHTML = "";

    let header =
        "<tr><th>S.No</th><th>Name</th></tr>";

    table.innerHTML += header;

    for(let i=1; i<=count; i++){

        let row =

        `
        <tr>

            <td>${i}</td>

            <td>
                <input type="text"
                       placeholder="Alternative ${i}">
            </td>

        </tr>
        `;

        table.innerHTML += row;
    }
}



function createCriteriaTable(){

    let count =
        document.getElementById("criteriaCount").value;

    let table =
        document.getElementById("criteriaTable");

    table.innerHTML = "";

    let header =

    `
    <tr>

        <th>S.No</th>

        <th>Name</th>

        <th>Type</th>

        <th>L</th>

        <th>M</th>

        <th>U</th>

    </tr>
    `;

    table.innerHTML += header;

    for(let i=1; i<=count; i++){

        let row =

        `
        <tr>

            <td>${i}</td>

            <td>
                <input type="text"
                       placeholder="Criteria ${i}">
            </td>

            <td>
                <select>

                    <option>+</option>

                    <option>-</option>

                </select>
            </td>

            <td>
                <input type="number"
                       step="0.001">
            </td>

            <td>
                <input type="number"
                       step="0.001">
            </td>

            <td>
                <input type="number"
                       step="0.001">
            </td>

        </tr>
        `;

        table.innerHTML += row;
    }
}



/* =========================
   PAGE 3
========================= */

function goToPage3(){

    document
        .getElementById("page2")
        .classList.add("hidden");

    document
        .getElementById("page3")
        .classList.remove("hidden");
}



/* =========================
   LOAD SCALE
========================= */

function loadScale(){

    let scale =
        document.getElementById("scaleSelect").value;

    let table =
        document.getElementById("scaleTable");

    table.innerHTML = "";

    let header =

    `
    <tr>

        <th>Code</th>

        <th>Linguistic Terms</th>

        <th>L</th>

        <th>M</th>

        <th>U</th>

    </tr>
    `;

    table.innerHTML += header;


    /* FIVE POINT SCALE */

    if(scale == "five"){

        let data = [

            [1,"Very Low",1,1,3],
            [2,"Low",1,3,5],
            [3,"Medium",3,5,7],
            [4,"High",5,7,9],
            [5,"Very High",7,9,9]
        ];

        createScaleRows(data);
    }


    /* SIX POINT SCALE */

    else if(scale == "six"){

        let data = [

            [1,"Very Low",1,1,2],
            [2,"Low",1,2,4],
            [3,"Medium Low",2,4,6],
            [4,"Medium",4,6,8],
            [5,"High",6,8,9],
            [6,"Very High",8,9,9]
        ];

        createScaleRows(data);
    }


    /* SEVEN POINT SCALE */

    else if(scale == "seven"){

        let data = [

            [1,"Very Low",1,1,2],
            [2,"Low",1,2,3],
            [3,"Medium Low",2,3,5],
            [4,"Medium",3,5,7],
            [5,"Medium High",5,7,8],
            [6,"High",7,8,9],
            [7,"Very High",8,9,9]
        ];

        createScaleRows(data);
    }


    /* CUSTOM SCALE */

    else if(scale == "custom"){

        addScaleRow();
    }
}



/* =========================
   CREATE DEFAULT SCALE ROWS
========================= */

function createScaleRows(data){

    let table =
        document.getElementById("scaleTable");

    for(let row of data){

        table.innerHTML +=

        `
        <tr>

            <td>${row[0]}</td>

            <td>${row[1]}</td>

            <td>${row[2]}</td>

            <td>${row[3]}</td>

            <td>${row[4]}</td>

        </tr>
        `;
    }
}



/* =========================
   ADD CUSTOM SCALE ROW
========================= */

function addScaleRow(){

    let table =
        document.getElementById("scaleTable");

    let rowCount =
        table.rows.length;

    if(rowCount == 0){

        let header =

        `
        <tr>

            <th>Code</th>

            <th>Linguistic Terms</th>

            <th>L</th>

            <th>M</th>

            <th>U</th>

        </tr>
        `;

        table.innerHTML += header;

        rowCount = 1;
    }

    let row =

    `
    <tr>

        <td>${rowCount}</td>

        <td>
            <input type="text"
                   placeholder="Term">
        </td>

        <td>
            <input type="number">
        </td>

        <td>
            <input type="number">
        </td>

        <td>
            <input type="number">
        </td>

    </tr>
    `;

    table.innerHTML += row;
}



/* =========================
   DELETE SCALE ROW
========================= */

function deleteScaleRow(){

    let table =
        document.getElementById("scaleTable");

    let rowCount =
        table.rows.length;

    if(rowCount > 1){

        table.deleteRow(rowCount - 1);
    }
}



/* =========================
   PAGE 4
========================= */

function goToPage4(){

    document
        .getElementById("page3")
        .classList.add("hidden");

    document
        .getElementById("page4")
        .classList.remove("hidden");
}



/* =========================
   CREATE EXPERT TABLES
========================= */

function createExpertTables(){

    let count =
        parseInt(
            document.getElementById("expertCount").value
        );

    let container =
        document.getElementById("expertTablesContainer");

    container.innerHTML = "";

    for(let e=1; e<=count; e++){

        createSingleExpertTable(e);
    }
}



/* =========================
   SINGLE EXPERT TABLE
========================= */

function createSingleExpertTable(expertNumber){

    let container =
        document.getElementById("expertTablesContainer");

    let altRows =
        document.querySelectorAll("#altTable tr");

    let criteriaRows =
        document.querySelectorAll("#criteriaTable tr");

    let criteriaCount =
        criteriaRows.length - 1;

    let scaleType =
        document.getElementById("scaleSelect").value;

    let maxScale = 9;

    if(scaleType == "five"){

        maxScale = 5;
    }

    else if(scaleType == "six"){

        maxScale = 6;
    }

    else if(scaleType == "seven"){

        maxScale = 7;
    }

    let html =

    `
    <div class="box expertBox">

        <h2>
            Expert ${expertNumber}
        </h2>

        <table>

            <tr>

                <th>Alternatives</th>
    `;


    for(let c=1; c<=criteriaCount; c++){

        let criteriaName =

            criteriaRows[c]
            .cells[1]
            .querySelector("input")
            .value;

        html +=

        `
        <th>${criteriaName}</th>
        `;
    }

    html += `</tr>`;


    for(let a=1; a<altRows.length; a++){

        let altName =

            altRows[a]
            .cells[1]
            .querySelector("input")
            .value;

        html +=

        `
        <tr>

            <td>${altName}</td>
        `;

        for(let c=1; c<=criteriaCount; c++){

            html +=

            `
            <td>

                <input type="number"
                       min="1"
                       max="${maxScale}"
                       placeholder="1-${maxScale}">

            </td>
            `;
        }

        html += `</tr>`;
    }

    html +=

    `
        </table>

    </div>
    `;

    container.innerHTML += html;
}



/* =========================
   ADD EXPERT
========================= */

function addExpert(){

    let currentExperts =
        document.querySelectorAll(".expertBox").length;

    createSingleExpertTable(currentExperts + 1);
}



/* =========================
   REMOVE EXPERT
========================= */

function removeExpert(){

    let experts =
        document.querySelectorAll(".expertBox");

    if(experts.length > 0){

        experts[experts.length - 1].remove();
    }
}



/* =========================
   REVIEW VALUES
========================= */

function reviewExperts(){

    let inputs =
        document.querySelectorAll(
            "#expertTablesContainer input"
        );

    let filled = 0;

    inputs.forEach(input => {

        if(input.value != ""){

            filled++;
        }
    });

    alert(
        "Total Filled Values: " + filled
    );
}



/* =========================
   SAVE VALUES
========================= */

function saveExperts(){

    alert(
        "Expert values saved successfully!"
    );
}



/* =========================
   PAGE 5
========================= */

function goToPage5(){

    document
        .getElementById("page4")
        .classList.add("hidden");

    document
        .getElementById("page5")
        .classList.remove("hidden");

    loadFinalReport();
}



/* =========================
   FINAL REPORT
========================= */

function loadFinalReport(){

    let projectName =
        document.getElementById("projectName").value;

    document
        .getElementById("finalProjectName")
        .innerHTML =
        "Project name: " + projectName;

    document
        .getElementById("currentDate")
        .innerHTML =
        "Date: " + new Date().toLocaleString();



    /* =====================
       SUMMARY
    ===================== */

    let altCount =
        document.querySelectorAll("#altTable tr").length - 1;

    let criteriaCount =
        document.querySelectorAll("#criteriaTable tr").length - 1;

    document
        .getElementById("summaryText")
        .innerHTML =

        "In this study there are " +
        criteriaCount +
        " criteria and " +
        altCount +
        " alternatives ranked using the Fuzzy SAW method.";



    /* =====================
       FINAL CRITERIA TABLE
    ===================== */

    let finalCriteria =
        document.getElementById("finalCriteriaTable");

    finalCriteria.innerHTML =

    `
    <tr>

        <th>Name</th>
        <th>Type</th>
        <th>Weight</th>

    </tr>
    `;

    let criteriaRows =
        document.querySelectorAll("#criteriaTable tr");

    for(let i=1; i<criteriaRows.length; i++){

        let row = criteriaRows[i];

        let name =
            row.cells[1].querySelector("input").value;

        let type =
            row.cells[2].querySelector("select").value;

        let l =
            row.cells[3].querySelector("input").value;

        let m =
            row.cells[4].querySelector("input").value;

        let u =
            row.cells[5].querySelector("input").value;

        finalCriteria.innerHTML +=

        `
        <tr>

            <td>${name}</td>

            <td>${type}</td>

            <td>(${l}, ${m}, ${u})</td>

        </tr>
        `;
    }



    /* =====================
       FINAL SCALE TABLE
    ===================== */

    let scaleTable =
        document.getElementById("finalScaleTable");

    scaleTable.innerHTML =
        document.getElementById("scaleTable").innerHTML;



    /* =====================
       DECISION MATRIX TABLE
    ===================== */

    let decisionTable =
        document.getElementById("decisionMatrixTable");

    decisionTable.innerHTML =

    `
    <tr>

        <th>Alternatives</th>

    </tr>
    `;

    let altRows =
        document.querySelectorAll("#altTable tr");

    for(let i=1; i<altRows.length; i++){

        let altName =
            altRows[i]
            .cells[1]
            .querySelector("input")
            .value;

        decisionTable.innerHTML +=

        `
        <tr>

            <td>${altName}</td>

        </tr>
        `;
    }



    /* =====================
       PLACEHOLDER TABLES
    ===================== */

    createPlaceholderTable("normalizedTable");

    createPlaceholderTable("weightedTable");

    createPlaceholderTable("finalScoreTable");

    createPlaceholderTable("rankingTable");



    /* =====================
       CHART
    ===================== */

    createChart();
}



/* =========================
   PLACEHOLDER TABLES
========================= */

function createPlaceholderTable(tableId){

    let table =
        document.getElementById(tableId);

    table.innerHTML =

    `
    <tr>

        <th>Result</th>

    </tr>

    <tr>

        <td>
            Calculated values will appear here
        </td>

    </tr>
    `;
}



/* =========================
   CHART
========================= */

function createChart(){

    let ctx =
        document.getElementById("resultChart");

    new Chart(ctx, {

        type: 'bar',

        data: {

            labels: [
                "Alternative 1",
                "Alternative 2",
                "Alternative 3"
            ],

            datasets: [{

                label: 'Si Value',

                data: [0.30, 0.25, 0.39]
            }]
        }
    });
}



/* =========================
   DOWNLOAD WORD
========================= */

function downloadWord(){

    alert(
        "Word download feature coming soon!"
    );
}



/* =========================
   DOWNLOAD EXCEL
========================= */

function downloadExcel(){

    alert(
        "Excel download feature coming soon!"
    );
}