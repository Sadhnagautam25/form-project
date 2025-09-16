let form = document.querySelector("form");
let FirstName = document.querySelector("#FirstName");
let lastName = document.querySelector("#lastName");
let birth = document.querySelector("#birth");
let age = document.querySelector("#age");
let Gender = document.querySelector("#Gender");
let Email = document.querySelector("#Email");
let password = document.querySelector("#password");
let confirmpassword = document.querySelector("#confirm-password");
let range = document.querySelector("#range");
let text = document.querySelector("#text");
let fileInp = document.querySelector("#file");
let color = document.querySelector("#color");
let formContent = document.querySelector(".formContent");
let submitBtn = document.querySelector("#submit");
let cencelBtn = document.querySelector("#cencel");
let rightForm = document.querySelector(".right");
let leftContent = document.querySelector(".left");
let section1 = document.querySelector("#section1");
let inputs = document.querySelectorAll("input");
let resetbtn = document.querySelector("#reset");

form.addEventListener("submit", (dets) => {
  dets.preventDefault();

  let contentName = document.createElement("div");
  contentName.classList.add("contentName");
  contentName.textContent = `${FirstName.name} : ${FirstName.value}`;

  let contentlastname = document.createElement("div");
  contentlastname.classList.add("contentlastname");
  contentlastname.textContent = `${lastName.name} : ${lastName.value}`;

  let DOB = document.createElement("div");
  DOB.classList.add("DOB");
  DOB.textContent = `${birth.name} : ${birth.value}`;

  let contentage = document.createElement("div");
  contentage.classList.add("age");
  contentage.textContent = `${age.name} : ${age.value}`;

  let contentGender = document.createElement("div");
  contentGender.classList.add("contentGender");
  contentGender.textContent = `${Gender.name} : ${Gender.value}`;

  let contentEmail = document.createElement("div");
  contentEmail.classList.add("contentEmail");
  contentEmail.textContent = `${Email.name} : ${Email.value}`;

  let selectRadio = document.querySelector(`input[name="position"]:checked`);
  let contentRadio = document.createElement("div");
  contentRadio.classList.add("contentRadio");

  if (selectRadio) {
    contentRadio.textContent = `${selectRadio.name} : ${selectRadio.value}`;
  } else {
    contentRadio.textContent = "No radio selected";
  }

  let selectChecboxes = document.querySelectorAll(
    `input[name="Programming-lang"]:checked`
  );

  console.log(selectChecboxes);

  let contentbox = document.createElement("div");
  contentbox.classList.add("contentbox");

  if (selectChecboxes.length > 0) {
    let value = [];
    selectChecboxes.forEach((box) => {
      value.push(box.value);
    });
    contentbox.textContent = `${selectChecboxes[0].name} : ${value.join(", ")}`;
  } else {
    contentbox.textContent = "No checkbox selected";
  }

  let contentFile = document.createElement("div");
  contentFile.classList.add("contentFile");

  if (fileInp) {
    contentFile.textContent = `${fileInp.name} : ${fileInp.files[0].name} 📁`;
  } else {
    contentFile.textContent = "No file selected";
  }

  let contentcolor = document.createElement("div");
  contentcolor.classList.add("contentcolor");
  contentcolor.textContent = `${color.name} : ${color.value}`;

  let contentpassword = document.createElement("div");
  contentpassword.classList.add("contentpassword");
  contentpassword.textContent = `${password.name} : ${password.value}`;

  let contentconfirmpassword = document.createElement("div");
  contentconfirmpassword.classList.add("contentconfirmpassword");
  contentconfirmpassword.textContent = `${confirmpassword.name} : ${confirmpassword.value}`;

  let contentrange = document.createElement("div");
  contentrange.classList.add("contentrange");
  contentrange.textContent = `${range.name} : ${range.value}`;

  let contenttext = document.createElement("div");
  contenttext.classList.add("contenttext");
  contenttext.textContent = `${text.name} : ${text.value}`;

  formContent.appendChild(contentName);
  formContent.appendChild(contentlastname);
  formContent.appendChild(DOB);
  formContent.appendChild(contentage);
  formContent.appendChild(contentGender);
  formContent.appendChild(contentEmail);
  formContent.appendChild(contentRadio);
  formContent.appendChild(contentbox);
  formContent.appendChild(contentFile);
  formContent.appendChild(contentcolor);
  formContent.appendChild(contentpassword);
  formContent.appendChild(contentconfirmpassword);
  formContent.appendChild(contentrange);
  formContent.appendChild(contenttext);

  inputs.forEach((inp) => {
    if (inp.type !== "submit" && inp.type !== "reset") {
      inp.value = "";
    }
  });

  text.value = "";

  selectChecboxes.forEach((box) => {
    box.checked = false;
  });

  if (selectRadio) {
    selectRadio.checked = false;
  }
  
  rightForm.style.display = "initial";

  let active = document.querySelector(".active");
  active.classList.remove("active");
});

resetbtn.addEventListener("click", () => {
  form.reset();
});

submitBtn.addEventListener("click", () => {
  leftContent.remove();
  rightForm.remove();

  let thanksPage = document.createElement("div");
  thanksPage.classList.add("thanksPage");
  thanksPage.innerHTML =
    " <h1>application form  has been submitted successfully ✅</h1>";
  section1.appendChild(thanksPage);
});

cencelBtn.addEventListener("click", () => {
  rightForm.style.display = "none";
  formContent.innerHTML = "";
});
