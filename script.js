// Chapter no 14-16

// Qno: 1
var studentnames=[];

// Qno: 2
var studentnames=[];

// Qno: 3
var strings=["Ayman","Tasleem","Saturday","222"];

// Qno: 4
var numbers=[1,2,3,4,5];

// Qno: 5
var boolean=[true,false,true,false];

// Qno: 6
var mixed=["fish",6,"bike",true,88,false];

// Qno: 7
var educations=["SSC","HSC","BCS",
"BS", "BCOM", "MS","M. Phil.","PhD"];
document.writeln("<br />"+"<br />"+"Qualifications: "+"<ol>"+"<li>"+educations[0]+"</li>"+"<li>"+educations[1]+"</li>"+"<li>"+educations[2]+"</li>"+"<li>"+educations[3]+"</li>"+"<li>"+educations[4]+"</li>"+"<li>"+educations[5]+"</li>"+"<li>"+educations[6]+"</li>"+"<li>"+educations[7]+"</li>"+"</ol>");

// Qno: 8
var studentname = ["Michael","John","Tony"];
var scores = [450,400,380];
var totalMarks =500;

document.writeln("Score of "+studentname[0]+" is "+scores[0]+". Percentage: "+(scores[0]/totalMarks*100)+"%"+"<br />");
document.writeln("Score of "+studentname[1]+" is "+scores[1]+". Percentage: "+(scores[1]/totalMarks*100)+"%"+"<br />");
document.writeln("Score of "+studentname[2]+" is "+scores[2]+". Percentage: "+(scores[2]/totalMarks*100)+"%"+"<br />"+"<br />");

// Qno: 9
var colors=["Red","Blue","Yellow","Green","Orange","White","Black"];
alert("Color Names: "+"\n"+colors);

// Part a - Ask user for color to add at the beginning
var colorsToAddBeginning=prompt("Which color do you want to add at the begining of this Color list?");
colors.unshift(colorsToAddBeginning);
alert("Color Names: "+"\n"+colors);

// Part b - Ask user for color to add at the end
var colorsToAddEnd=prompt("Which color do you want to add at the end of this color list?");
colors.push(colorsToAddEnd);
alert("Color Names: "+"\n"+colors);

// Part c - Ask user for two colors to add at the beginning
var firstColor=prompt("Give the first color to add at the beginning of this color list.");
var secondColor=prompt("Give the second color to add at the beginning of this color list.");
colors.unshift(firstColor,secondColor);
alert("Color Names: "+"\n"+colors);

// Part d - Delete first color from the list
colors.shift();
alert("Color Names: "+"\n"+colors);

// Part e - Delete last color from the list
colors.pop();
alert("Color Names: "+"\n"+colors);

// Part f - Ask user about indexno.,position and color to add
var index1=+prompt("At which index would you like to add a color? (Use number)");
var colorToAdd=prompt("What color do you want to add?");
if(isNaN(index1) || index1<0 || index1>colors.length){
  alert("Please enter a valid index within the range of the list.")
}
else{
  colors.splice(index1,0,colorToAdd);
  
  alert("Color Names: "+"\n"+colors);
}

// Part g - Ask user about indexno.,position and color to delete
var index2=+prompt("At which index would you like to delete a color? (Use number)");
var colorToDelete=+prompt("How many colors do you want to delete? (Use number)");

// Check if both inputs are valid numbers
if(isNaN(index2) || isNaN(colorToDelete)){
  alert("Please enter valid numbers.");
}
else if(index2<0 || index2>=colors.length){
  alert("The index is out of range.");
}
else if(colorToDelete>colors.length - index2){
  alert("You cannot delete more colors than avaiable from the specified index.")
}
else{
  colors.splice(index2,colorToDelete);

  alert("Color Names: "+"\n"+colors);
}

// Qno: 10
var studentScores=[150,200,100,300,250,350,400];
document.writeln("Student Scores: "+studentScores+"<br />");
studentScores.sort((a,b) => a - b);
document.writeln("Odered Scores of Students: "+studentScores+"<br />"+"<br />");

// Qno: 11
var cities=["Karachi","Lahore","Islamabad","Quetta","Peshawar"];
var selectedCities=cities.slice(0,3);
document.writeln("Cities list: "+"<br />"+cities+"<br />");
document.writeln("Selected Cities list: "+"<br />"+selectedCities+"<br />"+"<br />");

// Qno: 12
var arr=["This","is","my","cat"];
var sentence=arr.join(" ");
document.writeln("Array: "+"<br />"+arr+"<br />"+"<br />");
document.writeln("String: "+"<br />"+sentence+"<br />"+"<br />");

// Qno: 13
var fifoQueue=[];
fifoQueue.push("Apple");
fifoQueue.push("Mango");
fifoQueue.push("Banana");
fifoQueue.push("Orange");

document.writeln("Fruits: <br />"+fifoQueue+"<br />"+"<br />");

// Access and remove values in FIFO order using shift
var firstIn=fifoQueue.shift(); 
var secondIn=fifoQueue.shift();
var thirdIn=fifoQueue.shift();
var fourthIn=fifoQueue.shift();
// Display the removed elements
document.writeln("First Out: "+"<br />"+firstIn+"<br />");
document.writeln("Second Out: "+"<br />"+secondIn+"<br />");
document.writeln("Third Out: "+"<br />"+thirdIn+"<br />");
document.writeln("Fourth Out: "+"<br />"+fourthIn+"<br />"+"<br />");

// Qno: 14
var lifoStack=[];
lifoStack.push("Potato");
lifoStack.push("Tomato");
lifoStack.push("Onion");
lifoStack.push("Peas");

document.writeln("Vegetables: <br />"+lifoStack+"<br />"+"<br />");

// Access and remove values in LIFO order using pop
var firstout=lifoStack.pop(); 
var secondout=lifoStack.pop();
var thirdout=lifoStack.pop();
var fourthout=lifoStack.pop();
// Display the removed elements
document.writeln("First Out: "+"<br />"+firstout+"<br />");
document.writeln("Second Out: "+"<br />"+secondout+"<br />");
document.writeln("Third Out: "+"<br />"+thirdout+"<br />");
document.writeln("Fourth Out: "+"<br />"+fourthout);