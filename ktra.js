let student = [
    {id: "SV001",  name:"Lê Văn A", Email:"lva@gmail.com", score: 8},
    {id: "SV002", name:"Lê Văn B", Email:"lva@gmail.com", score: 4},
];
let studentId = document.getElementById("studentId");
let studentName = document.getElementById("studentName");
let studentEmail = document.getElementById("studentEmail");
let studentScore = document.getElementById("studentScore");
let btnAdd = document.getElementById("btnAdd");
let listStudent = document.getElementById("listStudent");

renderData = () =>{
    listStudent.innerHTML="";
    student = JSON.parse(localStorage.getItem("listStudent")) || student;
    localStorage.setItem("listStudent",JSON.stringify(student));
    student.forEach((students,index)=>{
        let tr = document.createElement("tr");
  let result = student.score >= 50 ? "Pass" : "Failed";
        tr.innerHTML=`
        <td>${index+1}</td>
              <td>${students.id}</td>
              <td>${students.name}</td>
              <td>${students.Email}</td>
              <td>${students.score}</td>
              <td>${result}</td>`
              listStudent.appendChild(tr)
    });

};
renderData();

let handleAddStudent =() =>{
    takeId = studentId.value;
    takeName = student.value;
    takeEmail = studentEmail.value;
    takeScore = studentScore.value;
    if (takeId == "") {
        alert("Mã sinh viên không được để trống!!!");
        return;
    } else if(takeName == ""){
        alert("Tên sinh viên không được để trống!!!");
        return;
    } else if(takeEmail == ""){
        alert("Email không được để trống!!!");
        return; 
    } else {
        alert("Đăng nhập thành công ");
    }
    let result = student.score >= 50 ? "Pass" : "Failed";
    let newStudent = {
        id: takeId,
        name: takeName,
        Email: takeEmail,
        score: takeScore,
        result: result
    };
    student.push(newStudent);
    localStorage.setItem("listStudent",JSON.stringify(student));
    renderData();
    studentId.value="";
    studentName.value="";
    studentEmail.value="";
    studentScore.value ="";
}
btnAdd.addEventListener("click",handleAddStudent);