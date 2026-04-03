import * as Yup from "yup";
import disposableEmailDomains from "disposable-email-domains";

const disposableEmailDomainsList = Array.from(disposableEmailDomains);

// console.log(disposableEmailDomainsList)

const isDisposableEmail = (email: string) => {
  if (!email) return false; 
  const domain = email.split("@")[1];
  return disposableEmailDomainsList.includes(domain);
};

const isFakeEmail = (email: string) => {
  if (!email) return true;
  const localPart = email.split("@")[0];
  const domain = email.split("@")[1];

  if (localPart.length < 3) return true;
  if (domain.length < 3) return true;
  if (/^\w{1}$/.test(localPart)) return true; 
  return false;
};

const registerSchema = Yup.object().shape({
  name: Yup.string().required("Please Enter your name"),
  email: Yup.string()
    .email("Invalid email address format")
    .required("Please Enter your email")
    .test(
      "is-not-disposable-email",
      "Disposable email addresses are not allowed",
      (value) => !isDisposableEmail(value)
    )
    .test(
      "is-not-fake-email",
      "Fake email addresses are not allowed",
      (value) => !isFakeEmail(value)
    ),
    
  password: Yup.string()
    .required("Please Enter your password")
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{8,})/,
      "Must Contain 8 Characters, One Uppercase, One Lowercase, One Number and One Special Case Character"
    ),
  password2: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords must match")
    .required("Please Enter your Confirm password"),
});

const loginValidation = Yup.object().shape({
  email: Yup.string()
    .email("Invalid email address format")
    .required("Please Enter your email"),
  password: Yup.string().required("Please Enter your password"),
});


const updateUser = Yup.object().shape({
  name: Yup.string(),
  email: Yup.string().email("Invalid email address format"),
  contact_no: Yup.number()
    .typeError("That doesn't look like a mobile number")
    .positive("A mobile number can't start with a minus")
    .integer("A mobile number can't include a decimal point")
    .test("is-ten-digits", "Mobile number must be exactly 10 digits", (val) => {
      if (!val) return false;
      return val.toString().length === 10;
    }),
  occupation: Yup.string().matches(
    /^[^0-9]*$/,
    "Occupation must not contain numbers"
  ),
  password: Yup.string().matches(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{8,})/,
    "Must Contain 8 Characters, One Uppercase, One Lowercase, One Number and One Special Case Character"
  ),
  password2: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords must match")
});

export { registerSchema, loginValidation, updateUser };
