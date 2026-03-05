import { uiJs } from "./ui.js";
import { tableData } from "./table.js";

let inventory = [];

fetch("../data/data.json")
  .then((res) => res.json())
  .then((data) => {
    inventory = data;
    tableData();
  });

uiJs();
