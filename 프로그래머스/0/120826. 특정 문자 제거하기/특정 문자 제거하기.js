function solution(my_string, letter) {
    // 1. replace를 사용하여 제거
    var answer = my_string.replaceAll(letter, '');
    return answer;
}