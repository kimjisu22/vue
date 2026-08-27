function add(name, address='없음') {
    console.log(`name=${name}, address = ${address}`);
}

add('이름');
add('이름', '주소');

function add2(name, ...foods) {
    console.log(foods);
}
add2('이름', '음식1', '음식2');

// 구조분해할당
// 배열구조분해:
let arr = [10,20,30,40];
let [a1, a2, a3] = arr;
console.log(arr)

// 객체구조분해:
let p1 = {name: '홍길동', age:20, gender:'M'};
let {name: n, age:a, gender} = p1;
console.log(p1)

// 화살표함수
// const test1 = function(a,b) {
//     return a+b;
// }

const test1 = (a,b) => {
    return a+b;
}

