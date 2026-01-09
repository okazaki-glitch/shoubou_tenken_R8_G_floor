const ss = SpreadsheetApp.getActiveSpreadsheet();
const floor_original_sh = ss.getSheetByName('フロア別検査表_テンプレート');
const room_original_sh = ss.getSheetByName('部屋別検査表_テンプレート');
const data_list = ss.getSheetByName('部屋マスタ').getDataRange().getDisplayValues();

function sheetcopy() {

  // const ss = SpreadsheetApp.getActiveSpreadsheet();
  // const floor_original_sh = ss.getSheetByName('フロア別検査表_テンプレート');
  // const room_original_sh = ss.getSheetByName('部屋別検査表_テンプレート');
  // const data_list = ss.getSheetByName('フロアマスタ').getDataRange().getDisplayValues();


//チェックシートを部屋のシートですべてコピーする
  const paste_list = data_list.map(elm => [
    elm[1], elm[2]
  ]);
  paste_list.shift();

  const notice = Browser.msgBox('テンプレートをコピーします。よろしいですか。', Browser.Buttons.OK_CANCEL);
  console.log(notice);

  if (notice === 'ok') {

    paste_list.forEach(([floor, name]) => {

      const new_sheet = room_original_sh.copyTo(ss);
      new_sheet.setName(floor);
      new_sheet.getRange('D5').setValue(floor);
      new_sheet.getRange('D3').setValue(name);

    })
  }
  Browser.msgBox('処理を終了しました', Browser.Buttons.OK);

}


function sheetbackup() {

  const ui = SpreadsheetApp.getUi();
  const response = ui.prompt('ファイル名の入力', '作成するファイル名を入力してください', ui.ButtonSet.YES_NO_CANCEL);
  if (!response.getResponseText()) {
    return
  }
  const file_name = response.getResponseText();
  
  //シート名のリストを作成
  const paste_list_2 = data_list.map(elm => [
    elm[1]
  ]);
  paste_list_2.shift();

  //入力済みチェックシートを新規ブックに移動させて同じフォルダに保存する  
  const ss_ID = ss.getId();
  const file = DriveApp.getFileById(ss_ID);
  const folder = file.getParents().next();

  const new_book = SpreadsheetApp.create(file_name);
  const new_book_ID = new_book.getId();
  const new_file = DriveApp.getFileById(new_book_ID);

  new_file.moveTo(folder);

  paste_list_2.forEach(function (sheet_name) {
    const sheet = ss.getSheetByName(sheet_name);
    if (sheet) {
      sheet.copyTo(new_book).setName(sheet_name);
      ss.deleteSheet(sheet);
    }
  });

  //デフォルトシートを削除する
  const defaultSheet = new_book.getSheets()[0];
  const count_sheets = new_book.getNumSheets();

  if (count_sheets > 1) {
    new_book.deleteSheet(defaultSheet);
  }

  Browser.msgBox('処理を終了しました', Browser.Buttons.OK);

}