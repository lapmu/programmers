function solution(num_list) {
   return num_list.map((el)=>{
       return el%2;
   }).reduce((acc, cur)=>{
       if(cur===1){
           acc[1] = acc[1]+1;
       }else{
           acc[0] = acc[0]+1;
       }
       return acc;
   },[0,0])
    
}