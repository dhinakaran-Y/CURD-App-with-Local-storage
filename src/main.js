import JustValidate from "just-validate";

const LOCAL_STORAGE_EDIT_USER_KEY = "edit";

document.addEventListener("DOMContentLoaded", (e) => {
  const fullNameEl = document.getElementById("full-name");
  const emailEl = document.getElementById("email");
  const phoneEl = document.getElementById("phone");
  const locationEl = document.getElementById("location");
  const submitBtnEl = document.getElementById("submit-btn");
  const clearBtnEl = document.getElementById("clear-btn")
  const userFormEl = document.getElementById("userForm");
  const updateToastEl = document.getElementById("update-toast");
  const registerToastEl = document.getElementById("register-toast");
  const LOCAL_STORAGE_USER_KEY = "user";

  let existingUserId = null;

  // console.log(userFormEl);

  //   validation check start

  editUserFn();

  // clear edit user data in localstorage on no change btn click
  clearBtnEl.addEventListener("click",() =>localStorage.removeItem(LOCAL_STORAGE_EDIT_USER_KEY)) 

  const validator = new JustValidate(userFormEl);

  validator.addField(fullNameEl, [
    {
      rule: "required",
    },
    {
      rule: "minLength",
      value: 3,
    },
    {
      rule: "maxLength",
      value: 20,
    },
  ]);

  validator.addField(emailEl, [
    {
      rule: "required",
    },
    {
      rule: "email",
    },
  ]);

  validator.addField(phoneEl, [
    {
      rule: "required",
    }
  ]);

  validator.addField(locationEl, [
    {
      rule: "required",
    },
  ]);
  //   validation check end
   

  //   form on submit fn
  validator.onSuccess((event) => {
    const uuId = crypto.randomUUID();

    const formData = new FormData(userFormEl);
    const userData = Object.fromEntries(formData);

    // console.log(userData);

    // destructure the user data
    const { email, fullName, phone, location } = userData;

    // console.log(email, fullName, phone, location , uuId );

    if (existingUserId) {
        const allUsers = JSON.parse(localStorage.getItem(LOCAL_STORAGE_USER_KEY));

        const filteredData = allUsers.map(user => {
            return existingUserId == user.id ? { ...user, fullName, email, phone, location} : user;
        })

        localStorage.setItem(LOCAL_STORAGE_USER_KEY, JSON.stringify(filteredData));

        // remove
        existingUserId = null;
        userFormEl.reset();
        localStorage.removeItem(LOCAL_STORAGE_EDIT_USER_KEY)

        // alert
        showUpdateToastFn();
        
    }else{
      const userEntryData = {
        id: uuId,
        email,
        fullName,
        phone,
        location,
      };

      createNewUserData(userEntryData);
    }

  });

  // create a user data
  function createNewUserData(data) {
    const userDataArr = [];

    if (localStorage.getItem(LOCAL_STORAGE_USER_KEY)) {
        const existingUserDataString = localStorage.getItem(LOCAL_STORAGE_USER_KEY);

        const existingUserDataInJSON = JSON.parse(existingUserDataString);
        
        existingUserDataInJSON.push(data);
        localStorage.setItem(LOCAL_STORAGE_USER_KEY, JSON.stringify(existingUserDataInJSON));
    }else{
        userDataArr.push(data);
        localStorage.setItem(LOCAL_STORAGE_USER_KEY, JSON.stringify(userDataArr));
    }
    // ????
    userFormEl.reset();
    registerToastFn();
  }

  // edit fn
  function editUserFn() {
    if (localStorage.getItem(LOCAL_STORAGE_EDIT_USER_KEY)) {
      let { id, fullName, phone, email, location } = JSON.parse(
        localStorage.getItem(LOCAL_STORAGE_EDIT_USER_KEY),
      );

      // update existingUserId for identify change same user
      existingUserId = id;

      fullNameEl.value = fullName;
      phoneEl.value = phone;
      emailEl.value = email;
      locationEl.value = location;
      submitBtnEl.innerText = "Save Changes";
      clearBtnEl.innerText = "No Change";
    }
  }

  // show update toast fn
  function showUpdateToastFn() {
    updateToastEl.classList.remove("invisible");
    setTimeout(()=>updateToastEl.classList.add("invisible"),3000);
  }

  // show update toast fn
  function registerToastFn() {
    registerToastEl.classList.remove("invisible");
    setTimeout(() => registerToastEl.classList.add("invisible"), 3000);
  }

});



// export {LOCAL_STORAGE_USER_KEY}