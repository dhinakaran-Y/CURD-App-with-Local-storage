// import { LOCAL_STORAGE_USER_KEY } from "./main";

const LOCAL_STORAGE_USER_KEY = "user";
const LOCAL_STORAGE_EDIT_USER_KEY = "edit";
export let existingUserId = null;

//   read all user data

function getAllData() {
  const allUsersDataArr = JSON.parse(
    localStorage.getItem(LOCAL_STORAGE_USER_KEY),
  );

  const tableBodyEl = document.getElementById("table-body");
  tableBodyEl.innerHTML = "";

  allUsersDataArr.forEach((user) => {
    // tr
    const trEl = document.createElement("tr");
    trEl.classList.add("row");

    // Table-cell
    const userNameCell = document.createElement("td");
    userNameCell.classList.add("capitalize");
    userNameCell.innerText = user.fullName;

    // Email cell
    const emailCell = document.createElement("td");
    emailCell.innerText = user.email;

    // Phone
    const phoneCell = document.createElement("td");
    phoneCell.innerText = user.phone;

    // location
    const locationCell = document.createElement("td");
    locationCell.classList.add("capitalize");
    locationCell.innerText = user.location;

    //action
    const actionsCell = document.createElement("td");
    //Edit Action
    const editAction = document.createElement("button");
    editAction.setAttribute("type", "button");
    editAction.classList.add("action");
    editAction.textContent = "Edit";
    editAction.addEventListener("click", () => editUserData(user.id));

    //remove Action
    const removeAction = document.createElement("button");
    removeAction.setAttribute("type", "button");
    removeAction.classList.add("action");
    removeAction.textContent = "Remove";
    removeAction.addEventListener("click",() => deleteUserData(user.id , user.fullName));

    actionsCell.append(editAction, removeAction);
    trEl.append(userNameCell, emailCell, phoneCell, locationCell, actionsCell);
    tableBodyEl.append(trEl);

  });
}

// edit a user data
function editUserData(userId) {
  const allUsersData = JSON.parse(localStorage.getItem(LOCAL_STORAGE_USER_KEY));

  existingUserId = userId;

  const filteredData = allUsersData.find((data) => userId == data.id);

  // send to local storage
  localStorage.setItem(
    LOCAL_STORAGE_EDIT_USER_KEY,
    JSON.stringify(filteredData),
  );

  window.location = "./index.html";
}

// delete user data
function deleteUserData(userId, userName) {
  const isConfirm = confirm(`Are you sure to remove ${userName} data?`);

  if(isConfirm){
    const allUsersData = JSON.parse(localStorage.getItem(LOCAL_STORAGE_USER_KEY));
    const filteredData = allUsersData.filter(user => userId !== user.id);

    localStorage.setItem(LOCAL_STORAGE_USER_KEY, JSON.stringify(filteredData));
    getAllData();
  }
}

getAllData();