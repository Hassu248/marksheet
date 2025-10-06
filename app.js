var userName = prompt("Enter Your Name")
var fName= prompt("Enter your Father name")
var markSheet= +prompt("Enter your marksheet number")
if (markSheet="") {
    alert("bhai marksheet number de ")
}
var group = prompt("Enter your group")
if(group=""){
    alert("Bhai kis group ka hai")
}
var rollNumber= +prompt("Enter your Roll number")
var enrolmentNumber = +prompt("Enter Your Enrolment number")
if(enrolmentNumber==""){
    alert ("bhai Enroll number de ")
}
var collageName=prompt("Ener College Name")
var urduNumber = +prompt("Enter Urdu Marks")
if(urduNumber== " "){
    alert("Bhai apne marks de")
}
else if (urduNumber>=100){
      alert("Your marks must be in under hundred ")
}
else if (urduNumber<=0){
      alert("Your marks must be greater then zero")
}

var englishNumber = +prompt("Enter English Marks")

if(englishNumber== " "){
    alert("Bhai apne marks de")
   
}
else if (englishNumber>=100){
      alert("Your marks must be in under hundred ")
}
else if (englishNumber<=0){
      alert("Your marks must be greater then zero")
}

var islamiyatNumber = +prompt("Enter Islamiyat Marks")
if(islamiyatNumber== " "){
    alert("Bhai apne marks de")
   
}
else if (islamiyatNumber>=100){
      alert("Your marks must be in under hundred ")
}
else if (islamiyatNumber<=0){
      alert("Your marks must be greater then zero")
}

var computerNumber = +prompt("Enter Computer Marks")
if(computerNumber== " "){
    alert("Bhai apne marks de")
   
}
else if (computerNumber>=100){
      alert("Your marks must be in under hundred ")
}
else if (computerNumber<=0){
      alert("Your marks must be greater then zero")
}

var mathNumber = +prompt("Enter Math Marks")
if(mathNumber== " "){
    alert("Bhai apne marks de")
   
}
else if (mathNumber>=100){
      alert("Your marks must be in under hundred ")
}
else if (mathNumber<=0){
      alert("Your marks must be greater then zero")
}

var physicsNumber = +prompt("Enter Physics Marks")
if(physicsNumber== " "){
    alert("Bhai apne marks de")
   
}
else if (physicsNumber>=100){
      alert("Your marks must be in under hundred ")
}
else if (physicsNumber<=0){
      alert("Your marks must be greater then zero")
}

var totalMarks= 600 ;
var obtainMarks= +englishNumber +urduNumber+islamiyatNumber+mathNumber+physicsNumber+computerNumber;
var percantage = obtainMarks*100/totalMarks

if (obtainMarks){
   document.writeln(
    `<div class="container1">
        <table cellpadding="8">
            <tr>
                <th style="text-align: left;">Name :</th>
                <td>${userName}</td>
            </tr>
            <tr>
                <td>Father Name :</td>
                <td>${fName}</td>

            </tr>
            <tr>
                <td>Mark Sheet No :</td>
                <td>${markSheet}</td>

            </tr>
            <tr>
                <td>Group :</td>
                <td>${group}</td>

            </tr>
            <tr>
                <td>Roll No :</td>
                <td>${rollNumber}</td>

            </tr>
            <tr>
                <th>Enrolment /Registration No :</th>
                <td>${enrolmentNumber}</td>

            </tr>
            <tr>
                <td>Collage :</td>
                <td>${collageName} </td>

            </tr>
            <tr>
                <td colspan="2"><img id="c" src="./assets/barcode.png" alt=""></td>


            </tr>
        </table>
    </div>
    <div class="container2">
        <table id="e" cellpadding="5" cellspacing="10" border="2">
            <tr style="text-align: center;">
                <th rowspan="3"> Subject</th>
                <th colspan="4">Part | Marks</th>

                <th rowspan="3">%</th>
                <th rowspan="3">Remarks</th>
            </tr>
            <tr>

                <th colspan="2">Max</th>

                <th colspan="2">Secured</th>



            </tr>
            <tr>

                <th>Th</th>
                <th>Pr</th>
                <th>Th</th>
                <th>Pr</th>

            </tr>
            <tr>

                <th id="h">Urdu</th>
                <td>100</td>
                <td>-</td>
                <td>${urduNumber}</td>
                <td>-</td>
                <td>${urduNumber}</td>
                <td>pass</td>
            </tr>
            <tr>

                <th id="h">English</th>
                <td>100</td>
                <td>-</td>
                <td>${englishNumber}</td>
                <td>-</td>
                <td>${englishNumber}</td>
                <td>Pass</td>
            </tr>
            <tr>
                <th id="h">Islamiyat</th>
                <td>100</td>
                <td>-</td>
                <td>${islamiyatNumber}</td>
                <td>-</td>
                <td>${islamiyatNumber}</td>
                <td>Pass</td>
            </tr>
            <tr>
                <th id="h">Computer</th>
                <td>100</td>
                <td>-</td>
                <td>${computerNumber}</td>
                <td>-</td>
                <td>${computerNumber}</td>
                <td>Pass</td>
            </tr>
            <tr>
                <th id="h">Math</th>
                <td>100</td>
                <td>-</td>
                <td>${mathNumber}</td>
                <td>-</td>
                <td>${mathNumber}</td>
                <td>Pass</td>
            </tr>
            <tr>
                <th id="h">Physics</th>
                <td>100</td>
                <td>-</td>
                <td>${physicsNumber}</td>
                <td>-</td>
                <td>${physicsNumber}</td>
                <td>Pass</td>
            </tr>
            <tr>
                <th rowspan="2">Total</th>
                <th colspan="2"> Max Marks</th>
                <th colspan="2"> Secured Marks in Passed Papper</th>

                <th>Passed Pappers </th>
                <th>Grade</th>

            </tr>
            <tr>
                <td colspan="2">${totalMarks}</td>
                <td colspan="2">${obtainMarks}</td>
                <td>${percantage}%</td>
                <td>Pass</td>
            </tr>

            <tr>
                <th>In Words</th>
                <td colspan="6">${obtainMarks}</td>

            </tr>
        </table>
    </div>
    <div class="container3">
        <h2>Note :</h2>
        <p>
        <ol>
            <li>"Shows a positive attitude and enthusiasm in the classroom".</li>
            <li>"Tackles assignments and tasks in an organized manner and sets achievable goals".</li>
            <li>"Is kind and helpful to classmates and sets an example of excellence in behavior and cooperation".</li>
            <li>"Excels in both independent and group work".</li>
            <li>"Consistently completes homework assignments with attention to detail".</li>
            <li>"Actively participates in class discussions and shares thoughtful ideas". </li>

        </ol>
        </p>
    </div>`
    
)
}