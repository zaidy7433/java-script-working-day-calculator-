var start = prompt("Enter Starting Date (YYYY-MM-DD):");
var end = prompt("Enter Ending Date (YYYY-MM-DD):");
var startDate = new Date(start);
var endDate = new Date(end);
var workingDays = 0;
if (startDate > endDate) {
    alert("Invalid Date!");
}
else {
    for (var i = new Date(startDate); i <= endDate; i.setDate(i.getDate() + 1)) {

        var day = i.getDay();

        if (day != 0 && day != 6) {
            workingDays++;
        }
    }
    alert("Total Working Days: " + workingDays);
}