import { fildesData } from "./data.js"

function GETElemntUsingID(ID) {
    return document.getElementById(ID);
}

function CreateElement(name, className, id = null, textContent = "", father = null) {

    const element = document.createElement(name);
    if (className)
        element.classList.add(className);

    if (textContent !== "") {
        element.textContent = textContent;
    }

    if (id) {
        element.id = id;
    }

    if (father) {
        const parent = GETElemntUsingID(father);
        parent.appendChild(element);
    }
    else {
        document.body.appendChild(element);
    }

    return element;
}

function FildeInfo(ID) {
    const Filde = GETElemntUsingID(fildesData[ID].id);
    const label = GETElemntUsingID(`labelFild${ID + 1}`);
    label.htmlFor = fildesData[ID].id;
    Filde.type = fildesData[ID].type;
    Filde.required = fildesData[ID].isrequired;
    Filde.placeholder = fildesData[ID].placeholder;
    if (fildesData[ID].pattern) {
        Filde.setAttribute("pattern", fildesData[ID].pattern);
    }
    Filde.addEventListener("change", () => {
        const error = GETElemntUsingID(`errorMessageFilde${ID + 1}`);
        const pattern = new RegExp(fildesData[ID].pattern);
        const isvalid = Filde.checkValidity();

        if (isvalid || pattern.test(Filde.value)) {
            error.style.display = 'none';
            Filde.style.border = "3px solid green";
        }
        else {
            error.style.display = 'flex';
            Filde.style.border = "3px solid red";
        }
    });
}

function CreateFildesGroup() {
    for (let index = 0; index < fildesData.length; index++) {

        CreateElement("div", "FildGather", `Fild${index + 1}`, "", "inputsFilds");
        CreateElement("label", "", `labelFild${index + 1}`, fildesData[index]["label-name"], `Fild${index + 1}`);
        CreateElement("input", "", fildesData[index].id, "", `Fild${index + 1}`);
        CreateElement("p", "errorMessage", `errorMessageFilde${index + 1}`, fildesData[index].errorMessage, `Fild${index + 1}`);
        FildeInfo(index);
    }

}

function CheackValidate() {
    let CurrentFilde = null;
    let FildesProblem = GETElemntUsingID("fildesRequired");
    let isvalid = true;

    for (let index = 0; index < fildesData.length; index++) {
        CurrentFilde = GETElemntUsingID(fildesData[index].id);

        if (CurrentFilde.required && CurrentFilde.value === "") {
            FildesProblem.textContent = "All Fields are required";
            FildesProblem.style.display = "flex";
            isvalid = false;
            break;
        }
        if (!CurrentFilde.checkValidity()) {
            FildesProblem.textContent = "There is a problem in some fields";
            FildesProblem.style.display = "flex";
            isvalid = false;
            break;

        }
    }

    if (isvalid) {
        FildesProblem.style.display = "none";
    }
    return isvalid;
}

document.addEventListener("DOMContentLoaded", () => {

    CreateFildesGroup();

    const submit = GETElemntUsingID("submit");

    submit.addEventListener("click", () => {
        if (CheackValidate()) {
            return;
        }
    })

});



//1.create elements

//2.when supment validate

//3.change color 

