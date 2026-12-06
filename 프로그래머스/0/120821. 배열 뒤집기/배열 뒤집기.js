function solution(num_list) {
    let num_listLength = num_list.length
    let halfNum_listCount = Math.ceil(num_listLength/2);
    for(let i = 0; i < halfNum_listCount; i++){
        let saveNum = 0;
        saveNum = num_list[i];
        num_list[i] = num_list[num_listLength-i-1];
        num_list[num_listLength-i-1] = saveNum;
        console.log(num_list)
    }
    return num_list;
}