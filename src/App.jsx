import { useState } from "react";
import "./App.css";
import instagram from "./assets/instagram.png";

const Form = () => {
  const [user, setUser] = useState({
    username: "",
    email: "",
    mob: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState({});

  const [flag, setFlag] = useState(false);

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newError = {};

    if (user.username == "") {
      newError.username = "please enter username";
    } else if (user.username.length <= 2 || user.username.length > 10) {
      newError.username = "username must be between 2 and 10";
    }

    if (user.email == "") {
      newError.email = "please enter email";
    } else if (user.email.indexOf("@") <= 0) {
      newError.email = "'@' invalid position";
    } else if (
      user.email.charAt(user.email.length - 4) != "." &&
      user.email.charAt(user.email.length - 3) != "."
    ) {
      newError.email = " '.'invalid position";
    }

    if (user.mob == "") {
      newError.mob = "please enter mobile number";
    } else if (isNaN(user.mob)) {
      newError.mob = "please enter digit only";
    } else if (user.mob.length > 11 || user.mob.length <= 5) {
      newError.mob = "please enter only 10 digit";
    }

    if (user.password == "") {
      newError.password = "please enter password";
    } else if (user.password.length <= 5 || user.password.length > 10) {
      newError.password = "password must be between 5 to 10";
    }

    if (user.confirmPassword == "") {
      newError.confirmPassword = "please enter confirm  password";
    } else if (user.password != user.confirmPassword) {
      newError.confirmPassword = "password not match";
    } else {
      setFlag(true);
    }

    setError(newError);
  };

  return (
    <>
      <h1>
        {flag ? <p>{user.username} you have register successfully</p> : ""}
      </h1>
      <div className="form-container" onSubmit={handleSubmit}>
        <div className="insta-logo">
          <img src={instagram} alt="" style={{ width: "200px" }} />
        </div>

        <form className="form">
          <div className="form-group">
            <input
              type="text"
              placeholder="Username"
              onChange={handleChange}
              value={user.username}
              name="username"
              autoComplete="off"
            />
            <span style={{ color: "red" }}>{error.username}</span>
          </div>

          <div className="form-group">
            <input
              type="text"
              placeholder="Email"
              onChange={handleChange}
              value={user.email}
              name="email"
              autoComplete="off"
            />
            <span style={{ color: "red" }}>{error.email}</span>
          </div>

          <div className="form-group">
            <input
              type="text"
              placeholder="Mobile Number"
              onChange={handleChange}
              value={user.mob}
              name="mob"
              autoComplete="off"
            />
            <span style={{ color: "red" }}>{error.mob}</span>
          </div>

          <div className="form-group">
            <input
              type="text"
              placeholder="Password"
              onChange={handleChange}
              value={user.password}
              name="password"
              autoComplete="off"
            />
            <span style={{ color: "red" }}>{error.password}</span>
          </div>

          <div className="form-group">
            <input
              type="text"
              placeholder="Confirm Password"
              onChange={handleChange}
              value={user.confirmPassword}
              name="confirmPassword"
              autoComplete="off"
            />
            <span style={{ color: "red" }}>{error.confirmPassword}</span>
          </div>

          <button type="submit">Sign UP</button>
        </form>
      </div>
    </>
  );
};

export default Form;
