function data_move_for_gobara_floor() {
  common_main.data_move_byConfig({
    copyFromSheetId: '1d8pXzh7uwNb1833OMUYE6BTFIH7I2NhOnetABSpRepg',
    copyFromSheetName: '部屋チェック表',
    pasteToSheetId: '1he7FKC3zFhspfxvceWYg8zqVVEB_1PRrtzzlh9gF_lo',
    pasteToSheetName: '入力済みシート',
    roomMasterSheetName: '部屋マスタ',
    logSheetName: '転記ログ',
    logKey: 'gobara_floor'
  });
}
