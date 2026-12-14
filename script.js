import { extractAmazonPlaylistUrls, downloadTextFile } from './extract.js'

const aple_text_input = document.getElementById("aple-html");
const aple_file_input = document.getElementById("aple-fileinput");
const aple_btn = document.getElementById("aple-button");

const remove_file_btn = document.getElementById("remove-file");

const status = document.getElementById("status-line");

const aple_download_btn = document.getElementById("aple-download-btn");

let current_playlist = []

remove_file_btn.addEventListener("click", () => {
    aple_file_input.value = "";
})


aple_btn.addEventListener("click", async (event) => {
    console.log("sigmah");
    
    const extracted_html_txt = aple_text_input.value.trim();
    
    const file = aple_file_input.files[0];
//    console.log(extracted_html_txt);
    if (!file && !extracted_html_txt) {
        status.textContent = "Please select an HTML file or paste HTML into the textbox";
        return;
        
    }

    let extracted_html = "";
    if (file) {
        try {
			extracted_html = await file.text();
        } catch (error) {
            status.textContent = `Error: ${error.message}`;
            console.error(error);
            return;
        }
    } else if (extracted_html_txt) {
        extracted_html = extracted_html_txt;
    }
    try {
        current_playlist = extractAmazonPlaylistUrls(extracted_html);
        console.log(current_playlist);
        console.log(`Successfully extracted: ${current_playlist.length} song urls`);
        status.textContent = `Successfully extracted ${current_playlist.length} song urls`;
    } catch (error) {
        status.textContent = `Error: ${error.message}`;
    }
})


aple_download_btn.addEventListener("click", () => {
    if (!current_playlist?.length) {
        status.textContent = "No currently extracted playlist";
        return;
    }

    const strings_urls = current_playlist.join("\n")
    downloadTextFile("songs.txt", strings_urls);
})