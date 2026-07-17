function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Puzzle Kucing 3x3')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}
