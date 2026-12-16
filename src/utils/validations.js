export const checkMobileNumber = (mobile) => {
  if (!mobile) return "Please enter mobile No.";
  else if (mobile.length < 5) return "Invalid mobile no.";
  return null;
};

export const checkEmail = (email) => {
  if (/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(email)) return null;
  else if (!email.length) return "Please enter email";

  return "Invalid email";
};

export const checkFirstname = (firstname) => {
  if (firstname.length > 1) return null;
  else if (!firstname) return "Please enter firstname.";
  return "Invalid firstname";
};

export const checkLastname = (lastname) => {
  if (lastname.length > 1) return null;
  else if (!lastname) return "Please enter lastname.";
  return "Invalid lastname";
};

const validate = {
  mobile: checkMobileNumber,
  email: checkEmail,
  firstname: checkFirstname,
  lastname: checkLastname,
};

export default validate;
