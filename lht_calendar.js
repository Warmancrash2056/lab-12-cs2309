"use strict";

/*
   New Perspectives on HTML5 and CSS3, 8th Edition
   Tutorial 10
   Tutorial Case

   Author: 
   Date:  

   Filename:   lht_calendar.js  

   Function List:
   createCalendar(calDate)
      Creates the calendar table for the month specified in the
      calDate parameter. The current date is highlighted in 
      the table.

   calCaption(calDate)
      Writes the caption of the calendar table

   calWeekdayRow()
      Writes the weekday title rows in the calendar table

   daysInMonth(calDate)
      Returns the number of days in the month from calDate

   calDays(calDate)
      Writes the daily rows in the calendar table, highlighting calDate
	
*/

/* set the date displayed in the calendar */
var thisday = new Date();

/*    Write the calendar to the element with the id "calendar" */
document.getElementById("calendar").innerHTML = createCalendar(thisday);

/* Function to generate the calendar table */
function createCalendar(caldate){
   var calendarHtml = "<table id='calendar_table'>";
   calendarHtml += calCaption(caldate);
   calendarHtml += calWeekdayRow();
   calendarHtml += calDays(caldate);
   calendarHtml += "</table>";
   return calendarHtml;
}

/* Function to write the calendar caption */
function calCaption(caldate){
   // monthName array contains the list of month name 
   var monthName = [
      "January", 
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December"
   ]
   // Determine the current month
   var thisMonth = caldate.getMonth();

   // Determine the current year
   var thisYear = caldate.getFullYear();

   // write the caption 
   return "<caption>" + monthName[thisMonth] + " " + thisYear + "</caption>";
   }

/* Function to write a table row of weekday abbreviations */
function calWeekdayRow() {
   var dayName = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
   var rowHTML = "<thead><tr>";

   for (var i = 0; i < dayName.length; i++) {
      rowHTML += "<th class='calendar_weekdays' scope='col'>" + dayName[i] + "</th>";
   }

   return rowHTML + "</tr></thead>";
}

/* Function to calculate the number of days in the month */
function daysInMonth(caldate) {
   var dayCount = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
   var thisYear = caldate.getFullYear();
   var thisMonth = caldate.getMonth();

   if (thisYear % 4 === 0 && (thisYear % 100 !== 0 || thisYear % 400 === 0)) {
      dayCount[1] = 29;
   }

   return dayCount[thisMonth];
}

/* Function to write table rows for each day of the month */
function calDays(caldate) {
   var day = new Date(caldate.getFullYear(), caldate.getMonth(), 1);
   var weekDay = day.getDay();
   var totalDays = daysInMonth(caldate);
   var highlightDay = caldate.getDate();
   var htmlCode = "<tbody><tr>";

   for (var blank = 0; blank < weekDay; blank++) {
      htmlCode += "<td></td>";
   }

   for (var i = 1; i <= totalDays; i++) {
      day.setDate(i);
      weekDay = day.getDay();

      if (i > 1 && weekDay === 0) {
         htmlCode += "</tr><tr>";
      }

      if (i === highlightDay) {
         htmlCode += "<td class='calendar_dates' id='calendar_today'>" + i + dayEvent[i] + "</td>";
      } else {
         htmlCode += "<td class='calendar_dates'>" + i + dayEvent[i] + "</td>";
      }
   }

   for (blank = weekDay + 1; blank < 7; blank++) {
      htmlCode += "<td></td>";
   }

   return htmlCode + "</tr></tbody>";
}
