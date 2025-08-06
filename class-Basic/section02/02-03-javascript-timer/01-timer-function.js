function 나의기능() {
    alert("기능이 실행됐어요!")
}
// undefined
나의기능()
// undefined
setTimeout(나의기능, 3000)
// 34
setInterval(나의기능, 2000)
// 35
clearInterval(35)
// undefined