function solution(num_list) {
   return num_list.map((el)=>{
       return el%2;
   }).reduce((acc, cur)=>{
       cur === 1 ? acc[1]++ : acc[0]++;
       return acc;
   },[0,0])
    
}