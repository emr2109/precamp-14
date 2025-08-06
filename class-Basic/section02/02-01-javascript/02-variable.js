let 나의변수 = "철수"
undefined
나의변수
// '철수'
나의변수 = "영희"
// '영희'
나의변수
// '영희'
const 친구이름 = "철수"
// undefined
친구이름
// '철수'
친구이름 = "영희"
VM681:1 Uncaught TypeError: Assignment to constant variable.
    at <anonymous>:1:6
(anonymous) @ VM681:1Understand this error
const 철수가가진돈 = 5000
// undefined
const 영희가가진동 = 3000
// undefined
const 총합계금액 = 철수가가
VM1021:1 Uncaught ReferenceError: 철수가가 is not defined
    at <anonymous>:1:15
(anonymous) @ VM1021:1Understand this error
const 총합계금액 = 철수가가진돈 + 영희가가진동
// undefined
총합계금액
8000
const 철수가가진돈2 = "5000"
// undefined
const 영희가가진동2 = "3000"
// undefined
const 총합계2 = 철수가가진돈2 + 영희가가진동2
// undefined
총합계2
'50003000'
const 철수가가진돈3 = "1000"
// undefined
const 영희가가진돈3 = 5000
// undefined
const 총합계3 = 철수가가진돈3 + 영희가가진돈3
// undefined
총합계3
'10005000'