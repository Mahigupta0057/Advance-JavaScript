function sizeChecker(filename){
    const linit = 2*1024*1024 //2mb
    const stats = fstat.stat(filename)

    if( stats.size > linit) {
        console.log("File size is greater than 2MB")
    }
    else {
        console.log("File has been uploaded successfully")
    }

}

sizeChecker("notes.txt")
 