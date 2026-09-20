import fs from 'fs';

const xmlPath = 'E:\\JavaFresherReview\\Day43\\ReactTutorial3\\temp_unzipped\\word\\document.xml';
if (fs.existsSync(xmlPath)) {
    const content = fs.readFileSync(xmlPath, 'utf8');
    const pRegex = /<w:p(?:\s+[^>]*)?>([\s\S]*?)<\/w:p>/g;
    let match;
    let index = 0;
    const paragraphs = [];
    
    while ((match = pRegex.exec(content)) !== null) {
        paragraphs.push({
            index,
            text: match[1].replace(/<[^>]+>/g, '').trim()
        });
        index++;
    }
    
    const slice = paragraphs.slice(145, 175);
    fs.writeFileSync('paragraphs_slice_145_175.txt', JSON.stringify(slice, null, 2), 'utf8');
    console.log("SUCCESS");
} else {
    console.log("Error: file not found");
}
