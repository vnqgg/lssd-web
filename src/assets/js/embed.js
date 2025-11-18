function embedGoogleSheet(sheetId) {
    const iframe = document.createElement('iframe');
    iframe.src = `https://docs.google.com/spreadsheets/d/e/${sheetId}/pubhtml?widget=true&headers=false`;
    iframe.width = "100%";
    iframe.height = "600px";
    iframe.frameBorder = "0";
    iframe.allowFullscreen = true;
    document.getElementById('google-sheet-container').appendChild(iframe);
}

document.addEventListener('DOMContentLoaded', function() {
    const sheetId = 'YOUR_GOOGLE_SHEET_ID'; // Replace with your actual Google Sheet ID
    embedGoogleSheet(sheetId);
});