let tags = document.querySelectorAll(".tags a");
let right = document.querySelector(".right_bar");
let form = document.createElement("form");

tags.forEach((tag) => {
  tag.addEventListener("click", (e) => {
    e.preventDefault();
    form.style.display = "block";
    let type = tag.dataset.type;
    if (type === "input") {
      let input = document.createElement("div");
      input.classList.add("input");
      input.innerHTML = `<label> Name: <input type ="text" placeholder="Enter your Name" ></label>
            `;

      form.append(input);
    }
    if (type === "radio") {
      let gender = document.createElement("div");
      gender.classList.add("genders");
      gender.innerHTML = `<label> Gender: <input type ="radio" name = "gender">Male</label>
            <label> <input type ="radio" name = "gender">Female</label>
            <label> <input type ="radio" name = "gender">Others</label>`;
      console.log(type);

      form.append(gender);
    }
    if (type === "email") {
      let email = document.createElement("div");
      email.classList.add("email");
      email.innerHTML = `<label> E-Mail: <input type ="text"placeholder="Enter your Mail"></label>
            `;

      form.append(email);
    }
    if (type === "number") {
      let number = document.createElement("div");
      number.classList.add("number");
      number.innerHTML = `<label> Phone: <input type ="number"placeholder="Enter your Phone"></label>
            `;

      form.append(number);
    }
    if (type === "DOB") {
      let dob = document.createElement("div");
      dob.classList.add("DOB");
      dob.innerHTML = `<label> DOB: <input type ="date"></label>
            `;

      form.append(dob);
    }
    if (type === "age") {
      let age = document.createElement("div");
      age.classList.add("age");
      age.innerHTML = `<label> Age: <input type ="number"></label>
            `;

      form.append(age);
    }
    if (type === "button") {
      let btn = document.createElement("button");
      btn.classList.add("submitbtn");
      btn.innerHTML = "Submit";

      form.append(btn);
    }
  });
});
right.append(form);
