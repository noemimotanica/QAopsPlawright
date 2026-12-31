const ExcelJs = require("exceljs");
const { expect, test } = require("@playwright/test");

//create object of the excel class; once object is created we can access all the methods present there

async function writeExcelTest(searchText, replaceText, change, filePath) {
  //create object

  const workbook = new ExcelJs.Workbook();
  //cd downloads, pwd -> to show the file path
  //we have to wait until the promise is complete with then.function() or a simple await but await work only with async function
  await workbook.xlsx.readFile(filePath);

  const worksheet = workbook.getWorksheet("Sheet1");
  //iterate through all the values from the excel; 2 details: each cell will get retrive from every row
  //call the function created
  const output = await readExcel(worksheet, searchText);

  //instead of hardcoding 3,2 put output.row, output.column -the object with his properties; it will dinamically search the excel
  //we acces the property of change
  const cell = worksheet.getCell(output.row, output.column + change.colChange);
  cell.value = replaceText;
  await workbook.xlsx.writeFile(filePath);
}

async function readExcel(worksheet, searchText) {
  //-1 row and column is by default
  let output = { row: -1, column: -1 };
  worksheet.eachRow((row, rowNumber) => {
    row.eachCell((cell, colNumber) => {
      if (cell.value === searchText) {
        //three row, second col
        output.row = rowNumber;
        output.column = colNumber;
      }
    });
  });
  return output;
}
//call the function to execute it

//update mango price to 350
// //writeExcelTest(
//   "Mango", 350, {rowChange: 0, colChange:2}, "/Users/POHRIN01/downloads/exceldownloadTest.xlsx",
// );

//node excelDemo.js to run in the terminal

test("Upload download excel validation", async ({ page }) => {
  const textSearch = "Mango";
  const updateValue = "350";
  await page.goto("https://rahulshettyacademy.com/upload-download-test/");
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "Download" }).click();
  await downloadPromise;
  await writeExcelTest(
    textSearch,
    updateValue,
    { rowChange: 0, colChange: 2 },
    "/Users/POHRIN01/downloads/download.xlsx",
  );
  await page.locator("#fileinput").click();
  // it works only with this attribute the setInputFiles type=file
  await page
    .locator("#fileinput")
    .setInputFiles("/Users/POHRIN01/downloads/download.xlsx");

  //to filter the "Mango" from the table
  const desiredRow = await page
    .getByRole("row")
    .filter({ has: page.getByText(textSearch) });
  await expect(desiredRow.locator("#cell-4-undefined")).toContainText(
    updateValue,
  );
});
