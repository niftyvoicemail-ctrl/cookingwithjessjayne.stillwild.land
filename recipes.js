// ===== RECIPE LIST =====
// When recipe names change in the book, edit the names below (one per line).
// Keep each name inside quotes, with a comma at the end of the line.
const RECIPES = [
    "Laurne Rhodes's Cheese Cake",
    "Pat's Ice Cream Dessert",
    "Peachy Cream Cheese Pie",
    "Easy Peach Cobbler",
    "Waynett's Pecan Balls",
    "Susan Long's Pecan Pie",
    "Susan Long's 1/2 Batch Chocolate Chip Cookies",
    "Famous Oatmeal Cookies",
    "Grandmommy's Butterscotch Oatmeal Cookies",
    "Momma's Easy Lemon Icebox Pie",
    "Classic Banoffee Pie",
    "BBQ Vinegar Sop Mop",
    "Uncle Nick's White Chicken Sauce",
    "Greg Handley's Broccoli Potato Soup",
    "Chicken & Dumplings",
    "Chicken Casserole",
    "Aunt Ginger's Jiffy Corn Casserole",
    "Jessica's Taco Meat",
    "Tonya & Craig Capps's Creamy Dijon Chicken",
    "Crock Pot Classic Pot Roast",
    "Mrs. Mahlon Miller's Crock Pot Sausage and Scalloped Potatoes",
    "Crock Pot Italian Pot Roast",
    "Crock Pot Mac & Cheese",
    "Crock Pot Scalloped Potatoes and Bacon",
    "Classic Cole Slaw",
    "Grandma Millie's Super Secret Cole Slaw",
    "Aunt Ginger's Hawaiian Salad",
    "Aunt Ginger's Vegetable Salad",
    "Aunt Ginger's Cheese Ball",
];
// =======================

// Fills the recipe suggestions in the "Share a Tip" form
(function () {
    const list = document.getElementById("recipe-list");
    if (!list) return;
    RECIPES.forEach(name => {
        const opt = document.createElement("option");
        opt.value = name;
        list.appendChild(opt);
    });
})();
