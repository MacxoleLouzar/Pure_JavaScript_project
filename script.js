var dataTlb = document.getElementById('crud-table');
var items = [];

const userName = document.getElementById('name-input');
const userEmail = document.getElementById('email-input');
const userAge = document.getElementById('age-input');

const btnAdd = document.getElementById('add-btn');
const btnUpdate = document.getElementById('update-btn');

btnUpdate.onclick = updateItem;

var updateIndex = -1;

function addItem() {
    var item = {
        name: userName.value.trim(),
        email: userEmail.value.trim(),
        age: userAge.value.trim()
    }
    if (item.name == '' || item.email == '' || item.age == '') {
        alert('Please fill all the fields');
        return;
    };
    if (items.find((e) => e.email == item.email)) {
        alert('Email already exists');
        return;
    }
    if (userEmail.value.indexOf('@') === -1) {
        alert('Please provide a valid email address containing @');
        return;
    }
    if (isNaN(userAge.value) || userAge.value.trim() === "") {
        alert('You must provide numeric numbers for age');
        return;
    } else if (userAge.value < 0) {
        alert('Age cannot be negative');
        return;
    }

    items.push(item);

    userName.value = '';
    userEmail.value = '';
    userAge.value = '';

    displayItems()
    console.log(items)
    //renderItems();
    //clearInputs();
}

function displayItems(){
    const itemList = document.getElementById('table-body');
    const table = document.getElementById('crud-table');
    
    if (!itemList) {
        console.error('Element with id "table-body" not found');
        return;
    }
    
    itemList.innerHTML = '';

    if(items.length > 0){
        table.style.display = 'table';
        items.forEach((item, index) => {
            itemList.innerHTML +=`
            <tr>
                <td>${item.name}</td>
                <td>${item.email}</td>
                <td>${item.age}</td>
                <td>
                    <button class="action-btn" onclick="editItem(${index})">Edit</button>
                    <button class="action-btn" onclick="deleteItem(${index})">Delete</button>
                </td>
            </tr>
            `
        })
        console.log('Items displayed:', items.length);
    } else {
        table.style.display = 'none';
    }
}

function editItem(index) {
    updateIndex = index;
    userName.value = items[index].name;
    userEmail.value = items[index].email;
    userAge.value = items[index].age;

    btnAdd.style.display = 'none';
    btnUpdate.style.display = 'block';
}

function updateItem() {
    var updatedItem = {
        name: userName.value.trim(),
        email: userEmail.value.trim(),
        age: userAge.value.trim()
    };

    if (updatedItem.name == '' || updatedItem.email == '' || updatedItem.age == '') {
        alert('Please fill all the fields');
        return;
    };

    if (isNaN(userAge.value) || userAge.value.trim() === "") {
        alert('You must provide numeric numbers for age');
        return;
    } else if (userAge.value < 0) {
        alert('Age cannot be negative');
        return;
    }

    items[updateIndex] = updatedItem;

    userName.value = '';
    userEmail.value = '';
    userAge.value = '';

    btnUpdate.style.display = 'none';
    btnAdd.style.display = 'block';

    displayItems();
}

function logout() {
    localStorage.removeItem('isLoggedIn');
    window.location.href = 'login.html';
}

function deleteItem(index) {
    items.splice(index, 1);
    displayItems();
}