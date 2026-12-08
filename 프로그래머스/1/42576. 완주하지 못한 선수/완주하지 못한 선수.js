function solution(participant, completion) {
   const reduceParticipant = participant.reduce((acc, cur)=>{
       if(acc[cur]>=1) acc[cur]++;
       else acc[cur] = 1;
       return acc; 
    }, {})
   const mapCompletion = completion.map(el=>{
        reduceParticipant[el]--;
   })
   const participantKeys = Object.keys(reduceParticipant).filter(el=>reduceParticipant[el] !== 0);
    
    return participantKeys[0];
}