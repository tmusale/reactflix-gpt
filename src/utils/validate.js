// Pass name only for sign up.
export const checkValidData = (email, password, name) => {
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const isPasswordValid =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(
      password
    );

  if (name !== undefined && !/^\p{L}[\p{L}\p{M}\s.'-]*$/u.test(name.trim()))
    return "Name is not valid";
  if (!isEmailValid) return "Email is not valid";
  if (!isPasswordValid)
    return "Password needs 8+ characters with upper and lower case, a number and one of @$!%*?&";

  return null;
};
