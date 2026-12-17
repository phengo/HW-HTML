let container1 = document.getElementById("container1");
let container2 = document.getElementById("container2");
let container3 = document.getElementById("container3");

//  1- Move the item 3 to the second container
// YOUR CODE !!

const item3 = document.getElementById("item3");
container2.appendChild(item3);

//  2- Remove item 4
// YOUR CODE !!

const item4 = document.getElementById("item4");
item4.remove();

// 3- Create a new item 10 and add it to container 3
// YOUR CODE !!

const item10 = document.createElement("div");
item10.textContent = "10";
container3.appendChild(item10);

//  4- Set all items located in a blue container to red
// YOUR CODE !!

const blueContainerItems = document.querySelectorAll(".containerBlue .item");
blueContainerItems.forEach((item) => {
  item.style.color = "red";
});