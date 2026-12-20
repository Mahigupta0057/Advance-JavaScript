import fs from 'fs';

//Readable Stream(it have two events data and end)
const readStream = fs.createReadStream('input.txt',{encoding:'utf-8' });
readStream.on('data', (chunk) => {
    console.log('Data chunk received:')
    console.log("Data:", chunk);

});


readStream.on('end', () => {
    console.log('End');
    
});

readstream.on('error', (err) => {
    console.log('Error:', error.message);
})


//create writeable stream
const writeStream = fs.createWriteStream('output.txt');
writeStream.write('Hello, this is a test message.\n');


writeStream.on('finish', () => {
    console.log('Data has been written .');
});


writeStream.on('error', (err) => {
 console.log('Error:', error.message);
});


readStream.pipe(writeStream);