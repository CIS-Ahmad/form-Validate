
export const fildesData = [
    {
        "label-name": "First Name",
        "label": "FName",
        "type": "text",
        "id": "Fname",
        "placeholder": "Enter your First Name",
        "isrequired": true,
        "errorMessage": "First name should be alphanumeric only and contain 3 - 16 characters",
        "pattern": "^[a-zA-Z]+([\\s-][a-zA-Z]+)*$"
    },
    {
        "label-name": "Last Name",
        "label": "LName",
        "type": "text",
        "id": "Lname",
        "placeholder": "Enter your Last Name",
        "isrequired": true,
        "errorMessage": "Last name should be alphanumeric only and contain 3 - 16 characters",
        "pattern": "^[a-zA-Z]+([\\s-][a-zA-Z]+)*$"
    },
    {
        "label-name": "Email",
        "label": "email",
        "type": "email",
        "id": "email",
        "placeholder": "Enter your email",
        "isrequired": true,
        "errorMessage": "Email must be a valid email address, e.g. example@exmple.com",
        "pattern": null
    },
    {
        "label-name": "PassWord",
        "label": "password",
        "type": "password",
        "id": "password",
        "placeholder": "Enter your password",
        "isrequired": true,
        "errorMessage": "password must be alphanumeric only (@,_ and - are also allowed) and between 6 - 20 characters",
        "pattern": "^[a-zA-Z0-9@_\\-]{6,20}$"
    },
    {
        "label-name": "Telephone",
        "label": "telephone",
        "type": "tel",
        "id": "telephone",
        "placeholder": "Enter your Phone Number",
        "isrequired": true,
        "errorMessage": "a valid Telephone number (10 digits in this format 000-000-0000)",
        "pattern": "^d{3}-\\d{3}-\\d{4}$"
    },
    {
        "label-name": "Your bio",
        "label": "bio",
        "type": "text",
        "id": "bio",
        "placeholder": "Enter your Bio",
        "isrequired": true,
        "errorMessage": "Bio myst contain only lowercase letters,underscores,hyphens and be 8 - 50 characters",
        "pattern": "^[a-z _-]{8,50}$"
    },
]

