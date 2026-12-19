/* Daily Expense Tracker - script.js
   Made by Aryan Makhija (Section P, Roll No. 13)

   This file has the sample data and these functions:
   1. addExpense()        - Add Expense page (checks the form and saves the expense)
   2. showRecords()       - Records page (shows the table with filters)
   3. showAll()           - Records page (clears the filters)
   4. viewExpense()       - Records page (shows one expense)
   5. deleteMyExpenses()  - Records page (deletes the expenses added by the user)
   6. showSummary()       - Summary page (total, highest, average, categories)
*/


/* ===== SAMPLE DATA =====
   A list (array) of 10 sample expenses.
   Each expense has: title, amount, date and category. */
var expenses = [
    { title: "Canteen lunch",       amount: 80,  date: "2026-12-14", category: "Food" },
    { title: "Bus fare",            amount: 40,  date: "2026-12-14", category: "Travel" },
    { title: "Notebook",            amount: 60,  date: "2026-12-14", category: "Study" },
    { title: "Tea and samosa",      amount: 30,  date: "2026-12-15", category: "Food" },
    { title: "Photocopy of notes",  amount: 50,  date: "2026-12-15", category: "Study" },
    { title: "Mobile recharge",     amount: 300, date: "2026-12-16", category: "Other" },
    { title: "Auto fare",           amount: 120, date: "2026-12-16", category: "Travel" },
    { title: "Dinner with friends", amount: 250, date: "2026-12-17", category: "Food" },
    { title: "Reference book",      amount: 450, date: "2026-12-18", category: "Study" },
    { title: "Laundry",             amount: 100, date: "2026-12-18", category: "Other" }
];


/* ===== EXPENSES ADDED BY THE USER =====
   localStorage keeps data inside the browser, even when we open another page.
   It can keep only text, so:
     JSON.stringify(list) -> changes the list into text (to save it)
     JSON.parse(text)     -> changes the text back into a list (to use it)
   try...catch: if a browser does not allow saving, the website still works
   with only the sample data. */
var myExpenses = [];

try {
    var savedText = localStorage.getItem("myExpenses");
    if (savedText != null) {
        myExpenses = JSON.parse(savedText);
    }
} catch (err) {
    myExpenses = [];
}

// add the user's expenses after the 10 sample expenses
for (var k = 0; k < myExpenses.length; k++) {
    expenses.push(myExpenses[k]);
}


/* ===== 1. ADD EXPENSE PAGE ===== */

function addExpense() {

    // Step 1: read the values from the form
    var title = document.getElementById("title").value;
    var amount = document.getElementById("amount").value;
    var date = document.getElementById("date").value;
    var category = document.getElementById("category").value;
    var message = document.getElementById("message");

    // Step 2: check the values one by one
    var error = "";

    if (title == "") {
        error = "Please enter the expense title.";
    } else if (amount == "") {
        error = "Please enter the amount.";
    } else if (Number(amount) <= 0) {
        error = "Amount must be more than 0.";
    } else if (date == "") {
        error = "Please choose a date.";
    } else if (new Date(date + "T00:00") > new Date()) {
        error = "Date cannot be in the future.";
    } else if (category == "") {
        error = "Please select a category.";
    }

    // Step 3: if there is a mistake, show it and stop
    if (error != "") {
        message.innerHTML = error;
        message.className = "error";
        return false;
    }

    // Step 4: make the new expense and add it to the user's list
    var newExpense = {
        title: title,
        amount: Number(amount),
        date: date,
        category: category
    };
    myExpenses.push(newExpense);

    // Step 5: save the list in the browser so Records and Summary can show it
    try {
        localStorage.setItem("myExpenses", JSON.stringify(myExpenses));
    } catch (err) {
        message.innerHTML = "Sorry, this browser does not allow saving.";
        message.className = "error";
        return false;
    }

    // Step 6: show a success message and clear the form
    message.innerHTML = "Expense added successfully! See it on the <a href='records.html'>Records</a> page.";
    message.className = "success";
    document.getElementById("expenseForm").reset();

    return false;   // false = do not reload the page
}


/* ===== 2. RECORDS PAGE: table with filters ===== */

function showRecords() {

    // the chosen category and date ("" means no date chosen)
    var chosenCategory = document.getElementById("filterCategory").value;
    var chosenDate = document.getElementById("filterDate").value;

    var rows = "";
    var count = 0;
    var total = 0;

    // go through every expense in the list
    for (var i = 0; i < expenses.length; i++) {
        var e = expenses[i];

        // keep this expense only if it matches both choices
        if ((chosenCategory == "All" || e.category == chosenCategory) &&
            (chosenDate == "" || e.date == chosenDate)) {

            rows = rows + "<tr><td>" + (i + 1) + "</td><td>" + e.date +
                   "</td><td>" + e.title + "</td><td>" + e.category +
                   "</td><td>&#8377;" + e.amount.toFixed(2) + "</td></tr>";
            count = count + 1;
            total = total + e.amount;
        }
    }

    // if nothing matched, show a message row
    if (count == 0) {
        rows = "<tr><td colspan='5'>No expenses found.</td></tr>";
    }

    document.getElementById("recordList").innerHTML = rows;
    document.getElementById("shownCount").innerHTML = count;
    document.getElementById("shownTotal").innerHTML = "&#8377;" + total.toFixed(2);
}


/* ===== 3. RECORDS PAGE: clear the filters ===== */

function showAll() {
    document.getElementById("filterCategory").value = "All";
    document.getElementById("filterDate").value = "";
    showRecords();
}


/* ===== 4. RECORDS PAGE: view one expense ===== */

function viewExpense() {
    var number = Number(document.getElementById("entryNumber").value);
    var details = document.getElementById("entryDetails");

    // the list starts at position 0, so entry No. 1 is expenses[0]
    var e = expenses[number - 1];

    // if there is no expense at that position, show an error
    if (e == undefined) {
        details.innerHTML = "Please enter a number from 1 to " + expenses.length + ".";
        details.className = "error";
        return;
    }

    details.innerHTML = "<b>Entry No.:</b> " + number + "<br>" +
                        "<b>Title:</b> " + e.title + "<br>" +
                        "<b>Amount:</b> &#8377;" + e.amount.toFixed(2) + "<br>" +
                        "<b>Date:</b> " + e.date + "<br>" +
                        "<b>Category:</b> " + e.category;
    details.className = "";
}


/* ===== 5. RECORDS PAGE: delete the expenses added by the user ===== */

function deleteMyExpenses() {
    try {
        localStorage.removeItem("myExpenses");
    } catch (err) {
        // nothing was saved, so there is nothing to delete
    }
    location.reload();   // open the page again, now with only sample data
}


/* ===== 6. SUMMARY PAGE ===== */

function showSummary() {
    var total = 0;
    var highest = expenses[0];   // start with the first expense
    var dates = [];              // list of different dates

    var food = 0;
    var travel = 0;
    var study = 0;
    var other = 0;

    for (var i = 0; i < expenses.length; i++) {
        var e = expenses[i];

        // add to the total
        total = total + e.amount;

        // check if this is the highest expense so far
        if (e.amount > highest.amount) {
            highest = e;
        }

        // add to the correct category
        if (e.category == "Food") {
            food = food + e.amount;
        } else if (e.category == "Travel") {
            travel = travel + e.amount;
        } else if (e.category == "Study") {
            study = study + e.amount;
        } else {
            other = other + e.amount;
        }

        // remember the date if it is not in the list yet
        // (indexOf gives -1 when the date is not in the list)
        if (dates.indexOf(e.date) == -1) {
            dates.push(e.date);
        }
    }

    var days = dates.length;
    var average = total / days;

    // show the numbers on the page
    document.getElementById("total").innerHTML = "&#8377;" + total.toFixed(2);
    document.getElementById("count").innerHTML = expenses.length;
    document.getElementById("highest").innerHTML = "&#8377;" + highest.amount.toFixed(2) +
                                                   " (" + highest.title + ")";
    document.getElementById("average").innerHTML = "&#8377;" + average.toFixed(2) +
                                                   " (" + days + " days)";

    document.getElementById("foodTotal").innerHTML = "&#8377;" + food.toFixed(2);
    document.getElementById("travelTotal").innerHTML = "&#8377;" + travel.toFixed(2);
    document.getElementById("studyTotal").innerHTML = "&#8377;" + study.toFixed(2);
    document.getElementById("otherTotal").innerHTML = "&#8377;" + other.toFixed(2);
}
