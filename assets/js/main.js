


const products= [
{
    name:"alma",
    price:5,
    stock:15
},
{
    name:"banan",
    price:2,
    stock:10
},
{
    name:"armud",
    price:3,
    stock:12
}



];

const body = document.querySelector("body");

const table = document.createElement("table");      
table.setAttribute("border", "1");
body.appendChild(table);

const headerRow = document.createElement("tr");
table.appendChild(headerRow);

const headers =["Name","Price","Stock"];


headers.forEach(header=>{
    const th = document.createElement("th");
    th.textContent =header;
    headerRow.appendChild(th);
    

});

products.forEach(product=>{
    const row = document.createElement("tr");
    table.appendChild(row);


    const nameCell = document.createElement("td");
    nameCell.textContent=product.name;
    row.appendChild(nameCell);    


    const priceCell= document.createElement("td");
    priceCell.textContent=product.price;
    row.appendChild(priceCell);


    const stockCell = document.createElement("td");
    stockCell.textContent = product.stock;
    row.appendChild(stockCell);

});

